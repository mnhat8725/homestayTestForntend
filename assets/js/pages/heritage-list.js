/* Trang Di sản: tab lọc theo chủ đề (đọc ?cat= trên đường dẫn) */
(function (P) {
  const valid = P.heritageCategories.map((c) => c.key);
  let current = valid.includes(P.param("cat")) ? P.param("cat") : "all";

  const tabs = P.$("#cat-tabs");
  tabs.innerHTML = P.heritageCategories
    .map((c) => `<button type="button" role="tab" data-cat="${c.key}">${c.label}</button>`)
    .join("");

  function render() {
    P.$$("button", tabs).forEach((b) => {
      const on = b.dataset.cat === current;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", String(on));
    });

    const list = P.heritage
      .map((h, i) => ({ h, i }))
      .filter(({ h }) => current === "all" || h.category === current);

    // Thẻ đầu tiên rộng gấp đôi cho giống bố cục tạp chí
    P.$("#story-list").innerHTML = list.map(({ h, i }, k) => P.storyCard(h, i, k === 0 && list.length > 2)).join("");
  }

  tabs.addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    current = b.dataset.cat;
    const url = new URL(location.href);
    current === "all" ? url.searchParams.delete("cat") : url.searchParams.set("cat", current);
    history.replaceState(null, "", url);
    render();
  });

  render();
})(window.PACO);
