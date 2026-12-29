# MSRA Shanghai AI/ML Group

The [research website](https://ai-ml.cn) covers Brain-Computer Interface, Brain-Inspired AI, and AI Agents. Both languages share research data in `_data/research.yml` and project details in `_data/projects.yml`. Set `featured_project` on a research area to choose its main highlight and `additional_featured_projects` to add projects only to that area's page. A project can specify `project_url` to link to an external project site instead of a local detail page. Each research and project page declares its language, `area` ID, permalink, and alternate-language URL in front matter; project pages also declare the `project` ID. Keep these links paired when adding pages.

<p align="center">
  <img src="./img/pictures/a.jpg" alt="Office" width="325">
  <img src="./img/pictures/b.png" alt="View from inside" width="350">
  <img src="./img/pictures/c.jpg" alt="View from outside" width="290">
  <img src="./img/pictures/d.jpg" alt="Building exterior" width="387">
</p>

The English and Chinese About pages share the office photo gallery in `_data/office_photos.yml`.

`_data/publications.json` is the canonical publication dataset used by the English and Chinese publication browsers, research-area lists, recent-publication section, and related-work citations. Each record has a stable `id`, title, authors, venue, year, status, topic areas, and optional paper/code/project links. Allowed statuses are `published`, `accepted`, `preprint`, and `under_review`; records with `include_in_publications: false` support project citations without counting as formal publications. `pub.md` retains the English page metadata and delegates rendering to Jekyll.

The homepage research highlights use the publication year from the matching `project_id` record and display the newest first. Featured projects without a matching publication appear after the dated highlights.

For a detailed project page, add a `contributions` list to the English and Chinese project front matter. The `research-project` layout displays it before the figure and renders the Markdown body below the figure. On pages with a body, the main figure shares the body column width and keeps its original proportions. Present the method, experimental comparisons, and interpretation in the body. Embed experimental figures from the paper as local files with `research-illustration.html` and localized captions and alt text. Present selected numerical results in a `project-results` table with a caption and scoped headers. Record image sources and reuse terms below; the page header links to the paper.

Use space-separated `areas` to classify a paper, `selected: true` to feature it in its topic, and `selected_areas` to feature it in additional areas. Use `project_id` to associate a local project and `code_url` when official code is available. The BCI page lists every paper tagged `bci`; the Brain-Inspired AI selection includes SNN papers and work coauthored by Dongqi Han. Use `selected_areas: ["ai-agents"]` for selected agent-learning, planning, tools, evaluation, and application work.

The “Explore earlier and related work” links open paired Markdown pages in `related-work/` and `zh/related-work/` at each research area's `related-work/` subpath. Their shared layout links back to the research area and uses `legacy_en` and `legacy_zh` for the original overviews.

Related-work pages list citation IDs in `papers` in order of first citation and use `research-citation.html` to link them to the canonical publication records. Keep the order identical across languages. Use `research-illustration.html` to add a 16:9 image with localized alt text and caption. Responsive WebP derivatives and their dimensions are indexed in `_data/image_sizes.json`; after adding or replacing a referenced image, update that index and run `python scripts/build_image_variants.py` (requires Pillow).

The GitHub Actions workflow builds the Jekyll site and runs `python scripts/check_site_data.py --site-dir _site` to validate publication metadata, references, responsive images, and internal links.

## Preview in VS Code on Windows

1. Install [Ruby+Devkit 3.3 (x64)](https://rubyinstaller.org/downloads/) once. Add Ruby to PATH, finish the MSYS2 setup with `ridk install`, and restart VS Code.
2. Open the repository folder in VS Code. In **Run and Debug**, select **Preview website in VS Code** and press **F5**. The first run installs the preview gems into a user-local cache. The integrated browser opens after Jekyll is ready.
3. Edit and save files to rebuild and refresh the browser. The Chinese home page is at [127.0.0.1:4000/zh/](http://127.0.0.1:4000/zh/).

Use **Ctrl+Shift+B** to start just the server. Open [127.0.0.1:4000](http://127.0.0.1:4000/) in the integrated browser, or in your regular browser. To stop the server, press **Ctrl+C** in its task terminal or run **Tasks: Terminate Task**. Stopping the browser debug session alone does not stop the task.

The preview writes to a dedicated folder under `%TEMP%` and does not change GitHub Pages settings.

## Image optimization tools

Install the optional image-generation dependency with `python -m pip install -r requirements-dev.txt`, then regenerate the checked-in WebP sizes with `python scripts/build_image_variants.py`.

## License

Released under the [MIT License](license.md).

Project figure sources and license information are documented here rather than displayed in project headers. KoPE, Synergizing Habits and Goals, and SAGE each use a crop of Figure 1 from their respective papers: [Xiao et al. (2026)](https://proceedings.mlr.press/v306/xiao26r.html), [Han et al. (2024)](https://www.nature.com/articles/s41467-024-48577-7#Fig1), and [Lu et al. (2026)](https://proceedings.mlr.press/v306/lu26l.html). These figures are licensed separately under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The CPG-PE highlight uses Figure 1 from [Lv et al. (2024)](https://openreview.net/pdf?id=kQMyiDWbOG).

The experimental figures below are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/):

- **KoPE:** Figure 2(c) and Figure 3, cropped from the published PDF of [Xiao et al. (2026)](https://proceedings.mlr.press/v306/xiao26r.html).
- **NeuroLM:** Figure 5, cropped from the ICLR 2025 conference PDF of [Jiang et al. (2025)](https://openreview.net/forum?id=Io9yFt7XH7).
- **Synergizing Habits and Goals:** Figures 2 and 3 from [Han et al. (2024)](https://pmc.ncbi.nlm.nih.gov/articles/PMC11525633/#Fig2), shown in full.

The Navigate By Abstraction videos and posters are served directly from the [official project site](https://navigate-by-abstraction.github.io/nba-official-website/) and are not stored in this repository.

### AI Agents figure credits

EvoAgent uses Figure 1 from [Yuan et al. (2025)](https://aclanthology.org/2025.naacl-long.315/), and EMPO² uses Figure 4 from [Liu et al. (2026)](https://openreview.net/forum?id=UOzxviKVFO). Both figures are cropped and licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The MARLA diagram is an original illustration based on [Chen et al. (2026), version 2](https://www.medrxiv.org/content/10.64898/2026.08.21.26361049v2).

### BCI figure credits

The website uses cropped figures from the following papers:

- **EgoBrain, Figure 3**: [Lin et al. (2026)](https://openreview.net/forum?id=DGcoJINQ7P), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- **SimSort, Figure 1**: [Zhang et al. (2025)](https://openreview.net/forum?id=IwjkwtkPGb), paper license [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/); the website crop is used with permission.
- **EEG2Video, Figure 4**: [Liu et al. (2024)](https://openreview.net/forum?id=RfsfRn9OFd), paper license [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/); the website crop is used with permission.
