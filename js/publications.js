(() => {
  const browser = document.getElementById("publication-browser");
  if (!browser) return;

  const form = browser.querySelector("form");
  const controls = form.elements;
  const list = browser.querySelector(".publication-list");
  const params = new URLSearchParams(location.search);
  const clean = text => text.replace(/\s+/g, " ").trim();
  const normalize = text => clean(text.normalize("NFKC")).toLowerCase();
  const base = document.documentElement.lang === "zh-CN" ? "/zh" : "";
  const areas = new Map(Array.from(controls.area.options, option => [option.value, option.text]));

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

  let citationId = 0;
  const sections = [];
  let section;
  for (const element of list.children) {
    if (/^H[2-4]$/.test(element.tagName) && /^\d{4}$/.test(clean(element.textContent))) {
      section = { heading: element, year: clean(element.textContent), lists: [] };
      sections.push(section);
    } else if (section && element.tagName === "UL") {
      const entries = Array.from(element.children, item => {
        const segments = [""];
        for (const node of item.childNodes) {
          if (node.nodeName === "BR") segments.push("");
          else if (node.nodeType !== Node.COMMENT_NODE) segments[segments.length - 1] += node.textContent;
        }
        const [title, authors = "", publication = ""] = segments.map(clean);
        const acronym = publication.match(/\(([A-Za-z][A-Za-z0-9 .&/-]{1,28})\)/);
        const venue = acronym ? acronym[1] : clean(publication.split(/[,.;]?\s+20\d{2}\b|,\s*(?:Vol\.|Volume\b)/i)[0]);
        const tags = item.dataset.areas ? item.dataset.areas.split(" ") : ["other"];
        const paper = item.querySelector("a[href]");
        const selected = item.hasAttribute("data-selected");
        const selectedAreas = item.dataset.selectedAreas ? item.dataset.selectedAreas.split(" ") : [];
        const actions = document.createElement("div");
        actions.className = "publication-actions";
        const labels = tags.filter(tag => tag !== "other").map(tag => areas.get(tag));
        if (labels.length) actions.append(labels.join(" / "));
        if (paper) addLink(actions, browser.dataset.paper, paper.href);
        if (item.dataset.code) addLink(actions, browser.dataset.code, item.dataset.code);
        if (item.dataset.project) addLink(actions, browser.dataset.project, `${base}/projects/${item.dataset.project}/`);
        if (authors) {
          const citation = document.createElement("details");
          const summary = document.createElement("summary");
          const pre = document.createElement("pre");
          const authorList = authors.replace(/[.;]$/, "").split(/,\s*(?:and\s+)?|\s+and\s+/i);
          const fields = [
            `  title = {${bibEscape(title)}}`,
            `  author = {${authorList.map(bibEscape).join(" and ")}}`,
            `  year = {${section.year}}`
          ];
          if (venue) fields.push(`  howpublished = {${bibEscape(venue)}}`);
          if (paper) fields.push(`  url = {${bibEscape(paper.href)}}`);
          summary.textContent = "BibTeX";
          pre.textContent = `@misc{aiml${section.year}-${++citationId},\n${fields.join(",\n")}\n}`;
          citation.append(summary, pre);
          actions.append(citation);
        }
        item.append(actions);
        return { item, venue, tags, selected, selectedAreas, text: normalize(`${title} ${authors} ${publication}`) };
      });
      section.lists.push({ element, entries });
    }
  }
  if (!sections.length) return;

  const venues = new Set();
  for (const { year, lists } of sections) {
    controls.year.add(new Option(year, year));
    for (const { entries } of lists) {
      for (const { venue } of entries) if (venue) venues.add(venue);
    }
  }
  for (const venue of Array.from(venues).sort((a, b) => a.localeCompare(b))) {
    controls.venue.add(new Option(venue, venue));
  }
  for (const name of ["area", "year", "venue"]) {
    const value = params.get(name);
    if (Array.from(controls[name].options).some(option => option.value === value)) controls[name].value = value;
  }
  controls.query.value = params.get("query") || "";
  controls.selected.checked = params.get("selected") === "1";

  function filter() {
    const words = normalize(controls.query.value).split(" ");
    const area = controls.area.value;
    let total = 0;
    for (const { heading, year, lists } of sections) {
      let sectionCount = 0;
      for (const { element, entries } of lists) {
        let listCount = 0;
        for (const entry of entries) {
          const matchesArea = !area || entry.tags.includes(area);
          const selectedForArea = area ? entry.selectedAreas.includes(area) : entry.selectedAreas.length > 0;
          const matchesSelection = selectedForArea || (matchesArea && entry.selected);
          const visible = (!controls.year.value || year === controls.year.value)
            && (controls.selected.checked ? matchesSelection : matchesArea)
            && (!controls.venue.value || entry.venue === controls.venue.value)
            && words.every(word => entry.text.includes(word));
          entry.item.hidden = !visible;
          if (visible) listCount++;
        }
        element.hidden = listCount === 0;
        sectionCount += listCount;
      }
      heading.hidden = sectionCount === 0;
      total += sectionCount;
    }
    form.querySelector("[role=status]").textContent = total ? `${total} ${browser.dataset.results}` : browser.dataset.empty;
  }

  form.addEventListener("submit", event => event.preventDefault());
  form.addEventListener("input", filter);
  form.hidden = false;
  filter();
})();
