#!/usr/bin/env python3
"""Validate publication metadata, image derivatives, and generated internal links."""

import argparse
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit


ROOT = Path(__file__).resolve().parents[1]
SITE_URL = "https://ai-ml.cn/"
STATUSES = {"published", "accepted", "preprint", "under_review"}


def fail(message):
    print(f"ERROR: {message}", file=sys.stderr)
    return False


def validate_data():
    ok = True
    records = json.loads((ROOT / "_data/publications.json").read_text(encoding="utf-8"))
    projects_text = (ROOT / "_data/projects.yml").read_text(encoding="utf-8")
    project_ids = set(re.findall(r"(?m)^([a-z0-9-]+):\s*$", projects_text))
    research_text = (ROOT / "_data/research.yml").read_text(encoding="utf-8")
    area_ids = set(re.findall(r"(?m)^- id:\s*([a-z0-9-]+)\s*$", research_text))
    ids = set()
    citation_ids = set()
    visible_count = 0

    for paper in records:
        paper_id = paper.get("id")
        if not paper_id or paper_id in ids:
            ok &= fail(f"missing or duplicate publication id: {paper_id!r}")
        ids.add(paper_id)
        if not paper.get("title") or not paper.get("year") or paper.get("status") not in STATUSES:
            ok &= fail(f"incomplete publication metadata: {paper_id}")
        if paper.get("include_in_publications"):
            visible_count += 1
            if not paper.get("authors") or not paper.get("venue"):
                ok &= fail(f"publication missing authors or venue: {paper_id}")
        for area in paper.get("areas", []) + paper.get("selected_areas", []):
            if area not in area_ids:
                ok &= fail(f"unknown research area {area!r} in {paper_id}")
        if paper.get("project_id") and paper["project_id"] not in project_ids:
            ok &= fail(f"unknown project {paper['project_id']!r} in {paper_id}")
        citation_id = paper.get("citation_id")
        if citation_id:
            if citation_id in citation_ids:
                ok &= fail(f"duplicate citation id: {citation_id}")
            citation_ids.add(citation_id)

    if visible_count < 1:
        ok &= fail("no publications are marked for the publication browser")

    for page in list((ROOT / "related-work").glob("*.md")) + list((ROOT / "zh/related-work").glob("*.md")):
        text = page.read_text(encoding="utf-8")
        for citation_id in re.findall(r'research-citation\.html id="([^"]+)"', text):
            if citation_id not in citation_ids:
                ok &= fail(f"{page.relative_to(ROOT)} cites unknown publication {citation_id}")
        match = re.search(r"(?m)^papers:\s*\[([^\]]*)\]", text)
        if match:
            for citation_id in re.findall(r"[a-z0-9-]+", match.group(1)):
                if citation_id not in citation_ids:
                    ok &= fail(f"{page.relative_to(ROOT)} lists unknown reference {citation_id}")

    image_data = json.loads((ROOT / "_data/image_sizes.json").read_text(encoding="utf-8"))
    for source, metadata in image_data.items():
        if not (ROOT / source.lstrip("/")).is_file():
            ok &= fail(f"missing original image: {source}")
        for candidate in metadata.get("webp", []):
            if not (ROOT / candidate["src"].lstrip("/")).is_file():
                ok &= fail(f"missing WebP derivative: {candidate['src']}")

    print(f"Validated {visible_count} listed papers, {len(citation_ids)} citation IDs, and {len(image_data)} source images.")
    return ok


class LinkParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids = set()
        self.links = []
        self.schemas = []
        self.schema_parts = None

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        if tag == "script" and attributes.get("type") == "application/ld+json":
            self.schema_parts = []
        if attributes.get("id"):
            self.ids.add(attributes["id"])
        if tag in {"a", "link", "script", "img", "source", "video"}:
            for name in ("href", "src", "poster"):
                if attributes.get(name):
                    self.links.append((attributes[name], name))
            for candidate in attributes.get("srcset", "").split(","):
                value = candidate.strip().split()
                if value:
                    self.links.append((value[0], "srcset"))

    def handle_data(self, data):
        if self.schema_parts is not None:
            self.schema_parts.append(data)

    def handle_endtag(self, tag):
        if tag == "script" and self.schema_parts is not None:
            self.schemas.append("".join(self.schema_parts))
            self.schema_parts = None


def locate_target(site_dir, url_path):
    path = unquote(url_path).lstrip("/")
    if not path:
        return site_dir / "index.html"
    base = site_dir / path
    candidates = [base, base / "index.html", base.with_suffix(".html")]
    return next((candidate for candidate in candidates if candidate.is_file()), None)


def validate_links(site_dir):
    if not site_dir.is_dir():
        return fail(f"generated site directory not found: {site_dir}")
    pages = {}
    for file in site_dir.rglob("*.html"):
        parser = LinkParser()
        parser.feed(file.read_text(encoding="utf-8", errors="replace"))
        pages[file.resolve()] = parser

    errors = []
    for source, parser in pages.items():
        relative = source.relative_to(site_dir.resolve()).as_posix()
        for schema in parser.schemas:
            try:
                json.loads(schema)
            except json.JSONDecodeError as error:
                errors.append(f"{relative}: invalid JSON-LD ({error})")
        if relative.endswith("/index.html"):
            page_path = "/" + relative[: -len("index.html")]
        elif relative == "index.html":
            page_path = "/"
        else:
            page_path = "/" + relative
        base_url = urljoin(SITE_URL, page_path)
        for raw, kind in parser.links:
            if raw.startswith(("mailto:", "tel:", "javascript:", "data:", "blob:")):
                continue
            target_url = urljoin(base_url, raw)
            parts = urlsplit(target_url)
            if parts.netloc and parts.netloc.lower() not in {"ai-ml.cn", "www.ai-ml.cn"}:
                continue
            target = locate_target(site_dir, parts.path)
            if target is None:
                errors.append(f"{relative}: broken {kind} {raw}")
                continue
            if parts.fragment and target in pages and unquote(parts.fragment) not in pages[target].ids:
                errors.append(f"{relative}: missing anchor {raw}")

    for error in errors[:80]:
        print(f"ERROR: {error}", file=sys.stderr)
    if len(errors) > 80:
        print(f"ERROR: {len(errors) - 80} additional broken links omitted.", file=sys.stderr)
    print(f"Checked {len(pages)} generated HTML pages and found {len(errors)} broken internal links.")
    return not errors


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--site-dir", type=Path, help="also validate links in a generated Jekyll site")
    args = parser.parse_args()
    ok = validate_data()
    if args.site_dir:
        site_dir = args.site_dir if args.site_dir.is_absolute() else ROOT / args.site_dir
        ok &= validate_links(site_dir)
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
