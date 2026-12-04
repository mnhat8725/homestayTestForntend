/* =========================================================
   DANH SÁCH HOMESTAY (dữ liệu mẫu — sửa / thêm / xóa tùy ý)

   Mỗi homestay gồm:
   - id         : mã không dấu, không trùng (dùng trên đường dẫn)
   - name       : tên homestay
   - hamlet     : xóm
   - type       : kiểu nhà
   - host       : tên chủ nhà
   - phone      : số Zalo / điện thoại (bấm vào sẽ mở Zalo)
   - image      : đường dẫn ảnh, ví dụ "assets/images/homestays/nha-may.jpg"
                  để trống "" sẽ hiện ảnh minh họa tự động
   - tone       : màu ảnh minh họa khi chưa có ảnh
                  (mist | indigo | tea | earth | dusk | snow)
   - rooms      : các loại phòng, unit = "người" hoặc "phòng"
   - suits      : hợp với kiểu trải nghiệm nào (dùng ở trang Hành trình)
                  san-may | sap-ong | nghi-duong
   - coords     : tọa độ trên bản đồ
   - featured   : true = hiện ở trang chủ
   ========================================================= */
window.PACO = window.PACO || {};

PACO.homestays = [
  {
    id: "nha-may-cha-day",
    name: "Nhà Mây Chà Đáy",
    hamlet: "Chà Đáy",
    type: "Nhà sàn gỗ truyền thống",
    host: "Anh Giàng A Sử",
    phone: "0899577004",
    image: "",
    tone: "mist",
    rating: 4.8,
    featured: true,
    summary:
      "Nhà sàn gỗ ba gian nhìn thẳng ra thung lũng, sáng sớm mở cửa là thấy biển mây tràn qua các đỉnh đá vôi.",
    description: [
      "Nhà Mây nằm ở rìa xóm Chà Đáy, cửa chính quay về hướng thung lũng. Gia đình anh Sử sinh sống ở đây ba đời, giữ nguyên khung gỗ pơ-mu và bếp lửa giữa nhà.",
      "Khách ở tầng trên với đệm, chăn điện và màn riêng; buổi tối cả nhà quây quần bên bếp lửa, nướng ngô và nghe kể chuyện bản.",
    ],
    highlights: ["View biển mây", "Bếp lửa", "Gần chợ phiên"],
    amenities: ["Wifi", "Nước nóng", "Chăn điện", "Bữa tối gia đình", "Chỗ đỗ ô tô", "Đưa đón chợ phiên"],
    rooms: [
      { name: "Đệm nhà sàn (ngủ chung)", unit: "người", price: 150000, capacity: 20 },
      { name: "Phòng đôi riêng", unit: "phòng", price: 450000, capacity: 2 },
    ],
    suits: ["san-may"],
    coords: { lat: 20.7418, lng: 104.9062 },
  },
  {
    id: "sap-ong-house",
    name: "Homestay Sáp Ong",
    hamlet: "Chà Đáy",
    type: "Nhà trình tường",
    host: "Chị Sùng Thị Mỷ",
    phone: "0987000002",
    image: "",
    tone: "indigo",
    rating: 4.9,
    featured: true,
    summary:
      "Nhà trình tường của gia đình làm nghề vẽ sáp ong — khách được ngồi cùng chị Mỷ vẽ hoa văn và nhuộm chàm.",
    description: [
      "Chị Mỷ là một trong những người phụ nữ Mông còn giữ trọn nghề vẽ sáp ong trên vải lanh ở Pà Cò. Gian chính của nhà vừa là chỗ ngủ, vừa là xưởng nhỏ treo đầy vải chàm đang phơi.",
      "Khách lưu trú được tặng một buổi trải nghiệm vẽ sáp ong và mang về tấm khăn do chính mình làm.",
    ],
    highlights: ["Workshop sáp ong", "Nhuộm chàm", "Không gian yên tĩnh"],
    amenities: ["Wifi", "Nước nóng", "Bữa sáng", "Lớp vẽ sáp ong", "Cho thuê trang phục Mông"],
    rooms: [
      { name: "Đệm nhà trình tường", unit: "người", price: 180000, capacity: 12 },
      { name: "Phòng gia đình", unit: "phòng", price: 650000, capacity: 4 },
    ],
    suits: ["sap-ong"],
    coords: { lat: 20.7431, lng: 104.9035 },
  },
  {
    id: "doi-che-pa-khom",
    name: "Đồi Chè Pà Khôm",
    hamlet: "Pà Khôm",
    type: "Bungalow gỗ giữa đồi chè",
    host: "Anh Vừ A Chống",
    phone: "0987000003",
    image: "",
    tone: "tea",
    rating: 4.7,
    featured: true,
    summary:
      "Bốn căn bungalow gỗ nép giữa đồi chè Shan Tuyết cổ thụ, sáng dậy hái chè, chiều ngồi hiên pha trà ngắm hoàng hôn.",
    description: [
      "Đồi Chè Pà Khôm nằm trên sườn núi phía đông xã, xung quanh là những gốc chè Shan Tuyết hàng trăm năm tuổi phủ rêu trắng.",
      "Mỗi căn bungalow có hiên riêng hướng ra đồi chè. Chủ nhà hướng dẫn khách hái búp, sao chè trên chảo gang và đóng gói làm quà.",
    ],
    highlights: ["Đồi chè cổ thụ", "Hiên riêng", "Trải nghiệm sao chè"],
    amenities: ["Wifi", "Nước nóng", "Phòng tắm riêng", "Bữa sáng", "Trà Shan Tuyết miễn phí"],
    rooms: [
      { name: "Bungalow đôi", unit: "phòng", price: 600000, capacity: 2 },
      { name: "Bungalow gia đình", unit: "phòng", price: 950000, capacity: 4 },
    ],
    suits: ["nghi-duong"],
    coords: { lat: 20.7349, lng: 104.9238 },
  },
  {
    id: "may-trang-lodge",
    name: "Mây Trắng Lodge",
    hamlet: "Pà Cò Lớn",
    type: "Bungalow vách kính",
    host: "Chị Thào Thị Dua",
    phone: "0987000004",
    image: "",
    tone: "snow",
    rating: 4.8,
    featured: false,
    summary:
      "Bungalow vách kính trên điểm cao nhất bản, nằm trên giường cũng ngắm được bình minh và biển mây.",
    description: [
      "Mây Trắng Lodge nằm trên mỏm đồi cao nhất xóm Pà Cò Lớn. Vách kính lớn giúp khách ngắm trọn thung lũng mà không cần bước ra ngoài khi trời lạnh.",
      "Phù hợp cặp đôi và gia đình nhỏ muốn nghỉ dưỡng yên tĩnh, có bồn tắm lá thuốc người Mông.",
    ],
    highlights: ["Vách kính", "Bồn tắm lá thuốc", "Điểm săn mây"],
    amenities: ["Wifi", "Điều hòa 2 chiều", "Phòng tắm riêng", "Bồn tắm lá thuốc", "Bữa sáng"],
    rooms: [
      { name: "Bungalow kính đôi", unit: "phòng", price: 900000, capacity: 2 },
      { name: "Bungalow kính gia đình", unit: "phòng", price: 1300000, capacity: 4 },
    ],
    suits: ["san-may", "nghi-duong"],
    coords: { lat: 20.7392, lng: 104.9131 },
  },
  {
    id: "nha-san-hoa-man",
    name: "Nhà Sàn Hoa Mận",
    hamlet: "Pà Cò Con",
    type: "Nhà sàn gỗ",
    host: "Anh Mùa A Tủa",
    phone: "0987000005",
    image: "",
    tone: "dusk",
    rating: 4.6,
    featured: false,
    summary:
      "Nhà sàn rộng giữa vườn mận, mùa xuân hoa trắng phủ kín sân — hợp đoàn đông và nhóm bạn.",
    description: [
      "Nhà sàn Hoa Mận có sân rộng và vườn mận bao quanh, tháng Giêng – tháng Hai hoa nở trắng cả lối vào.",
      "Gia chủ nhận nấu cỗ cho đoàn, tổ chức đốt lửa trại và giao lưu khèn Mông vào buổi tối.",
    ],
    highlights: ["Vườn mận", "Hợp đoàn đông", "Lửa trại"],
    amenities: ["Wifi", "Nước nóng", "Sân lửa trại", "Karaoke", "Nấu cỗ theo yêu cầu", "Chỗ đỗ xe khách"],
    rooms: [
      { name: "Đệm nhà sàn (ngủ chung)", unit: "người", price: 130000, capacity: 30 },
      { name: "Phòng riêng 4 người", unit: "phòng", price: 550000, capacity: 4 },
    ],
    suits: ["san-may", "sap-ong"],
    coords: { lat: 20.7334, lng: 104.9102 },
  },
  {
    id: "bep-lua-lan-tranh",
    name: "Bếp Lửa Lán Tranh",
    hamlet: "Pà Khôm",
    type: "Lán tranh & nhà gỗ",
    host: "Anh Hạng A Dê",
    phone: "0987000006",
    image: "",
    tone: "earth",
    rating: 4.5,
    featured: false,
    summary:
      "Lán tranh mộc mạc cạnh nương ngô, có bếp lửa ngoài trời và món thịt lợn bản nướng mắc khén.",
    description: [
      "Bếp Lửa Lán Tranh dành cho những ai muốn sống chậm và gần gũi nhất với nếp sinh hoạt người Mông.",
      "Buổi tối khách cùng chủ nhà nướng thịt, nấu thắng cố bên bếp lửa ngoài trời và uống rượu ngô men lá.",
    ],
    highlights: ["Giá tốt", "Bếp lửa ngoài trời", "Ẩm thực bản địa"],
    amenities: ["Nước nóng", "Bữa tối gia đình", "Bếp nướng ngoài trời", "Chỗ đỗ xe máy"],
    rooms: [
      { name: "Đệm lán tranh (ngủ chung)", unit: "người", price: 120000, capacity: 15 },
      { name: "Phòng gỗ đôi", unit: "phòng", price: 380000, capacity: 2 },
    ],
    suits: ["sap-ong", "nghi-duong"],
    coords: { lat: 20.7322, lng: 104.9267 },
  },
];
