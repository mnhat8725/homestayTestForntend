/* =========================================================
   DỮ LIỆU CÔNG CỤ "LÊN LỊCH TRÌNH"

   Cách hoạt động:
   - durations : khung lịch trình theo số ngày
   - Trong khung, mục có  focus: "d1pm"  sẽ được thay bằng hoạt động
     tương ứng của "trọng tâm trải nghiệm" khách chọn (focuses).
   - Mục có  market: true  sẽ thay bằng hoạt động chợ phiên
     (nếu khách tích ô Chủ Nhật) hoặc hoạt động thay thế.
   ========================================================= */
window.PACO = window.PACO || {};

PACO.itinerary = {
  fromHanoi: "~165 km",

  durations: {
    "2n1d": {
      label: "2 ngày 1 đêm",
      days: [
        {
          title: "Hà Nội — Đèo Thung Khe — Nhập bản Pà Cò",
          items: [
            { time: "07:00", title: "Khởi hành theo Quốc lộ 6", desc: "Di chuyển từ Hà Nội qua Lương Sơn – dốc Cun – đèo Thung Khe (Đèo Đá Trắng), dừng chân ngắm thung lũng Mai Châu." },
            { time: "11:30", title: "Đến xã Pà Cò & nhận phòng homestay", desc: "Nhận nhà nghỉ cộng đồng tại xóm Chà Đáy hoặc Pà Khôm, thưởng thức bữa trưa với gà bản, rau cải mèo và xôi nếp nương." },
            { time: "14:30", focus: "d1pm" },
            { time: "19:00", title: "Bữa tối bên bếp lửa & giao lưu văn nghệ", desc: "Thưởng thức lẩu cá tầm hoặc thịt lợn bản nướng mắc khén, nhấp chén rượu ngô men lá giữa tiết trời se lạnh 12–16°C." },
          ],
        },
        {
          title: "Săn biển mây bình minh",
          titleMarket: "Săn biển mây bình minh — Chợ phiên Pà Cò",
          items: [
            { time: "05:30", title: "Đón bình minh trên biển mây Hang Kia – Pà Cò", desc: "Lên điểm ngắm mây sớm trước khi mặt trời mọc, chiêm ngưỡng thung lũng mây cuộn giữa các đỉnh núi đá vôi." },
            { time: "07:15", market: true },
            { time: "09:30", focus: "d2am" },
            { time: "11:30", title: "Ăn trưa & thu xếp hành lý", desc: "Dùng bữa trưa địa phương, mua chè Shan Tuyết hoặc khăn thổ cẩm làm quà trước khi tạm biệt gia chủ." },
            { time: "13:30", title: "Khởi hành về Hà Nội", desc: "Theo Quốc lộ 6 trở về đồng bằng, có thể ghé thung lũng Mai Châu hoặc đèo Thung Khe chụp ảnh." },
          ],
        },
      ],
    },

    "3n2d": {
      label: "3 ngày 2 đêm",
      days: [
        {
          title: "Hà Nội — Đèo Thung Khe — Nhập bản Pà Cò",
          items: [
            { time: "07:00", title: "Khởi hành theo Quốc lộ 6", desc: "Di chuyển từ Hà Nội qua Lương Sơn – dốc Cun – đèo Thung Khe (Đèo Đá Trắng), dừng chân ngắm thung lũng Mai Châu." },
            { time: "11:30", title: "Đến xã Pà Cò & nhận phòng homestay", desc: "Nhận phòng, ăn trưa cùng gia chủ và nghỉ ngơi làm quen với khí hậu vùng cao." },
            { time: "14:30", focus: "d1pm" },
            { time: "19:00", title: "Bữa tối bên bếp lửa", desc: "Thưởng thức gà bản, cải mèo luộc và rượu ngô men lá cùng gia đình chủ nhà." },
          ],
        },
        {
          title: "Một ngày sống cùng bản",
          titleMarket: "Biển mây — Chợ phiên — Một ngày sống cùng bản",
          items: [
            { time: "05:30", title: "Đón bình minh trên biển mây", desc: "Lên điểm ngắm mây sớm, mang theo áo ấm và đèn pin." },
            { time: "07:15", market: true },
            { time: "09:30", focus: "d2am" },
            { time: "14:00", focus: "d2pm" },
            { time: "19:00", title: "Đêm văn nghệ khèn Mông & lửa trại", desc: "Giao lưu múa khèn, hát giao duyên cùng thanh niên trong bản." },
          ],
        },
        {
          title: "Đồi chè — Mai Châu — Hà Nội",
          items: [
            { time: "06:30", focus: "d3am" },
            { time: "10:30", title: "Trả phòng & mua quà", desc: "Mua chè Shan Tuyết, mật ong bạc hà hoặc khăn thổ cẩm vẽ sáp ong." },
            { time: "12:00", title: "Ăn trưa tại thung lũng Mai Châu", desc: "Dừng chân ở bản Lác hoặc bản Poom Coọng, thưởng thức cơm lam, cá suối nướng." },
            { time: "14:00", title: "Khởi hành về Hà Nội", desc: "Theo Quốc lộ 6, dự kiến về đến Hà Nội khoảng 17:30." },
          ],
        },
      ],
    },
  },

  focuses: {
    "san-may": {
      label: "Săn mây & Cảnh quan",
      activities: {
        d1pm: { title: "Khảo sát điểm săn mây & hoàng hôn đồi chè", desc: "Di chuyển lên triền đồi cao ngắm toàn cảnh thung lũng đá vôi lúc nắng chiều nghiêng bóng trước khi sương xuống." },
        d2am: { title: "Trekking sống lưng núi Pà Khôm", desc: "Đi bộ 4 km theo đường mòn trên sống núi, ngắm thung lũng Hang Kia từ trên cao." },
        d2pm: { title: "Chinh phục điểm ngắm hoàng hôn Pà Cò Lớn", desc: "Leo lên mỏm đá cao nhất bản, chụp ảnh hoàng hôn và biển mây chiều (nếu có)." },
        d3am: { title: "Săn mây lần hai & chụp ảnh đồi chè", desc: "Thêm một buổi bình minh để tăng cơ hội gặp biển mây dày, sau đó dạo đồi chè Shan Tuyết." },
      },
    },
    "sap-ong": {
      label: "Vẽ sáp ong & Chàm",
      activities: {
        d1pm: { title: "Thăm xưởng vẽ sáp ong xóm Chà Đáy", desc: "Xem quy trình từ se sợi lanh, dệt vải đến vẽ sáp ong, trò chuyện với các nghệ nhân người Mông." },
        d2am: { title: "Workshop: tự vẽ khăn sáp ong", desc: "Ngồi cùng nghệ nhân, dùng bút đồng vẽ hoa văn trên vải lanh — mang về tấm khăn do chính bạn làm." },
        d2pm: { title: "Nhuộm chàm & mặc thử trang phục Mông", desc: "Nhúng vải vào thùng chàm, tìm hiểu ý nghĩa hoa văn và chụp ảnh với trang phục truyền thống." },
        d3am: { title: "Hoàn thiện sản phẩm & tham quan nhà trình tường", desc: "Luộc sáp, phơi vải và ghé thăm những nếp nhà trình tường mái pơ-mu còn sót lại." },
      },
    },
    "nghi-duong": {
      label: "Nghỉ dưỡng & Trà",
      activities: {
        d1pm: { title: "Thưởng trà Shan Tuyết trên hiên đồi chè", desc: "Nghỉ ngơi, nhâm nhi trà cổ thụ và ngắm hoàng hôn từ hiên bungalow." },
        d2am: { title: "Hái chè & sao chè chảo gang", desc: "Cùng gia đình bản địa hái búp chè và sao trên chảo gang bằng bếp củi." },
        d2pm: { title: "Tắm lá thuốc người Mông", desc: "Thư giãn trong bồn gỗ ngâm lá thuốc rừng, giúp ngủ ngon và giảm mệt mỏi." },
        d3am: { title: "Yoga & cà phê buổi sớm giữa mây", desc: "Buổi sáng chậm rãi, tập giãn cơ ngoài trời và thưởng thức bữa sáng nhẹ." },
      },
    },
  },

  market: {
    yes: { title: "Hòa mình vào Chợ phiên Pà Cò (Chủ Nhật)", desc: "Dạo bước giữa sắc xanh chàm rực rỡ, thưởng thức thắng cố, bánh giầy nếp nương và mua nông sản sạch từ người dân." },
    no: { title: "Ăn sáng & dạo quanh bản", desc: "Thưởng thức bánh ngô, trứng gà đồi và đi bộ quanh xóm, ghé thăm các gia đình người Mông." },
  },
};
