(() => {
  let returnTarget;
  const contents = document.querySelector(".related-work-content");
  const toc = document.querySelector(".related-toc details");
  if (contents && toc) {
    const list = toc.querySelector("ol");
    const headings = Array.from(contents.querySelectorAll("h2, h3")).filter(heading => heading.id);
    if (!headings.length) {
      toc.closest(".related-toc").hidden = true;
    } else {
      for (const heading of headings) {
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.href = `#${heading.id}`;
        link.textContent = heading.textContent;
        if (heading.tagName === "H3") item.className = "toc-subheading";
        item.append(link);
        list.append(item);
      }
      if (matchMedia("(max-width: 680px)").matches) toc.open = false;
    }
  }

  document.addEventListener("click", event => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;
    const playButton = target.closest(".research-video-play");
    if (playButton) {
      const video = document.createElement("video");
      video.className = "research-video";
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";
      video.poster = playButton.dataset.videoPoster;
      video.src = playButton.dataset.videoSrc;
      video.setAttribute("aria-label", playButton.getAttribute("aria-label"));
      playButton.replaceWith(video);
      for (const other of document.querySelectorAll(".research-video[controls]")) {
        if (other !== video) other.pause();
      }
      video.play().catch(() => {
        const status = document.createElement("p");
        status.className = "research-video-error";
        status.setAttribute("role", "status");
        status.textContent = playButton.dataset.videoError;
        video.after(status);
      });
      return;
    }

    const zoomButton = target.closest("[data-image-viewer]");
    if (!zoomButton) return;
    let dialog = document.querySelector(".image-viewer");
    if (!dialog) {
      dialog = document.createElement("dialog");
      dialog.className = "image-viewer";
      const close = document.createElement("button");
      close.className = "image-viewer-close";
      close.type = "button";
      close.textContent = "×";
      const image = document.createElement("img");
      const caption = document.createElement("figcaption");
      const figure = document.createElement("figure");
      figure.append(image, caption);
      dialog.append(close, figure);
      document.body.append(dialog);
      close.addEventListener("click", () => dialog.close());
      dialog.addEventListener("click", click => {
        if (click.target === dialog) dialog.close();
      });
      dialog.addEventListener("close", () => {
        if (returnTarget) returnTarget.focus();
      });
    }
    returnTarget = zoomButton;
    dialog.querySelector("button").setAttribute("aria-label", zoomButton.dataset.closeLabel);
    const image = dialog.querySelector("img");
    image.src = zoomButton.dataset.fullSrc;
    image.alt = zoomButton.dataset.imageAlt;
    dialog.querySelector("figcaption").textContent = image.alt;
    dialog.showModal();
    dialog.querySelector("button").focus();
  });
})();
