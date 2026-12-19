/* ============================================================
   MediaOS — Content kiến thức: dữ liệu mặc định
   3 nhóm chủ đề, kịch bản (tiếng Việt, dạng văn bản), video mẫu.
   Trong kịch bản: dòng bắt đầu bằng "# " là tiêu đề đoạn.
   Nội dung biên tập sửa trên app được lưu trong trình duyệt (localStorage),
   file này chỉ là bản mặc định ban đầu.
   ============================================================ */

'use strict';

const CONTENT_LIB = {

  categories: [
    { id:'niem-tin',     icon:'🤝', label:'Câu chuyện và niềm tin',
      desc:'Kể chuyện bản thân, chuyện khách hàng, vì sao chọn sản phẩm. Tạo niềm tin trước khi bán.' },
    { id:'kien-thuc-da', icon:'🌿', label:'Kiến thức về da',
      desc:'Dấu hiệu, nguyên nhân, thói quen sai về da. Thể hiện mình hiểu làn da phụ nữ.' },
    { id:'hoat-chat',    icon:'⚗️', label:'Hoạt chất và cách dùng',
      desc:'Thành phần, cách chọn, thứ tự và cách dùng sản phẩm đúng.' }
  ],

  statuses: ['Chưa làm', 'Đang viết', 'Đã duyệt', 'Đã quay', 'Đã đăng'],

  /* Từ khóa tự động phân loại video mẫu (so khớp không phân biệt hoa thường) */
  keywords: {
    'niem-tin': ['câu chuyện','chuyện','trải nghiệm','hành trình','khách hàng','khách','trước và sau','trước sau','niềm tin','tin tưởng','vì sao chọn','tại sao chọn','thương hiệu','cảm hứng','tự tin','yêu bản thân','phụ nữ','cuộc sống','thói quen sống','tôi đã','của tôi','bản thân',
                 '故事','客人','信任','自信','愛自己','女人','我以前','經驗','見證'],
    'kien-thuc-da': ['da','làn da','mụn','lỗ chân lông','khô','dầu','nhạy cảm','kích ứng','quầng thâm','thâm','nám','tàn nhang','lão hóa','nếp nhăn','chảy xệ','xỉn','sạm','dấu hiệu','nguyên nhân','sai lầm','hàng rào','bong tróc','mẩn đỏ','thiếu nước','rửa mặt','tẩy trang',
                     '皮膚','肌膚','痘','粉刺','毛孔','乾','出油','敏感','黑眼圈','暗沉','細紋','屏障','脫皮'],
    'hoat-chat': ['hoạt chất','thành phần','retinol','retinal','acid','axit','aha','bha','pha','vitamin c','niacinamide','collagen','ceramide','hyaluronic','peptide','serum','tinh chất','kem dưỡng','kem chống nắng','chống nắng','mặt nạ','cách dùng','cách chọn','chọn mua','thứ tự','nồng độ','công thức','sản phẩm','dùng thế nào',
                  '成分','精華','A醇','酸','膠原蛋白','玻尿酸','神經醯胺','防曬','面膜','怎麼選','順序','濃度']
  },

  videos: [
    { id:'v1', url:'https://www.instagram.com/p/Df3hvbbPFBj/', cat:'niem-tin',     title:'Phụ nữ sau 40 phải biết yêu bản thân', note:'Cấu trúc "A quan trọng hơn B", kết bằng câu bình luận cố định 我會越來越好 để kéo tương tác.' },
    { id:'v2', url:'https://www.instagram.com/p/DftNK5gvpQk/', cat:'niem-tin',     title:'Dưỡng da 10 phút, bỏ được phấn nền', note:'Người dẫn kể thói quen của chính mình, xóa 2 rào cản "phải mua nhiều, phải thoa nhiều". Kết bằng mời nhắn tin.' },
    { id:'v3', url:'https://www.instagram.com/p/DdLBiclPHEc/', cat:'niem-tin',     title:'3 thói quen khiến bạn không giàu', note:'Chủ đề ngoài làm đẹp, cùng khung 3 ý và câu bình luận cố định như video "Phụ nữ sau 40".' },
    { id:'v4', url:'https://www.instagram.com/p/DbccEY_vALk/', cat:'kien-thuc-da', title:'Quầng thâm mắt: 3 thực phẩm nên ăn', note:'Cho kiến thức trước, chuyển sang "chăm trong lẫn ngoài" rồi mới nhắc dịch vụ. Tạo uy tín bằng con số khách hàng.' },
    { id:'v5', url:'https://www.instagram.com/p/Dcxo33Jvk63/', cat:'kien-thuc-da', title:'Dưỡng mãi không hiệu quả: 3 nguyên nhân', note:'Khung 7 bước: nỗi đau, đừng trách sản phẩm, xin tim và lưu, 3 ý, chăm theo từng người, con số uy tín, mời theo dõi.' },
    { id:'v6', url:'https://www.instagram.com/p/DfPBkoWxZ3O/', cat:'kien-thuc-da', title:'5 tín hiệu cầu cứu của làn da', note:'Người xem tự đối chiếu với da mình. Kết bằng mời bình luận từ khóa 皮膚 để nhận cách khắc phục.' },
    { id:'v7', url:'https://www.instagram.com/p/DQ8Vc-4gQlS/', cat:'niem-tin',     title:'Tủ đầy mỹ phẩm, vì sao chỉ giới thiệu hãng mình hiểu', note:'Ví dụ "bị cảm mà uống thuốc giảm đau". Biến việc chỉ bán một hãng thành điểm cộng.' },
    { id:'v8', url:'https://www.instagram.com/p/DNIobJtvXIS/', cat:'kien-thuc-da', title:'Có nên dùng miếng dán mụn?', note:'Phủ định thẳng một thói quen phổ biến, giải thích bằng chuyện khách thật, rồi chỉ cách dùng đúng.' },
    { id:'v9', url:'https://www.instagram.com/p/DMdINIavxg_/', cat:'hoat-chat',    title:'Lỗ chân lông to và cách chọn collagen', note:'3 tiêu chí chọn mua chính là điểm bán của sản phẩm, trình bày như kiến thức trung lập. Kết bằng "Bạn học được chưa?".' }
  ],

  topics: [
    { id:'t1', cat:'kien-thuc-da', status:0, title:'Càng rửa mặt da càng khô', script:
`Khung: Bạn đang làm sai · Độ dài: khoảng 45 giây · Từ khóa bình luận: 洗臉
Nỗi đau khách hàng: rửa mặt kỹ mỗi ngày mà da vẫn khô, căng rít.

# Mở đầu (0–3 giây)
"Bạn có phải ngày nào cũng rửa mặt rất kỹ, mà da càng rửa càng khô, càng căng rít?"

# Phủ định (3–6 giây)
"Đừng vội đổi sữa rửa mặt, có thể bạn đang rửa sai cách."

# Kêu gọi lưu (6–9 giây)
"Nhớ thả tim, chia sẻ cho người bạn hay bị khô da, sợ không tìm lại được thì lưu video trước nhé."

# Nội dung chính (9–32 giây)
"Thứ nhất, nước quá nóng. Nước nóng cuốn luôn lớp dầu tự nhiên mà da cần, chỉ cần nước ấm gần nhiệt độ cơ thể là đủ."
"Thứ hai, rửa quá lâu, quá nhiều lần. Một ngày rửa hai lần là đủ, đừng để sữa rửa mặt trên da quá lâu."
"Thứ ba, chà khăn thật mạnh. Khi lau khô, chỉ ấn nhẹ khăn lên mặt, đừng chà qua lại."

# Chốt (32–38 giây)
"Rửa mặt là bước đầu tiên của dưỡng da. Làm đúng bước đầu thì các bước sau mới không uổng công."

# Kêu gọi hành động (38–45 giây)
"Muốn biết da bạn nên rửa thế nào? Bình luận '洗臉', tôi gửi bạn các bước rửa mặt đúng."

# Hình ảnh
Cận mặt người dẫn. Chữ to ①②③ trên màn hình. Cảnh vòi nước bốc hơi, minh họa ấn nhẹ khăn.` },

    { id:'t2', cat:'hoat-chat', status:0, title:'Chọn kem dưỡng ẩm mùa đông nhớ 3 điểm', script:
`Khung: Chọn X nhớ 3 điểm · Độ dài: khoảng 46 giây · Từ khóa bình luận: 保濕
Nỗi đau khách hàng: mùa đông da khô bong tróc, thoa kem dày lại bí và nổi mụn ẩn.

# Mở đầu (0–3 giây)
"Mùa đông đến là da khô bong tróc, trang điểm thì mốc nền?"

# Vấn đề (3–7 giây)
"Nhiều người cứ thoa thật nhiều kem, kết quả da càng bí, còn nổi mụn ẩn."

# Dẫn vào (7–10 giây)
"Trước khi chọn sản phẩm dưỡng ẩm, nhớ 3 điểm này."

# Nội dung chính (10–34 giây)
"Thứ nhất, xem thành phần. Chọn loại có thành phần giữ ẩm như ceramide, hyaluronic acid để giữ nước cho da."
"Thứ hai, xem kết cấu. Da dầu chọn dạng gel hoặc sữa dưỡng mỏng nhẹ, da khô mới hợp kem đặc."
"Thứ ba, xem mức kích ứng. Giao mùa da nhạy cảm hơn, nên tránh loại nhiều cồn và hương liệu."

# Chốt (34–40 giây)
"Dưỡng ẩm không phải càng thoa dày càng tốt, mà phải chọn đúng, thoa đúng."

# Kêu gọi hành động (40–46 giây)
"Chưa biết mình hợp loại nào? Bình luận '保濕', tôi xem giúp bạn."

# Ghi chú cho biên tập
Sửa 3 tiêu chí cho trùng đúng điểm mạnh của sản phẩm dưỡng ẩm mình đang bán. Không nhắc giá.

# Hình ảnh
Cận vùng da khô. So 2 kết cấu trên mu bàn tay. Cận bảng thành phần sản phẩm.` },

    { id:'t3', cat:'kien-thuc-da', status:0, title:'5 dấu hiệu da đang thiếu nước', script:
`Khung: N dấu hiệu · Độ dài: khoảng 60 giây · Từ khóa bình luận: 缺水
Nỗi đau khách hàng: da đổ dầu mà vẫn căng, mốc nền, không biết là do thiếu nước.

# Mở đầu (0–4 giây)
"Nếu da bạn có 5 dấu hiệu này, tức là da đang thiếu nước, nhất định phải xem hết."

# Hiểu lầm (4–8 giây)
"Nhiều người nghĩ chỉ da khô mới thiếu nước, thật ra da dầu cũng bị."

# Năm dấu hiệu (8–45 giây)
"Một, trang điểm dễ mốc nền."
"Hai, rửa mặt xong không thoa gì là thấy căng rít ngay."
"Ba, nếp nhăn nhỏ rõ hơn, nhất là quanh mắt và khóe miệng."
"Bốn, đổ dầu nhiều hơn nhưng sờ vào vẫn thấy sần."
"Năm, thoa đồ dưỡng thấy châm chích."

# Chốt (45–52 giây)
"Thiếu nước không phải cứ thoa thật nhiều, mà phải cấp nước vào rồi khóa nước lại."

# Kêu gọi hành động (52–60 giây)
"Bạn có mấy dấu hiệu? Bình luận '缺水', tôi chỉ bạn cách cấp nước."

# Hình ảnh
Mỗi dấu hiệu hiện một chữ số to. Người dẫn đếm ngón tay.` },

    { id:'t4', cat:'niem-tin', status:0, title:'Vì sao tôi chọn mỹ phẩm Hàn cho da phụ nữ Đài Loan', script:
`Khung: Câu chuyện và niềm tin · Độ dài: khoảng 70 giây · Kết bằng: mời nhắn tin
Nỗi đau khách hàng: nghi ngờ "lại một bên bán hàng", chưa tin thương hiệu.

# Mở đầu (0–6 giây)
"Tôi gặp rất nhiều chị em Đài Loan mua cả tủ mỹ phẩm mà da vẫn không ổn định."

# Vấn đề (6–15 giây)
"Đài Loan hè thì nóng ẩm, đông lại khô, da rất dễ bị ngoài dầu trong khô."

# Câu chuyện của người dẫn (15–30 giây)
"Trước đây tôi cũng vậy, trên mạng giới thiệu gì là mua theo…"
Người dẫn kể chuyện thật của mình: đã thử gì, da từng gặp vấn đề gì.

# Vì sao chọn sản phẩm này (30–45 giây)
"Tôi chọn thương hiệu này vì…"
Biên tập điền lý do thật của sản phẩm, không nói quá, không so sánh hạ thấp hãng khác.

# Cam kết (45–60 giây)
"Tôi chỉ giới thiệu những sản phẩm chính mình đã dùng và hiểu rõ công thức."

# Kêu gọi hành động (60–70 giây)
"Nếu dưỡng mãi mà da không khá lên, nhắn tin cho tôi, tôi xem da giúp bạn."

# Hình ảnh
Người dẫn nói thẳng vào camera. Xen cảnh sản phẩm trên bàn. Không chèn giá.` },

    { id:'t5', cat:'hoat-chat', status:0, title:'Thoa đúng thứ tự mới hiệu quả', script:
`Khung: Kiến thức → giải pháp · Độ dài: khoảng 80 giây · Từ khóa bình luận: 順序
Nỗi đau khách hàng: thoa nhiều lọ mà da không thay đổi.

# Mở đầu (0–5 giây)
"Bạn có phải thoa rất nhiều lọ mà da vẫn chẳng thay đổi?"

# Phủ định (5–12 giây)
"Đừng vội trách sản phẩm, có thể bạn đang thoa sai thứ tự."

# Kêu gọi lưu (12–20 giây)
"Nhớ thả tim, sợ không tìm lại được thì lưu video trước nhé."

# Nội dung chính (20–50 giây)
"Nguyên tắc là từ lỏng đến đặc, từ mỏng đến dày: nước hoa hồng, tinh chất, rồi sữa dưỡng hoặc kem."
"Ban ngày, bước cuối cùng luôn là kem chống nắng."

# Mẹo (50–60 giây)
"Đợi từng lớp thấm rồi mới thoa lớp sau, không cần thoa thật nhiều lọ một lúc."

# Chăm theo từng người (60–70 giây)
"Mỗi làn da cần số bước khác nhau."

# Kêu gọi hành động (70–80 giây)
"Muốn biết da bạn cần mấy bước? Bình luận '順序'."

# Hình ảnh
Xếp sản phẩm thành hàng theo thứ tự, có chữ số trên từng lọ.` },

    { id:'t6', cat:'hoat-chat', status:0, title:'Đắp mặt nạ giấy sai cách', script:
`Khung: Bạn đang làm sai · Độ dài: khoảng 45 giây · Từ khóa bình luận: 面膜
Nỗi đau khách hàng: đắp mặt nạ mỗi ngày, đắp thật lâu mà da vẫn khô.

# Mở đầu (0–4 giây)
"Nhiều người nghĩ mặt nạ đắp càng lâu càng tốt, đắp mỗi ngày mới đủ ẩm."

# Phủ định (4–8 giây)
"Thật ra như vậy chưa chắc đã tốt."

# Nội dung chính (8–36 giây)
"Thứ nhất, đắp quá lâu. Khi mặt nạ khô lại, nó có thể hút ngược nước trên da. Chỉ cần đắp đúng thời gian ghi trên bao bì."
"Thứ hai, đắp xong không khóa ẩm. Mặt nạ chỉ cấp nước, cuối cùng phải dùng sữa dưỡng hoặc kem để khóa lại."
"Thứ ba, da đang đỏ, nhạy cảm mà vẫn đắp mỗi ngày. Lúc này hãy để da nghỉ."

# Kêu gọi hành động (36–45 giây)
"Bình luận '面膜', tôi chỉ bạn một tuần nên đắp mấy lần là vừa."

# Hình ảnh
Cảnh mặt nạ khô cong mép. Đồng hồ đếm giờ.` },

    { id:'t7', cat:'kien-thuc-da', status:0, title:'Lỗ chân lông to: 3 nguyên nhân ít ai biết', script:
`Khung: Kiến thức → giải pháp · Độ dài: khoảng 75 giây · Từ khóa bình luận: 毛孔
Nỗi đau khách hàng: da không quá dầu mà lỗ chân lông vẫn ngày càng to.

# Mở đầu (0–5 giây)
"Rõ ràng da không quá dầu mà lỗ chân lông ngày càng to?"

# Phủ định (5–12 giây)
"Lỗ chân lông to chưa chắc là do dầu."

# Kêu gọi lưu (12–20 giây)
"Nhớ thả tim, lưu video lại trước nhé."

# Nội dung chính (20–55 giây)
"Một, do dầu: tuyến bã nhờn hoạt động mạnh làm giãn lỗ chân lông."
"Hai, do tắc: làm sạch chưa kỹ, tế bào sừng tích tụ."
"Ba, do lão hóa: collagen mất dần, lỗ chân lông mất điểm tựa, chảy xệ thành hình giọt nước."

# Chốt (55–65 giây)
"Nguyên nhân khác nhau thì cách chăm cũng khác nhau."

# Kêu gọi hành động (65–75 giây)
"Bạn thuộc kiểu nào? Bình luận '毛孔', tôi chỉ bạn cách chăm."

# Hình ảnh
Hình minh họa 3 dạng lỗ chân lông: tròn to, bị tắc, hình giọt nước.` },

    { id:'t8', cat:'hoat-chat', status:0, title:'Chọn serum nhớ 3 điểm', script:
`Khung: Chọn X nhớ 3 điểm · Độ dài: khoảng 40 giây · Từ khóa bình luận: 精華
Nỗi đau khách hàng: serum quá nhiều loại, mua đắt mà không hợp.

# Mở đầu (0–4 giây)
"Serum nhiều loại như vậy, rốt cuộc nên chọn thế nào?"

# Vấn đề (4–10 giây)
"Chọn sai serum thì đắt mấy cũng vô ích."

# Nội dung chính (10–34 giây)
"Thứ nhất, xác định vấn đề muốn cải thiện nhất: dưỡng ẩm, xỉn màu hay lỗ chân lông. Mỗi lần tập trung một mục tiêu."
"Thứ hai, xem thành phần chính có đúng với vấn đề đó không."
"Thứ ba, xem kết cấu: da dầu chọn loại mỏng nhẹ, da khô chọn loại giàu dưỡng."

# Kêu gọi hành động (34–40 giây)
"Bạn học được chưa? Bình luận '精華', tôi chọn giúp bạn."

# Ghi chú cho biên tập
Thành phần chính ở ý thứ hai điền theo serum mình đang bán.

# Hình ảnh
Nhỏ serum lên tay, so kết cấu. Chữ to 3 tiêu chí.` },

    { id:'t9', cat:'hoat-chat', status:0, title:'Lần đầu dùng retinol hoặc acid: 3 sai lầm', script:
`Khung: Bạn đang làm sai · Độ dài: khoảng 45 giây · Từ khóa bình luận: A醇
Nỗi đau khách hàng: mới dùng retinol, acid đã bong tróc, đỏ rát.

# Mở đầu (0–4 giây)
"Lần đầu dùng retinol hay acid, nhiều người vừa dùng đã bong tróc, đỏ da."

# Phủ định (4–8 giây)
"Không phải sản phẩm tệ, mà là dùng sai cách."

# Nội dung chính (8–32 giây)
"Thứ nhất, bắt đầu bằng nồng độ cao, dùng mỗi ngày. Hãy bắt đầu từ nồng độ thấp, mỗi tuần 2–3 lần."
"Thứ hai, chồng nhiều loại acid trong cùng một tối. Mỗi lần chỉ dùng một loại."
"Thứ ba, ban ngày không chống nắng. Trong thời gian dùng retinol hoặc acid nhất định phải chống nắng kỹ."

# Lưu ý an toàn (32–40 giây)
"Da đang tổn thương hoặc đang mang thai thì hỏi ý kiến chuyên môn trước khi dùng."

# Kêu gọi hành động (40–45 giây)
"Bình luận 'A醇', tôi gửi bạn lịch dùng cho người mới."

# Hình ảnh
Lịch tuần đánh dấu ngày dùng. Cận lọ kem chống nắng.` },

    { id:'t10', cat:'kien-thuc-da', status:0, title:'5 dấu hiệu da đang nhạy cảm', script:
`Khung: N dấu hiệu · Độ dài: khoảng 68 giây · Từ khóa bình luận: 敏感
Nỗi đau khách hàng: da tự nhiên đỏ, rát, ngứa mà vẫn tiếp tục đổi sản phẩm.

# Mở đầu (0–4 giây)
"Năm dấu hiệu này xuất hiện nghĩa là hàng rào bảo vệ da đang kêu cứu."

# Năm dấu hiệu (4–50 giây)
"Một, trước giờ thoa không sao, giờ thoa lại thấy rát, đỏ."
"Hai, trời nóng lạnh thất thường là mặt đỏ lên."
"Ba, dễ ngứa, bong vảy."
"Bốn, tự nhiên nổi nhiều mụn ẩn li ti."
"Năm, trang điểm bị mốc nền."

# Chốt (50–60 giây)
"Lúc này đừng đổi sản phẩm liên tục, đừng tẩy tế bào chết, hãy đơn giản hóa các bước dưỡng."

# Kêu gọi hành động (60–68 giây)
"Bình luận '敏感', tôi chỉ bạn cách chăm sóc."

# Hình ảnh
Mỗi dấu hiệu một chữ số to. Hạn chế cảnh thoa sản phẩm.` },

    { id:'t11', cat:'kien-thuc-da', status:0, title:'Thức khuya, quầng thâm: chăm trong lẫn ngoài', script:
`Khung: Kiến thức → giải pháp · Độ dài: khoảng 82 giây · Kết bằng: mời theo dõi
Nỗi đau khách hàng: quầng thâm ngày càng rõ, đổi kem mắt liên tục không đỡ.

# Mở đầu (0–5 giây)
"Quầng thâm ngày càng rõ, đừng vội đổi kem mắt."

# Vấn đề (5–15 giây)
"Làn da mỗi ngày đều phản ánh thói quen sinh hoạt của bạn."

# Kêu gọi lưu (15–22 giây)
"Nhớ thả tim, chia sẻ cho người bạn đang khổ vì quầng thâm."

# Nội dung chính (22–55 giây)
"Một, cố gắng ngủ đúng giờ."
"Hai, đừng dụi mắt, tẩy trang nhẹ tay."
"Ba, ăn nhiều rau xanh đậm, trứng và các loại quả mọng."

# Chăm bên ngoài (55–65 giây)
"Thoa kem mắt bằng ngón áp út, vỗ nhẹ, không kéo da."

# Chốt (65–75 giây)
"Chăm cả trong lẫn ngoài thì vùng mắt mới ngày càng tươi tắn."

# Kêu gọi hành động (75–82 giây)
"Muốn bớt đi đường vòng, hãy theo dõi tôi, bạn sẽ ngày càng tốt hơn."

# Hình ảnh
Cận vùng mắt. Minh họa vỗ nhẹ bằng ngón áp út. Cảnh rau, trứng, quả mọng.` },

    { id:'t12', cat:'hoat-chat', status:0, title:'Mùa đông vẫn phải chống nắng', script:
`Khung: Bạn đang làm sai · Độ dài: khoảng 38 giây · Từ khóa bình luận: 防曬
Nỗi đau khách hàng: trời lạnh, âm u nên bỏ kem chống nắng.

# Mở đầu (0–4 giây)
"Mùa đông, trời âm u, nhiều người bỏ luôn kem chống nắng."

# Phủ định (4–8 giây)
"Thật ra tia UV có quanh năm."

# Nội dung chính (8–20 giây)
"Một, trời âm u vẫn có tia UV."
"Hai, ngồi gần cửa sổ, lái xe vẫn bị nắng chiếu."
"Ba, bỏ chống nắng lâu ngày, da xỉn màu và đốm nâu sẽ tích tụ dần."

# Cách dùng đúng (20–30 giây)
"Thoa mỗi sáng trước khi ra ngoài, thoa đủ lượng, ở ngoài lâu thì nhớ thoa lại."

# Kêu gọi hành động (30–38 giây)
"Bình luận '防曬', tôi chỉ bạn cách chọn kem chống nắng mùa đông."

# Hình ảnh
Cảnh trời âm u ngoài cửa sổ. Cận lượng kem chống nắng trên hai ngón tay.` },

    { id:'t13', cat:'kien-thuc-da', status:0, title:'Dưỡng da 2 tuần trước Tết', script:
`Khung: Kiến thức → giải pháp · Độ dài: khoảng 70 giây · Từ khóa bình luận: 過年
Nỗi đau khách hàng: muốn da đẹp, trang điểm ăn phấn dịp Tết.

# Mở đầu (0–5 giây)
"Tết muốn da hồng hào, trang điểm ăn phấn, bắt đầu dưỡng từ bây giờ vẫn kịp."

# Phủ định (5–12 giây)
"Đừng đợi sát Tết mới vội thử sản phẩm mới, sản phẩm mạnh."

# Kêu gọi lưu (12–20 giây)
"Lưu lại rồi làm theo nhé."

# Nội dung chính (20–60 giây)
"Tuần thứ nhất: đơn giản hóa các bước dưỡng, tăng cường dưỡng ẩm."
"Tuần thứ hai: ngủ đúng giờ, uống đủ nước, đắp mặt nạ cấp ẩm đúng thời gian hướng dẫn."
"Một hai ngày trước Tết: không tẩy tế bào chết, không làm liệu trình mạnh."

# Kêu gọi hành động (60–70 giây)
"Bình luận '過年', tôi gửi bạn bảng dưỡng da 2 tuần."

# Hình ảnh
Lịch đếm ngược đến Tết, trang trí màu đỏ nhẹ.` },

    { id:'t14', cat:'kien-thuc-da', status:0, title:'Trang điểm ngày Tết không mốc nền', script:
`Khung: N dấu hiệu · Độ dài: khoảng 62 giây · Từ khóa bình luận: 卡粉
Nỗi đau khách hàng: lớp nền mốc, đọng vân, nhất là khi da khô mùa đông.

# Mở đầu (0–4 giây)
"Trang điểm cứ bị mốc nền, bong nền? Có thể là do 4 nguyên nhân này."

# Nội dung chính (4–45 giây)
"Một, da quá khô: dưỡng ẩm kỹ trước khi trang điểm."
"Hai, đồ dưỡng chưa thấm đã đánh nền: đợi vài phút."
"Ba, thoa nền quá dày: một lớp mỏng, tán đều là đủ."
"Bốn, tế bào sừng tích tụ: làm sạch nhẹ nhàng đều đặn, đừng đợi sát lúc trang điểm mới tẩy tế bào chết."

# Chốt (45–55 giây)
"Đừng vội vứt kem nền, hãy điều chỉnh làn da trước."

# Kêu gọi hành động (55–62 giây)
"Bình luận '卡粉', tôi chỉ bạn cách dưỡng trước khi trang điểm."

# Hình ảnh
So lớp nền mốc và lớp nền mịn. Chữ số to cho từng nguyên nhân.` },

    { id:'t15', cat:'kien-thuc-da', status:0, title:'Phục hồi da sau Tết', script:
`Khung: Kiến thức → giải pháp · Độ dài: khoảng 75 giây · Từ khóa bình luận: 修護
Nỗi đau khách hàng: sau Tết da xỉn, dễ nổi mụn vì thức khuya, ăn nhiều.

# Mở đầu (0–5 giây)
"Ăn Tết xong da vừa xỉn màu vừa dễ nổi mụn?"

# Nguyên nhân (5–15 giây)
"Thức khuya, ăn đồ đậm vị, uống nhiều nước ngọt, lại lười dưỡng da, da đều phản ánh hết."

# Kêu gọi lưu (15–22 giây)
"Thả tim, chia sẻ cho người bạn cũng ăn Tết quá đà."

# Nội dung chính (22–55 giây)
"Một, quay lại giờ giấc sinh hoạt đều đặn."
"Hai, đơn giản hóa dưỡng da: làm sạch, dưỡng ẩm, chống nắng."
"Ba, ăn nhiều rau, trái cây, uống đủ nước."

# Chốt (55–65 giây)
"Mỗi làn da khác nhau, cách phục hồi cũng khác nhau."

# Kêu gọi hành động (65–75 giây)
"Bình luận '修護', tôi xem giúp bạn nên điều chỉnh thế nào."

# Hình ảnh
Cảnh mâm cỗ, bánh kẹo Tết; sau đó cảnh rau, nước lọc, bộ dưỡng tối giản.` },

    { id:'t16', cat:'niem-tin', status:0, title:'Câu chuyện khách hàng: da trước và sau', script:
`Khung: Câu chuyện và niềm tin · Độ dài: khoảng 75 giây · Kết bằng: mời nhắn tin
Nỗi đau khách hàng: cần thấy một người thật giống mình đã thay đổi.

# Mở đầu (0–8 giây)
"Lần đầu chị ấy tìm đến tôi, chị không dám để mặt mộc ra đường."

# Những gì khách đã thử (8–20 giây)
"Chị đã thử rất nhiều sản phẩm được giới thiệu trên mạng, da vẫn lúc tốt lúc xấu."

# Mình đã làm gì (20–40 giây)
"Tôi xem tình trạng da trước, đơn giản hóa các bước dưỡng, rồi phối lại các bước phù hợp với chị."

# Thay đổi (40–55 giây)
"Vài tuần sau, chị nói với tôi bây giờ trang điểm ăn phấn hơn nhiều, bản thân cũng tự tin hơn."
Chỉ kể cảm nhận thật của khách, không hứa hẹn kết quả.

# Bài học chung (55–65 giây)
"Dưỡng da không phải mua càng nhiều càng tốt, mà là dùng đúng cách."

# Kêu gọi hành động (65–75 giây)
"Nếu bạn cũng gặp vấn đề tương tự, nhắn tin cho tôi, tôi xem giúp bạn."

# Lưu ý
Chỉ dùng hình và lời kể khi khách đồng ý bằng văn bản. Không chỉnh sửa ảnh trước và sau.` },

    { id:'t17', cat:'niem-tin', status:0, title:'Dưỡng da 10 phút mỗi sáng, bớt được lớp nền', script:
`Khung: Câu chuyện và niềm tin · Độ dài: khoảng 70 giây · Kết bằng: mời nhắn tin
Nỗi đau khách hàng: nghĩ dưỡng da phải mua nhiều, thoa nhiều, mất nhiều thời gian.

# Mở đầu (0–6 giây)
"Sáng tối chỉ cần khoảng 10 phút cho làn da."

# Xóa hiểu lầm (6–20 giây)
"Nhiều người nghĩ dùng bộ dưỡng này phải mua thật nhiều, thoa thật nhiều. Thật ra không cần."

# Thói quen của người dẫn (20–40 giây)
"Buổi tối tôi dùng nhiều bước hơn. Buổi sáng chỉ vài bước là ra khỏi nhà, từ lúc rửa mặt đến lúc đi mất khoảng 15–20 phút."
Người dẫn kể đúng thói quen thật của mình.

# Tư vấn riêng (40–52 giây)
"Mỗi người được hướng dẫn cách dùng riêng, theo vùng da muốn cải thiện."

# Hình ảnh mong muốn (52–62 giây)
"Nếu sáng nào bạn cũng phải trang điểm thật kỹ mới dám ra đường, thì đừng vất vả như vậy nữa."

# Kêu gọi hành động (62–70 giây)
"Muốn bớt lớp nền mỗi sáng, nhắn tin cho tôi để được tư vấn cách dưỡng phù hợp."

# Lưu ý
Không nói "hoàn toàn không cần trang điểm" hay hứa kết quả.` }
  ],

  checklist: [
    '3 giây đầu nói thẳng nỗi đau, không chào hỏi, không giới thiệu thương hiệu',
    'Đủ các đoạn của kịch bản, đúng thời lượng',
    'Mỗi ý kiến thức có nguồn, không viết theo cảm tính',
    'Không nhắc giá, khuyến mãi, "mua ngay"',
    'Kết bằng một hành động nhỏ: bình luận từ khóa, theo dõi hoặc nhắn tin',
    'Bản tiếng Trung là phồn thể, cách nói Đài Loan',
    'Không dùng từ chữa bệnh (治療、治痘、消炎、根治) hay từ tuyệt đối (永久、100%、馬上見效)'
  ],

  process: [
    'Thứ Hai: chọn 2 kịch bản, đổi trạng thái sang "Đang viết"',
    'Thứ Ba: hoàn thiện kịch bản, dịch phồn thể, trưởng phòng duyệt theo checklist',
    'Thứ Tư: quay cả 2 video trong một buổi',
    'Thứ Năm: dựng, phụ đề phồn thể chữ to',
    'Thứ Sáu: duyệt, đăng; sau 7 ngày ghi lượt lưu và số bình luận từ khóa'
  ]
};
