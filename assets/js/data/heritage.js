/* =========================================================
   DI SẢN · VĂN HÓA · THIÊN NHIÊN · ẨM THỰC
   Mỗi mục là 1 thẻ ở trang Di sản và 1 trang chi tiết.
   - category : van-hoa | thien-nhien | am-thuc
   - body     : các đoạn văn của bài viết
   - quote    : câu trích dẫn (có thể bỏ)
   - glossary : "Chú giải thực địa" ở cột bên phải
   - contact  : (tùy chọn) người liên hệ tại địa điểm — bấm số sẽ mở Zalo
   ========================================================= */
window.PACO = window.PACO || {};

PACO.heritageCategories = [
  { key: "all", label: "Tất cả" },
  { key: "van-hoa", label: "Văn hóa Mông" },
  { key: "thien-nhien", label: "Thiên nhiên" },
  { key: "am-thuc", label: "Ẩm thực" },
];

PACO.heritage = [
  {
    id: "ve-sap-ong",
    category: "van-hoa",
    title: "Vẽ sáp ong trên vải lanh",
    place: "Xóm Chà Đáy",
    schedule: "Quanh năm",
    tone: "indigo",
    image: "",
    summary:
      "Từ sợi lanh tự dệt đến những nét sáp ong nóng chảy — nghề thủ công giữ lại ký ức núi rừng của người phụ nữ Mông.",
    body: [
      "Từ bao đời nay, người phụ nữ Mông ở Pà Cò học vẽ sáp ong từ khi còn nhỏ. Chiếc bút đồng nhỏ được hơ nóng trên bếp than, chấm vào sáp ong rồi kéo thành những đường hoa văn hình học trên nền vải lanh trắng ngà.",
      "Sau khi vẽ, tấm vải được nhúng vào thùng chàm hàng chục lần. Phần có sáp giữ nguyên màu trắng, phần còn lại ngả dần sang xanh đen ánh tím. Cuối cùng vải được luộc trong nước sôi để tẩy sáp, lộ ra hoa văn hoàn chỉnh.",
      "Mỗi hoa văn đều có tên và ý nghĩa riêng: hình xoắn ốc là con ốc nhớ đường về, hình chữ thập là ngã ba chợ phiên, hình răng cưa là dãy núi bao quanh bản.",
    ],
    quote: {
      text: "Trên nền vải lanh trắng ngà, từng nét sáp ong nóng chảy không chỉ vẽ nên hoa văn hình học, mà còn giữ lại ký ức về núi rừng và sự kiên nhẫn của người phụ nữ Mông.",
      source: "Ghi chép điền dã tại xóm Chà Đáy, xã Pà Cò",
    },
    glossary: [
      { term: "Vải lanh (Khuây)", tag: "Chất liệu bản địa", desc: "Sợi lanh tự nhiên dệt tay, bền, thoáng khí, giữ nếp xếp ly và thấm màu chàm sâu hơn vải công nghiệp." },
      { term: "Cây chàm (Nhuộm lá)", tag: "Sắc xanh truyền thống", desc: "Lá chàm ngâm ủ với vôi tôi tạo thành cao chàm. Vải phải nhúng và phơi hàng chục lần để đạt màu xanh đen ánh tím." },
      { term: "Bút sáp đồng", tag: "Dụng cụ", desc: "Ngòi đồng gắn cán tre, đầu xẻ rãnh để giữ sáp nóng — mỗi người thường tự làm bút cho tay mình." },
    ],
    contact: { name: "HTX Thổ cẩm Chà Đáy", phone: "0987000101" },
    coords: { lat: 20.7428, lng: 104.9048 },
  },
  {
    id: "cho-phien",
    category: "van-hoa",
    title: "Chợ phiên Pà Cò sáng Chủ Nhật",
    place: "Trung tâm xã Pà Cò",
    schedule: "Chủ Nhật hằng tuần",
    tone: "dusk",
    image: "",
    summary:
      "Phiên chợ tuần duy nhất của cụm xã Hang Kia – Pà Cò, nơi người dân bốn phương sườn núi mang nông sản về trao đổi.",
    body: [
      "Nếu muốn cảm nhận rõ nhất mạch đập của vùng đất này, hãy thức dậy từ năm giờ sáng ngày Chủ Nhật. Chợ phiên Pà Cò không mang dáng vẻ thương mại ồn ào; đó là nơi người dân mang theo gùi măng tươi, bó cải mèo đẫm sương, vài tấm vải lanh mới nhuộm chàm để trao đổi.",
      "Chợ cũng là nơi hẹn hò của thanh niên, nơi các cụ già gặp nhau uống bát rượu ngô và hỏi thăm họ hàng sau một tuần lao động trên nương.",
      "Đến chợ, đừng quên thử bát thắng cố nóng, bánh giầy nếp nương nướng than và mua vài bó chè Shan Tuyết làm quà.",
    ],
    quote: {
      text: "Chợ phiên không chỉ để mua bán — đó là nơi cả bản gặp nhau sau một tuần trên nương.",
      source: "Lời kể của cụ Giàng A Pó, xóm Pà Cò Lớn",
    },
    glossary: [
      { term: "Chợ phiên Chủ Nhật", tag: "Họp từ 05:30 sáng", desc: "Phiên chợ tuần duy nhất của cụm xã Hang Kia – Pà Cò, giữ vai trò kết nối giao thương nông sản và gìn giữ trang phục dân tộc." },
      { term: "Gùi", tag: "Vật dụng", desc: "Đan bằng tre, mây; người Mông dùng gùi để mang mọi thứ từ nương ngô đến phiên chợ." },
    ],
    coords: { lat: 20.7375, lng: 104.9144 },
  },
  {
    id: "bien-may",
    category: "thien-nhien",
    title: "Biển mây thung lũng đá vôi",
    place: "Đồi Pà Khôm – Pà Cò Lớn",
    schedule: "Tháng 10 – Tháng 4 · 05:30–07:30",
    tone: "mist",
    image: "",
    summary:
      "Ở độ cao hơn 1.100 m, những sáng se lạnh sau mưa, mây cuộn đầy thung lũng giữa các đỉnh núi đá vôi.",
    body: [
      "Pà Cò nằm trên cao nguyên đá vôi ở cửa ngõ Tây Bắc. Chênh lệch nhiệt độ ngày và đêm lớn khiến hơi nước ngưng tụ thành những lớp mây dày phủ kín thung lũng vào sáng sớm.",
      "Thời điểm đẹp nhất là sau một trận mưa nhỏ, trời quang, gió nhẹ. Bạn nên có mặt ở điểm ngắm trước 5 giờ 30 để thấy mặt trời nhô lên khỏi biển mây.",
      "Mang theo áo ấm, đèn pin và giày bám tốt vì đường lên đồi có thể trơn do sương.",
    ],
    quote: {
      text: "Mây không đến theo lịch — chỉ người dậy sớm và kiên nhẫn mới gặp.",
      source: "Kinh nghiệm của các chủ homestay Pà Cò",
    },
    glossary: [
      { term: "Đèo Đá Trắng (Thung Khe)", tag: "Cửa ngõ Quốc lộ 6", desc: "Điểm dừng chân đặc trưng trên đường từ Hà Nội lên Pà Cò, cách trung tâm xã khoảng 28 km đường đèo." },
      { term: "Sương muối", tag: "Tháng 12 – Tháng 1", desc: "Những đêm nhiệt độ xuống dưới 3°C, sương đóng thành lớp trắng mỏng trên lá cải và mái nhà." },
    ],
    coords: { lat: 20.7365, lng: 104.9205 },
  },
  {
    id: "che-shan-tuyet",
    category: "thien-nhien",
    title: "Đồi chè Shan Tuyết cổ thụ",
    place: "Xóm Pà Khôm",
    schedule: "Thu hái: Tháng 3 – Tháng 9",
    tone: "tea",
    image: "",
    summary:
      "Những gốc chè trăm tuổi phủ rêu trắng mọc trên sườn núi đá vôi, cho búp chè có lớp lông tơ trắng như tuyết.",
    body: [
      "Chè Shan Tuyết ở Pà Cò mọc tự nhiên trên sườn núi cao, quanh năm mây mù. Lá chè dày, búp phủ lớp lông tơ trắng — vì thế mới có tên “tuyết”.",
      "Người Mông hái chè bằng tay, sao trên chảo gang bằng bếp củi. Nước chè vàng sánh, vị chát dịu và hậu ngọt sâu.",
      "Du khách có thể tham gia một buổi hái và sao chè cùng gia đình bản địa, rồi mang về gói chè tự tay mình làm.",
    ],
    glossary: [
      { term: "Shan Tuyết", tag: "Giống chè", desc: "Giống chè cổ mọc ở độ cao trên 1.000 m, búp to phủ lông tơ trắng." },
      { term: "Sao chè chảo gang", tag: "Chế biến thủ công", desc: "Đảo chè liên tục trên chảo nóng để diệt men, giữ hương và màu nước." },
    ],
    coords: { lat: 20.7352, lng: 104.9251 },
  },
  {
    id: "nha-trinh-tuong",
    category: "van-hoa",
    title: "Nhà trình tường mái pơ-mu",
    place: "Xóm Pà Cò Lớn",
    schedule: "Tham quan quanh năm",
    tone: "earth",
    image: "",
    summary:
      "Tường đất nện dày nửa mét, mái gỗ pơ-mu — kiến trúc giúp người Mông ấm về đông, mát về hè.",
    body: [
      "Nhà trình tường được dựng bằng cách nện đất trong khuôn gỗ, từng lớp chồng lên nhau. Tường dày giữ nhiệt rất tốt trong những đêm đông dưới 5°C.",
      "Mái lợp bằng gỗ pơ-mu xẻ mỏng hoặc ngói âm dương. Mỗi nếp nhà đều mở cửa hướng về thung lũng, nơi những nương ngô, vườn mận và ruộng chè nối tiếp nhau theo đường đồng mức.",
      "Hiện nhiều gia đình đã chuyển sang nhà xây, nên những ngôi nhà trình tường còn lại càng trở nên quý giá.",
    ],
    glossary: [
      { term: "Trình tường", tag: "Kỹ thuật xây", desc: "Nện đất ẩm trong khuôn ván gỗ, mỗi lớp dày khoảng 10 cm, nện đến khi đất chắc như đá." },
      { term: "Gỗ pơ-mu", tag: "Vật liệu", desc: "Gỗ thơm, chịu ẩm, không mối mọt — thường dùng lợp mái và làm cột nhà." },
    ],
    coords: { lat: 20.7398, lng: 104.9152 },
  },
  {
    id: "thang-co",
    category: "am-thuc",
    title: "Thắng cố & mèn mén",
    place: "Chợ phiên & các homestay",
    schedule: "Ngon nhất sáng Chủ Nhật",
    tone: "dusk",
    image: "",
    summary:
      "Nồi thắng cố nghi ngút bên chợ phiên và đĩa mèn mén vàng ươm — hai món gắn với đời sống người Mông.",
    body: [
      "Thắng cố là món hầm từ thịt và nội tạng ngựa hoặc bò, nêm thảo quả, quế, hồi. Nồi thắng cố to đặt giữa chợ là nơi cả bản ngồi lại bên nhau.",
      "Mèn mén làm từ ngô xay nhỏ, đồ hai lần trên chõ gỗ, ăn cùng canh cải mèo. Đây là món ăn hằng ngày của người Mông vùng cao.",
      "Nếu không quen thắng cố, bạn có thể thử gà bản nướng, lẩu cá tầm hoặc thịt lợn bản nướng mắc khén tại các homestay.",
    ],
    glossary: [
      { term: "Cải mèo", tag: "Rau bản địa", desc: "Cải lá to, hơi đắng, ngọt hậu — mọc tốt nhất vào mùa đông có sương." },
      { term: "Mắc khén", tag: "Gia vị rừng", desc: "Hạt tiêu rừng thơm cay nồng, dùng tẩm ướp thịt nướng." },
    ],
    coords: { lat: 20.7378, lng: 104.9139 },
  },
  {
    id: "ruou-ngo",
    category: "am-thuc",
    title: "Rượu ngô men lá & bánh giầy nếp nương",
    place: "Các xóm Pà Cò",
    schedule: "Quanh năm · bánh giầy dịp Tết",
    tone: "earth",
    image: "",
    summary:
      "Rượu ngô ủ bằng men lá rừng và chiếc bánh giầy nướng than — hương vị của bếp lửa ngày se lạnh.",
    body: [
      "Rượu ngô men lá được nấu từ ngô nương, ủ với men làm từ hàng chục loại lá rừng. Rượu trong, thơm, uống êm nhưng say lâu.",
      "Bánh giầy được giã từ gạo nếp nương trong cối gỗ lớn, thường làm vào dịp Tết Mông. Khi ăn, bánh được nướng trên than hồng đến khi phồng vàng.",
    ],
    glossary: [
      { term: "Men lá", tag: "Bí quyết gia truyền", desc: "Hỗn hợp lá rừng phơi khô giã nhỏ trộn bột gạo, mỗi nhà có công thức riêng." },
    ],
    coords: { lat: 20.7341, lng: 104.9118 },
  },
];
