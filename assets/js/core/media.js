/* =========================================================
   ẢNH / ẢNH MINH HỌA
   Nếu dữ liệu có "image" -> hiện ảnh thật.
   Nếu để trống -> vẽ ảnh minh họa núi & mây theo màu "tone".
   ========================================================= */
window.PACO = window.PACO || {};

(function (P) {
  const art = `
    <svg class="ph-art" viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 118 L40 82 L72 104 L112 52 L152 98 L192 70 L232 108 L272 40 L312 94 L352 64 L400 98 V200 H0Z" fill="#fff" fill-opacity=".26"/>
      <path d="M0 140 Q60 120 120 138 T240 130 T400 136 V200 H0Z" fill="#fff" fill-opacity=".62"/>
      <path d="M0 172 L50 136 L92 160 L140 122 L190 166 L240 140 L290 170 L340 132 L400 160 V200 H0Z" fill="#1f3a2e" fill-opacity=".34"/>
    </svg>`;

  /**
   * opts: { image, alt, tone, label, cls }
   */
  P.media = (opts = {}) => {
    const cls = opts.cls ? " " + opts.cls : "";
    if (opts.image) {
      return `<div class="media${cls}"><img src="${P.url(opts.image)}" alt="${P.esc(opts.alt || "")}" loading="lazy"></div>`;
    }
    const tone = opts.tone || "mist";
    const label = opts.label === false ? "" : `<span class="ph-label">${P.esc(opts.label || "Ảnh minh họa")}</span>`;
    return `<div class="media media-ph tone-${tone}${cls}" role="img" aria-label="${P.esc(opts.alt || "Ảnh minh họa")}">
      <span class="ph-sun"></span>${art}${label}</div>`;
  };
})(window.PACO);
