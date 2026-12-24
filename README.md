# MSRA Shanghai AI/ML Group

The [research website](https://ai-ml.cn) covers Brain-Computer Interface, Brain-Inspired AI, and AI Agents. Both languages share research data in `_data/research.yml` and project details in `_data/projects.yml`. Set `featured_project` on a research area to choose its main highlight and `additional_featured_projects` to add projects only to that area's page. A project can specify `project_url` to link to an external project site instead of a local detail page. Each research and project page declares its language, `area` ID, permalink, and alternate-language URL in front matter; project pages also declare the `project` ID. Keep these links paired when adding pages.

<p align="center">
  <img src="./img/pictures/a.jpg" alt="Office" width="325">
  <img src="./img/pictures/b.png" alt="View from inside" width="350">
  <img src="./img/pictures/c.jpg" alt="View from outside" width="290">
  <img src="./img/pictures/d.jpg" alt="Building exterior" width="387">
</p>

The publication list in `pub.md` is shared by both languages. Add space-separated `data-areas` values to a publication's `<li>` to classify it (untagged entries remain under Other research). Both Brain-Computer Interface pages automatically list every paper tagged `bci`, whether or not it is featured. Use `data-selected="true"` for featured papers, `data-project` for a local project slug, and `data-code` when an official code URL is available.

The Brain-Inspired AI and AI Agents pages use the same selected-paper filter as the publication browser. Use space-separated `data-selected-areas` values to feature papers in an area without changing their topic classification or featuring them in other areas. The Brain-Inspired AI selection includes the SNN papers and all papers coauthored by Dongqi Han. Use `data-selected-areas="ai-agents"` for work on agent learning, planning, tools, evaluation, and applications.

The “Explore earlier and related work” links open paired Markdown pages in `related-work/` and `zh/related-work/` at each research area's `related-work/` subpath. Their shared layout links back to the research area and uses `legacy_en` and `legacy_zh` for the original overviews.

Related-work pages list paper IDs in `papers` in order of first citation. Keep the order identical across languages and cite each ID with `research-citation.html`. `_data/related_papers.yml` stores the short author credit, paper title, venue and year, and an optional URL (otherwise it uses the matching project's paper link). Use `research-illustration.html` to add a 16:9 image with localized alt text and caption for each research theme. These illustrations are conceptual artwork or relationship diagrams, not figures reproduced from the cited papers.

## Preview in VS Code on Windows

1. Install [Ruby+Devkit 3.3 (x64)](https://rubyinstaller.org/downloads/) once. Add Ruby to PATH, finish the MSYS2 setup with `ridk install`, and restart VS Code.
2. Open the repository folder in VS Code. In **Run and Debug**, select **Preview website in VS Code** and press **F5**. The first run installs the preview gems into a user-local cache. The integrated browser opens after Jekyll is ready.
3. Edit and save files to rebuild and refresh the browser. The Chinese home page is at [127.0.0.1:4000/zh/](http://127.0.0.1:4000/zh/).

Use **Ctrl+Shift+B** to start just the server. Open [127.0.0.1:4000](http://127.0.0.1:4000/) in the integrated browser, or in your regular browser. To stop the server, press **Ctrl+C** in its task terminal or run **Tasks: Terminate Task**. Stopping the browser debug session alone does not stop the task.

The preview writes to a dedicated folder under `%TEMP%` and does not overwrite the checked-in site snapshot or change GitHub Pages settings.

## License

Released under the [MIT License](license.md).

KoPE, Synergizing Habits and Goals, and SAGE each use a crop of Figure 1 from their respective papers: [Xiao et al. (2026)](https://proceedings.mlr.press/v306/xiao26r.html), [Han et al. (2024)](https://www.nature.com/articles/s41467-024-48577-7#Fig1), and [Lu et al. (2026)](https://proceedings.mlr.press/v306/lu26l.html). These figures are licensed separately under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The CPG-PE highlight uses Figure 1 from [Lv et al. (2024)](https://openreview.net/pdf?id=kQMyiDWbOG).

The Navigate By Abstraction videos and posters are served directly from the [official project site](https://navigate-by-abstraction.github.io/nba-official-website/) and are not stored in this repository.

### AI Agents figure credits

EvoAgent uses Figure 1 from [Yuan et al. (2025)](https://aclanthology.org/2025.naacl-long.315/), and EMPO² uses Figure 4 from [Liu et al. (2026)](https://openreview.net/forum?id=UOzxviKVFO). Both figures are cropped and licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The MARLA diagram is an original illustration based on [Chen et al. (2026), version 2](https://www.medrxiv.org/content/10.64898/2026.08.21.26361049v2).

### BCI figure credits

The website uses cropped figures from the following papers:

- **EgoBrain, Figure 3**: [Lin et al. (2026)](https://openreview.net/forum?id=DGcoJINQ7P), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- **SimSort, Figure 1**: [Zhang et al. (2025)](https://openreview.net/forum?id=IwjkwtkPGb), paper license [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/); the website crop is used with permission.
- **EEG2Video, Figure 4**: [Liu et al. (2024)](https://openreview.net/forum?id=RfsfRn9OFd), paper license [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/); the website crop is used with permission.
