(() => {
  const browser = document.getElementById("publication-browser");
  if (!browser) return;

  const form = browser.querySelector("form");
  const controls = form.elements;
  const items = Array.from(browser.querySelectorAll(".publication-year-list > li"));
  const yearSections = Array.from(browser.querySelectorAll(".publication-year"));
  const params = new URLSearchParams(location.search);
  const clean = text => text.replace(/\s+/g, " ").trim();
  const normalize = text => clean(text.normalize("NFKC")).toLowerCase();
  const areaNames = new Map(Array.from(controls.area.options, option => [option.value, option.text]));

  function addLink(parent, label, url) {
    if (parent.childNodes.length) parent.append(" · ");
    const link = document.createElement("a");
    link.href = url;
    link.textContent = label;
    parent.append(link);
  }

  function bibEscape(value) {
    const escapes = { "\\": "\\textbackslash{}", "~": "\\textasciitilde{}", "^": "\\textasciicircum{}" };
    return value.replace(/[\\~^&%$#_{}]/g, char => escapes[char] || "\\" + char);
  }

  const records = items.map(item => {
    const { publicationId, title, authors, venue, year, status, project, code, areas, selectedAreas } = item.dataset;
    const tags = areas ? areas.split(" ") : ["other"];
    const selectedFor = selectedAreas ? selectedAreas.split(" ") : [];
    const link = item.querySelector(":scope > a[href]");
    const actions = item.querySelector(".publication-actions");
    const labels = tags.filter(tag => tag !== "other").map(tag => areaNames.get(tag)).filter(Boolean);
    if (labels.length) actions.append(labels.join(" / "));
    if (link) addLink(actions, browser.dataset.paper, link.href);
    if (code) addLink(actions, browser.dataset.code, code);
    if (project) addLink(actions, browser.dataset.project, `${document.documentElement.lang === "zh-CN" ? "/zh" : ""}/projects/${project}/`);

    const details = document.createElement("details");
    const summary = document.createElement("summary");
    const pre = document.createElement("pre");
    const copy = document.createElement("button");
    const authorsList = authors.replace(/[.;]$/, "").split(/,\s*(?:and\s+)?|\s+and\s+/i).filter(Boolean);
    const fields = [
      `  title = {${bibEscape(title)}}`,
      `  author = {${authorsList.map(bibEscape).join(" and ")}}`,
      `  year = {${year}}`
    ];
    if (venue) fields.push(`  howpublished = {${bibEscape(venue)}}`);
    if (link) fields.push(`  url = {${bibEscape(link.href)}}`);
    const citation = `@misc{aiml${publicationId},\n${fields.join(",\n")}\n}`;
    summary.textContent = "BibTeX";
    pre.textContent = citation;
    copy.type = "button";
    copy.className = "copy-bibtex";
    copy.textContent = browser.dataset.copy;
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(citation);
        copy.textContent = browser.dataset.copied;
      } catch {
        copy.textContent = browser.dataset.copyError;
      }
    });
    details.append(summary, pre, copy);
    actions.append(details);

    return {
      item,
      year,
      section: item.closest(".publication-year"),
      venue,
      status,
      tags,
      selectedFor,
      selected: item.hasAttribute("data-selected"),
      authorNames: authors.split(/,\s*(?:and\s+)?|\s+and\s+/i).map(name => clean(name)),
      text: normalize(`${title} ${authors} ${venue}`),
      citation
    };
  });

  const years = new Set();
  const venues = new Set();
  const authors = new Set();
  for (const record of records) {
    years.add(record.year);
    if (record.venue) venues.add(record.venue);
    for (const name of record.authorNames) if (name) authors.add(name);
  }
  for (const year of Array.from(years).sort((a, b) => b.localeCompare(a))) controls.year.add(new Option(year, year));
  for (const venue of Array.from(venues).sort((a, b) => a.localeCompare(b))) controls.venue.add(new Option(venue, venue));
  for (const author of Array.from(authors).sort((a, b) => a.localeCompare(b))) controls.author.add(new Option(author, author));

  for (const name of ["area", "year", "venue", "author", "status"]) {
    const value = params.get(name);
    if (Array.from(controls[name].options).some(option => option.value === value)) controls[name].value = value;
  }
  controls.query.value = params.get("query") || "";
  controls.selected.checked = params.get("selected") === "1";

  function syncUrl() {
    const next = new URLSearchParams();
    for (const name of ["area", "year", "venue", "author", "status"]) {
      if (controls[name].value) next.set(name, controls[name].value);
    }
    if (controls.query.value.trim()) next.set("query", controls.query.value.trim());
    if (controls.selected.checked) next.set("selected", "1");
    const query = next.toString();
    history.replaceState(null, "", `${location.pathname}${query ? `?${query}` : ""}${location.hash}`);
  }

  function filter() {
    const words = normalize(controls.query.value).split(" ").filter(Boolean);
    const area = controls.area.value;
    let total = 0;
    for (const record of records) {
      const selectedForArea = area ? record.selectedFor.includes(area) || (record.selected && record.tags.includes(area))
        : record.selectedFor.length > 0 || record.selected;
      const matchesArea = !area || record.tags.includes(area);
      const visible = (controls.selected.checked ? selectedForArea : matchesArea)
        && (!controls.year.value || record.year === controls.year.value)
        && (!controls.venue.value || record.venue === controls.venue.value)
        && (!controls.author.value || record.authorNames.includes(controls.author.value))
        && (!controls.status.value || record.status === controls.status.value)
        && words.every(word => record.text.includes(word));
      record.item.hidden = !visible;
      if (visible) total++;
    }
    const filtered = Boolean(area || controls.year.value || controls.venue.value || controls.author.value
      || controls.status.value || controls.query.value.trim() || controls.selected.checked);
    for (const section of yearSections) {
      const hasResults = Array.from(section.querySelectorAll(".publication-year-list > li")).some(item => !item.hidden);
      section.hidden = !hasResults;
      if (hasResults && filtered) section.open = true;
    }
    form.querySelector("[role=status]").textContent = total ? `${total} ${browser.dataset.results}` : browser.dataset.empty;
    syncUrl();
  }

  form.addEventListener("submit", event => event.preventDefault());
  form.addEventListener("input", filter);
  form.querySelector(".download-bibtex").addEventListener("click", () => {
    const visible = records.filter(record => !record.item.hidden);
    if (!visible.length) return;
    const file = new Blob([visible.map(record => record.citation).join("\n\n") + "\n"], { type: "application/x-bibtex;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = "msra-shanghai-ai-ml-publications.bib";
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    form.querySelector(".export-status").textContent = `${visible.length} ${browser.dataset.downloaded}`;
  });
  form.hidden = false;
  filter();
})();
