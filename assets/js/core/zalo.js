/* =========================================================
   ZALO & ĐIỆN THOẠI
   - Link Zalo: https://zalo.me/<số điện thoại>
   - Zalo không cho điền sẵn tin nhắn qua link, nên khi khách bấm
     "Gửi qua Zalo", trang sẽ SAO CHÉP sẵn tin nhắn rồi mở Zalo,
     khách chỉ cần dán (Ctrl+V / giữ & Dán) rồi gửi.
   ========================================================= */
window.PACO = window.PACO || {};

(function (P) {
  const digits = (phone) => String(phone).replace(/\D/g, "");

  P.zalo = {
    link: (phone) => "https://zalo.me/" + digits(phone),
    tel: (phone) => "tel:" + digits(phone),

    // "0987000001" -> "0987 000 001"
    format: (phone) => {
      const d = digits(phone);
      return d.length === 10 ? `${d.slice(0, 4)} ${d.slice(4, 7)} ${d.slice(7)}` : d;
    },

    // Số điện thoại dạng link — bấm vào mở Zalo
    phoneLink: (phone, extraCls = "") =>
      `<a class="zalo-phone ${extraCls}" href="${P.zalo.link(phone)}" target="_blank" rel="noopener" title="Nhắn Zalo ${P.zalo.format(phone)}">
        <span class="zalo-badge">Zalo</span><span>${P.zalo.format(phone)}</span></a>`,

    // Sao chép tin nhắn + mở Zalo
    send: (phone, message) => {
      // Mở cửa sổ trước (trong cùng cú bấm) để trình duyệt không chặn popup
      const win = window.open(P.zalo.link(phone), "_blank", "noopener");
      P.copy(message).then((ok) => {
        P.toast(ok ? "Đã sao chép tin nhắn — hãy dán vào khung chat Zalo rồi gửi" : "Đã mở Zalo — bạn nhập tin nhắn để đặt phòng nhé");
      });
      if (!win) location.href = P.zalo.link(phone);
    },
  };
})(window.PACO);
