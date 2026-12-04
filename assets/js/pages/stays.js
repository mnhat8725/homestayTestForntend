/* Trang Lưu trú: lọc theo xóm + sắp xếp */
(function (P) {
  const state = { hamlet: "all", sort: "default" };
  const hamlets = [...new Set(P.homestays.map((s) => s.hamlet))];

  const filterEl = P.$("#hamlet-filter");
  filterEl.innerHTML = [`<button class="chip is-active" data-hamlet="all">Tất cả</button>`]
    .concat(hamlets.map((h) => `<button class="chip" data-hamlet="${h}">Xóm ${h}</button>`))
    .join("");

  function render() {
    let list = P.homestays.filter((s) => state.hamlet === "all" || s.hamlet === state.hamlet);

    if (state.sort === "price-asc") list = [...list].sort((a, b) => P.minPrice(a) - P.minPrice(b));
    if (state.sort === "price-desc") list = [...list].sort((a, b) => P.minPrice(b) - P.minPrice(a));
    if (state.sort === "rating") list = [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0));

    P.$("#result-count").textContent = `${list.length} homestay`;
    P.$("#stay-list").innerHTML = list.length
      ? list.map(P.stayCard).join("")
      : `<div class="empty" style="grid-column:1/-1">Chưa có homestay nào ở xóm này.</div>`;
  }

  filterEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-hamlet]");
    if (!btn) return;
    state.hamlet = btn.dataset.hamlet;
    P.$$(".chip", filterEl).forEach((c) => c.classList.toggle("is-active", c === btn));
    render();
  });

  P.$("#sort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    render();
  });

  render();
})(window.PACO);
