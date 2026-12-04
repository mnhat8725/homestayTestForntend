/* Trang chủ: thông số, homestay nổi bật, di sản nổi bật */
(function (P) {
  P.$("#facts").innerHTML = P.site.facts
    .map((f) => `<div class="fact"><span>${f.label}</span><b>${f.value}</b></div>`)
    .join("");

  P.$("#featured-stays").innerHTML = P.homestays
    .filter((s) => s.featured)
    .slice(0, 3)
    .map(P.stayCard)
    .join("");

  P.$("#featured-stories").innerHTML = P.heritage
    .slice(0, 3)
    .map((h, i) => P.storyCard(h, i))
    .join("");
})(window.PACO);
