// Lists the pictures of a wiki page with the text that stands next to them:
// thrown as an error so the render script prints it.
(() => {
  const rows = [];
  const squeeze = (text) => (text || "").replace(/\s+/g, " ").trim();
  for (const img of document.querySelectorAll("#mw-content-text img, .mw-parser-output img")) {
    const src = img.currentSrc || img.src || img.getAttribute("data-src") || "";
    if (!src || /\.svg/.test(src)) continue;
    const link = img.closest("a");
    const row = img.closest("tr, li, figure, .gallerybox");
    const cell = img.closest("td, th, div");
    rows.push({
      src,
      w: Number(img.getAttribute("width")) || img.naturalWidth,
      title: squeeze(link ? link.getAttribute("title") : ""),
      row: squeeze(row ? row.textContent : "").slice(0, 90),
      cell: squeeze(cell ? cell.textContent : "").slice(0, 60),
    });
  }
  setTimeout(() => {
    throw new Error("PROBE" + JSON.stringify({ title: document.title, rows }) + "ENDPROBE");
  }, 0);
})();
