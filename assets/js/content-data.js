/* ============================================================
   MediaOS — Content kiến thức: dữ liệu mặc định
   3 nhóm chủ đề; mỗi kịch bản có thể gắn 1 video mẫu (video: {url, note}).
   Trong kịch bản: dòng bắt đầu bằng "# " là tiêu đề đoạn; mỗi kịch bản đúng 3 đoạn: Đặt vấn đề, Phân tích, Kêu gọi hành động.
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

  topics: [
    { id:'vt1', cat:'niem-tin', status:0, title:'Phụ nữ sau 40 phải biết yêu bản thân',
      video:{ url:'https://www.instagram.com/p/Df3hvbbPFBj/',
              note:'Cấu trúc "A quan trọng hơn B", kết bằng câu bình luận cố định 我會越來越好 để kéo tương tác.' },
      script:
`Khung: Câu chuyện và niềm tin · Độ dài: khoảng 60 giây · Từ khóa bình luận: 我會越來越好
Nguồn: lời thoại dịch sang tiếng Việt từ video mẫu (tiếng Trung phồn thể). Chỗ có (?) hoặc (nghe không rõ) là chỗ bản chép tự động chưa chắc chắn, cần nghe lại video.

# Đặt vấn đề (0–17 giây)
"Điều đáng sợ nhất ở phụ nữ không phải là càng ngày càng lớn tuổi, mà là sống gần hết nửa đời người rồi vẫn chưa biết yêu thương bản thân cho tốt."
"Bạn có để ý không, có những người phụ nữ đã 50 tuổi mà sức hút lại càng ngày càng lớn."
"Nhưng cũng có những người tuổi còn rất trẻ, ngày nào cũng vì chuyện tình cảm mà khiến bản thân mệt mỏi."

# Phân tích (17–47 giây)
"Thật ra phụ nữ qua tuổi 40 thật sự cần hiểu rất nhiều đạo lý."
"Khí chất quan trọng hơn tuổi tác, vì vẻ đẹp thật sự tuyệt đối không phải nhìn bạn bao nhiêu tuổi, mà là bạn nhìn nhận bản thân mình như thế nào."
"Nụ cười quan trọng hơn nhan sắc. Một người phụ nữ thường xuyên mỉm cười sẽ khiến người khác nhìn vào thấy rất dễ chịu."
"Vui vẻ hạnh phúc quan trọng hơn tình yêu. Dù yêu một người đến đâu, cũng đừng yêu đến cuối cùng ngay cả bản thân mình cũng không vui."
"Yêu thương bản thân thật tốt quan trọng hơn tất cả. Hãy nhớ, phụ nữ chúng ta cả đời này không sống vì ai cả, cũng không cần vì một người không xứng đáng mà làm khổ mình."

# Kêu gọi hành động (47–60 giây)
"Một người phụ nữ thật sự có sức hút không phải là mãi mãi không già, mà là dù ở tuổi nào cũng có khả năng khiến bản thân sống tốt hơn."
"Nếu bạn cũng đồng ý, hãy để lại một câu: 我會越來越好 (Tôi sẽ ngày càng tốt hơn). Vì bạn xứng đáng, và bạn nhất định làm được."` },

    { id:'vt2', cat:'niem-tin', status:0, title:'Dưỡng da 10 phút, bỏ được phấn nền',
      video:{ url:'https://www.instagram.com/p/DftNK5gvpQk/',
              note:'Người dẫn kể thói quen của chính mình, xóa 2 rào cản "phải mua nhiều, phải thoa nhiều". Kết bằng mời nhắn tin.' },
      script:
`Khung: Câu chuyện và niềm tin · Độ dài: khoảng 81 giây · Kết bằng: mời nhắn tin
Nguồn: lời thoại dịch sang tiếng Việt từ video mẫu (tiếng Trung phồn thể). Chỗ có (?) hoặc (nghe không rõ) là chỗ bản chép tự động chưa chắc chắn, cần nghe lại video.

# Đặt vấn đề (0–20 giây)
"Sáng tối chỉ cần mười phút là có thể giúp bạn cải thiện nhẹ nhàng mọi vấn đề về làn da nhé!"
"Thật ra việc dưỡng da của chúng tôi rất đơn giản, vì sản phẩm của chúng tôi chỉ là hai, ba chai, trộn hết với nhau rồi thoa lên mặt một lần."

# Phân tích (20–61 giây)
"Vậy bộ sản phẩm này dùng như thế nào? Đều là tùy theo cách mỗi người muốn dùng, phối hợp với vùng da bạn muốn cải thiện, cô giáo sẽ thiết kế riêng và điều chỉnh phiếu hướng dẫn sử dụng cho bạn."
"Nhiều người có một hiểu lầm về sản phẩm của chúng tôi, nghĩ rằng phải mua nhiều như vậy một lần, hoặc nhất định phải thoa nhiều như vậy, thật ra không nhất thiết đâu nhé!"
"Buổi tối Gia Du dùng lượng nhiều hơn một chút. Còn buổi sáng của mình rất đơn giản, chỉ dùng ba chai là ra khỏi nhà. Từ lúc đánh răng, rửa mặt đến khi thoa xong dưỡng da, thời gian thật sự để ra khỏi nhà mình chỉ mất 15 đến 20 phút."

# Kêu gọi hành động (61–81 giây)
"Nếu bạn là người sáng nào cũng phải trang điểm mới dám ra khỏi nhà, thật sự đừng vất vả như vậy. Dùng bộ sản phẩm này, thật sự có thể giúp bạn ra đường hoàn toàn mặt mộc."
"Nếu bạn muốn thoát khỏi lớp phấn nền, hãy nhắn tin riêng cho Gia Du ngay, mình sẽ giúp bạn cải thiện làn da vàng sạm, xỉn màu."` },

    { id:'vt3', cat:'niem-tin', status:0, title:'3 thói quen khiến bạn không giàu',
      video:{ url:'https://www.instagram.com/p/DdLBiclPHEc/',
              note:'Chủ đề ngoài làm đẹp, cùng khung 3 ý và câu bình luận cố định như video "Phụ nữ sau 40".' },
      script:
`Khung: Câu chuyện và niềm tin (chủ đề ngoài làm đẹp) · Độ dài: khoảng 72 giây · Từ khóa bình luận: 我會越來越好
Nguồn: lời thoại dịch sang tiếng Việt từ video mẫu (tiếng Trung phồn thể). Chỗ có (?) hoặc (nghe không rõ) là chỗ bản chép tự động chưa chắc chắn, cần nghe lại video.

# Đặt vấn đề (0–6 giây)
"Một người có tiền hay không, thật ra nhìn là biết. Nhiều người thật sự không phải không cố gắng, mà là cứ mãi không bỏ được ba thói quen này."

# Phân tích (6–44 giây)
"Thứ nhất, tiêu tiền bừa bãi. Lương một tháng chỉ ba bốn vạn Đài tệ (NT$30.000–40.000), mà cứ trả góp mua những thứ không cần thiết, kiếm bao nhiêu tiêu bấy nhiêu, thậm chí tiêu nhiều hơn cả số bạn kiếm được, thì làm sao có tài sản được?"
"Thứ hai là sĩ diện. Bạn có để ý nhiều người rất nỡ mua đồ hiệu, nhưng nói đến đầu tư cho trí tuệ của mình thì lại rất tiếc. Thật ra điều khiến người khác thật sự tôn trọng bạn không phải là món đồ hiệu bạn mặc trên người, mà là bạn có thể tạo ra giá trị gì cho mọi người."
"Thứ ba là hay than vãn. Bạn hay than vãn nhưng thu nhập cũng không tăng lên, chỉ khiến cơ hội ngày càng xa bạn. Thật ra người thật sự biết kiếm tiền đều dùng thời gian để giải quyết vấn đề, chứ không phải cứ than vãn về vấn đề."

# Kêu gọi hành động (44–72 giây)
"Vậy muốn thay đổi thu nhập, có thật sự phải thay đổi thói quen trước không? Đúng vậy. Khi bạn bắt đầu quản lý tốt chi tiêu, bỏ sĩ diện xuống, rồi ngừng than vãn, tài lộc mới từ từ đến gần bạn."
"Vì người giàu thật sự không chỉ làm việc chăm chỉ, mà còn biết học hỏi liên tục."
"Nếu bạn cũng đồng ý với quan điểm của mình, hãy để lại một câu: 我會越來越好 (Tôi sẽ ngày càng tốt hơn). Cùng chúc phúc cho bản thân, và gửi lời chúc này đến tất cả mọi người xung quanh, để tương lai của chúng ta ngày càng đầy đủ sung túc."` },

    { id:'vt4', cat:'kien-thuc-da', status:0, title:'Quầng thâm mắt: 3 thực phẩm nên ăn',
      video:{ url:'https://www.instagram.com/p/DbccEY_vALk/',
              note:'Cho kiến thức trước, chuyển sang "chăm trong lẫn ngoài" rồi mới nhắc dịch vụ. Tạo uy tín bằng con số khách hàng.' },
      script:
`Khung: Kiến thức → giải pháp · Độ dài: khoảng 80 giây · Kết bằng: mời theo dõi
Nguồn: lời thoại dịch sang tiếng Việt từ video mẫu (tiếng Trung phồn thể). Chỗ có (?) hoặc (nghe không rõ) là chỗ bản chép tự động chưa chắc chắn, cần nghe lại video.

# Đặt vấn đề (0–35 giây)
"Nếu quầng thâm mắt của bạn ngày càng rõ, đừng vội đổi sản phẩm dưỡng da liên tục."
"Bạn sẽ thấy nhiều người ngày nào cũng dưỡng da rất chăm chỉ, tốn rất nhiều tiền mua cả đống đồ trang điểm, dưỡng da, nhưng quầng thâm của bạn có phải vẫn cứ ở đó không?"
"Lúc này bạn sẽ nhận ra, có phải bạn đặt trọng tâm vào việc rốt cuộc mình thoa sản phẩm gì, mà quên mất làn da mỗi ngày đều phản ứng với những gì bạn ăn vào."
"Nhớ chạm nhẹ hai cái lên màn hình, chia sẻ cho những người bạn đang khổ vì quầng thâm. Sợ sau này không tìm lại được thì bạn có thể lưu lại trước. Trong 30 giây tới mình sẽ chia sẻ cho bạn biết."

# Phân tích (35–51 giây)
"Thứ nhất là rau chân vịt, giàu sắt và axit folic, là loại rau xanh đậm mà nhiều người thường ăn."
"Thứ hai là trứng, giàu protein chất lượng cao, là một trong những thực phẩm rất tốt trong chế độ ăn."
"Thứ ba là việt quất, giàu anthocyanin, là một trong những loại trái cây nhiều người yêu thích."

# Kêu gọi hành động (51–80 giây)
"Nhưng bạn nhất định phải nhớ, chăm sóc da thật sự không chỉ dựa vào dưỡng da, đương nhiên cũng không chỉ dựa vào ăn uống."
"Ăn đúng dinh dưỡng rồi, cộng thêm cách dưỡng da sáng tối phù hợp với bạn mà mình phối cho, cùng điều chỉnh song song, làn da mới ngày càng khỏe mạnh và ngày càng có sức sống."
"Hơn bốn năm qua, mình đã giúp hơn 3.600 chị em phụ nữ lấy lại sự tự tin về làn da."
"Nếu bạn cũng muốn bớt đi đường vòng, học cách chăm sóc da thật sự, hãy theo dõi mình, bạn sẽ ngày càng tốt hơn."` },

    { id:'vt5', cat:'kien-thuc-da', status:0, title:'Dưỡng mãi không hiệu quả: 3 nguyên nhân',
      video:{ url:'https://www.instagram.com/p/Dcxo33Jvk63/',
              note:'Khung 7 bước: nỗi đau, đừng trách sản phẩm, xin tim và lưu, 3 ý, chăm theo từng người, con số uy tín, mời theo dõi.' },
      script:
`Khung: Kiến thức → giải pháp · Độ dài: khoảng 94 giây · Kết bằng: mời theo dõi
Nguồn: lời thoại dịch sang tiếng Việt từ video mẫu (tiếng Trung phồn thể). Chỗ có (?) hoặc (nghe không rõ) là chỗ bản chép tự động chưa chắc chắn, cần nghe lại video.

# Đặt vấn đề (0–26 giây)
"Có phải bạn cũng giống mình, dưỡng da dùng rất nhiều sản phẩm mà da vẫn không khá lên? Đừng vội trách sản phẩm không hiệu quả, có thể là ba việc này đang có vấn đề."
"Nhiều chị em mua sản phẩm dưỡng da, sáng tối đều dùng rất chăm chỉ, dùng một thời gian rồi vẫn thấy da vàng sạm, xỉn màu, khô, thậm chí chảy xệ (?)."
"Nhớ chạm nhẹ hai cái lên màn hình, chia sẻ cho những người bạn thấy thoa dưỡng da kiểu gì cũng không hiệu quả. Sợ sau này không tìm lại được thì cũng có thể lưu lại trước."

# Phân tích (26–66 giây)
"Việc thứ nhất, có thể bạn đang dùng sai thứ tự dưỡng da. Có người một lần thoa rất nhiều chai nhưng không theo đúng thứ tự. Thông thường, thứ tự dưỡng da đúng là nước, tinh chất lỏng, dầu, kem, để mỗi bước dưỡng da đều được trọn vẹn."
"Việc thứ hai, không chọn theo tình trạng da của mình. Không phải người khác nói dùng tốt thì bạn nghĩ nhất định hợp với mình. Da khô, da dầu, da nhạy cảm cần cách chăm sóc hoàn toàn khác nhau, chọn sai sản phẩm thì dù bạn thoa nhiều đến đâu cũng không đạt được hiệu quả bạn muốn."
"Việc thứ ba, làm sạch và chống nắng chưa tốt. Nếu mỗi ngày không làm sạch kỹ, hoặc ban ngày bỏ qua chống nắng, chỉ dựa vào buổi tối thoa thật nhiều sản phẩm, tình trạng da rất dễ bị ảnh hưởng."

# Kêu gọi hành động (66–94 giây)
"Nhưng bạn nhất định phải nhớ, dưỡng da thật sự không phải thoa càng nhiều càng tốt, mà là dùng đúng thứ tự, chọn đúng sản phẩm, rồi kết hợp làm sạch và chống nắng đúng cách."
"Chăm sóc da thật sự là tùy theo tình trạng da của mỗi người mà tìm ra cách dưỡng phù hợp với mình, chứ không phải mù quáng mua theo người khác."
"Mình là Gia Du, hơn bốn năm qua mình đã đồng hành cùng hơn 3.800 chị em phụ nữ, giúp họ lấy lại sự tự tin về làn da. Nếu bạn cũng muốn bớt đi đường vòng, học cách chăm sóc da thật sự, hãy theo dõi mình, bạn sẽ ngày càng tốt hơn."` },

    { id:'vt6', cat:'kien-thuc-da', status:0, title:'5 tín hiệu cầu cứu của làn da',
      video:{ url:'https://www.instagram.com/p/DfPBkoWxZ3O/',
              note:'Người xem tự đối chiếu với da mình. Kết bằng mời bình luận từ khóa 皮膚 để nhận cách khắc phục.' },
      script:
`Khung: N dấu hiệu · Độ dài: khoảng 87 giây · Từ khóa bình luận: 皮膚
Nguồn: lời thoại dịch sang tiếng Việt từ video mẫu (tiếng Trung phồn thể). Chỗ có (?) hoặc (nghe không rõ) là chỗ bản chép tự động chưa chắc chắn, cần nghe lại video.

# Đặt vấn đề (0–3 giây)
"Nếu da bạn đã xuất hiện năm tín hiệu cầu cứu này, bạn nhất định phải xem hết bài này."

# Phân tích (3–82 giây)
"Nếu bạn cảm thấy da hơi sần sùi, đừng vội đi tẩy da chết. Có thể da bạn đang khô, hoặc tình trạng da lúc này chưa được tốt lắm. Lúc này nếu bạn lại tẩy da chết thường xuyên, màng bảo vệ da sẽ bị tổn thương, rất dễ gây ra vấn đề nhạy cảm đấy."
"Trước đây thoa sản phẩm dưỡng da đều không sao, đột nhiên bây giờ thoa vào lại châm chích, đỏ rát, hàng rào bảo vệ da của bạn có thể đang ở trạng thái yếu. Châm chích không có nghĩa là sản phẩm đang có hiệu quả đâu nhé. Nếu lúc này bạn vẫn liên tục đổi sản phẩm, hoặc bỏ mặc không chăm, da bạn có thể ngày càng kích ứng, ngày càng nặng hơn."
"Nếu da bạn cứ lặp đi lặp lại tình trạng đỏ, ngứa, bong tróc, có thể bạn đã gần đến mức phải đi khám bác sĩ da liễu, nên tuyệt đối không được bỏ qua. Có những người da xấu không phải do một hai ngày mà ra, chắc chắn là vì bạn cứ bỏ qua nó nên nó mới ngày càng nặng."
"Có người trên mặt đột nhiên nổi những hạt nhỏ, hoặc mụn nhỏ, mụn đầu trắng. Lúc này không hẳn chỉ vì bạn ăn quá nhiều dầu mỡ, mà có thể liên quan đến lỗ chân lông bị tắc, làm sạch chưa đủ, thoa sản phẩm quá dày, lớp sừng quá dày. Nếu bạn cứ bỏ qua, nó còn có thể gây viêm về sau, thành mụn viêm."
"Nếu bình thường bạn dùng một lọ kem nền, lớp nền rất đẹp, nhưng đột nhiên thấy bị mốc nền, có thể tình trạng da của bạn đã không ổn, có thể da đã đang bong, bong vảy mà chính bạn không nhận ra. Lúc này đừng vội vứt kem nền, hãy chỉnh lại làn da trước đã."

# Kêu gọi hành động (82–87 giây)
"Nếu bạn có năm vấn đề trên, hãy bình luận 「皮膚」 (da), mình sẽ gửi cho bạn cách khắc phục."` },

    { id:'vt7', cat:'niem-tin', status:0, title:'Tủ đầy mỹ phẩm, vì sao chỉ giới thiệu hãng mình hiểu',
      video:{ url:'https://www.instagram.com/p/DQ8Vc-4gQlS/',
              note:'Ví dụ "bị cảm mà uống thuốc giảm đau". Biến việc chỉ bán một hãng thành điểm cộng.' },
      script:
`Khung: Câu chuyện và niềm tin · Độ dài: khoảng 78 giây · Kết bằng: mời nhắn tin
Nguồn: lời thoại dịch sang tiếng Việt từ video mẫu (tiếng Trung phồn thể). Chỗ có (?) hoặc (nghe không rõ) là chỗ bản chép tự động chưa chắc chắn, cần nghe lại video.

# Đặt vấn đề (0–26 giây)
"Mình từng thấy rất nhiều người có cả tủ đầy sản phẩm dưỡng da, nhưng da vẫn không ổn định, dễ nổi mụn đầu trắng, vừa thiếu nước vừa nhờn, lỗ chân lông còn to."
"Dù bạn dùng cả những thành phần đang hot trên thị trường lên mặt, tình trạng da vẫn không nhúc nhích. Nguyên nhân thường không phải do bạn không đủ chăm chỉ, mà là những sản phẩm bạn đang dùng cần được điều chỉnh."
"Mỗi người một loại da khác nhau, dù cùng là da hỗn hợp thì công thức dưỡng da dùng cũng sẽ khác. Có người (nghe không rõ), có người sừng tích tụ quá dày, có người bình thường thiếu nước (?). Dùng sai sản phẩm giống như bạn bị cảm mà lại uống thuốc giảm đau, bề ngoài có vẻ đang làm gì đó nhưng không đúng bệnh, nên vấn đề cứ quay lại, cứ phải làm lại từ đầu."

# Phân tích (26–72 giây)
"Mười năm trước mình cũng như vậy, trên mạng quảng cáo gì mình mua theo, từ hàng bình dân đến hàng quầy, (nghe không rõ) hồi đó cái gì cũng thử. Nhưng vì về nhà không biết dưỡng da thế nào, mua sai hết sản phẩm, nên da rất khó ổn định. Cho đến khi bước vào nghề này và bắt đầu học về dưỡng da, da mới ổn định, đến mức không trang điểm cũng ra đường được."
"Nên mình thường nói với khách: thay vì cứ thử đủ loại sản phẩm, chi bằng hiểu trước da mình thật sự cần gì. Đôi khi đổi đúng một bộ dưỡng da còn hiệu quả hơn dùng thêm mười chai (?)."
"Có rất nhiều khách hỏi mình ngoài kia có thương hiệu nào nên dùng không. Thật lòng mà nói, thương hiệu nào mình chưa nghiên cứu thì mình thật sự không thể đảm bảo, vì mình không hiểu công thức của họ, dù mình nói dùng được mà dùng xong có vấn đề thì mình cũng không thể chịu trách nhiệm."
"Đó cũng là lý do mình chỉ giới thiệu thương hiệu mình (nghe không rõ), vì mình tự dùng và hiểu rõ toàn bộ công thức. Mình biết với từng tình trạng da khác nhau thì tư vấn và phối hợp thế nào, có thể dựa vào tình trạng da của từng người để phối ra bộ sản phẩm thật sự đúng bệnh, có bất kỳ vấn đề gì cũng luôn có người để hỏi."
"Đó cũng là lý do nhiều khách theo mình hơn bảy năm, vì họ biết mình không chỉ đơn thuần bán sản phẩm, mà mong làn da của họ thật sự tốt lên."

# Kêu gọi hành động (72–78 giây)
"Nếu bạn thấy dùng cách này mà da không có tiến triển, bạn có thể đến tìm mình, mình sẽ giúp bạn phân tích loại da, rồi tìm ra một phương án thật sự phù hợp để thay đổi làn da của bạn."` },

    { id:'vt8', cat:'hoat-chat', status:0, title:'Kem chống nắng bị vón cục: 5 nguyên nhân',
      video:{ url:'https://www.instagram.com/p/DNIobJtvXIS/',
              note:'Mở bằng con số "20% người gặp", trấn an rằng sản phẩm không hỏng, rồi liệt kê từng nguyên nhân để người xem tự đối chiếu. (Tiêu đề cũ "miếng dán mụn" không khớp nội dung video nên đã đổi.)' },
      script:
`Khung: N dấu hiệu · Độ dài: khoảng 44 giây · Phần cuối video bị cụt, cần nghe lại
Nguồn: lời thoại dịch sang tiếng Việt từ video mẫu (tiếng Trung phồn thể). Chỗ có (?) hoặc (nghe không rõ) là chỗ bản chép tự động chưa chắc chắn, cần nghe lại video.

# Đặt vấn đề (0–7 giây)
"20% số người từng gặp chuyện này: khi thoa kem chống nắng thì da bị vón cục, nổi vụn. Nhiều người nghĩ như vậy là sản phẩm dưỡng da không dùng được nữa. Nào, mình sẽ nói cho các bạn biết năm nguyên nhân gây vón cục, bạn thử xem mình thuộc loại nào."

# Phân tích (7–40 giây)
"Một, sản phẩm dưỡng da không tương thích với thành phần kem chống nắng, ví dụ bên trong có thể chứa chất keo hoặc chất tạo màng (?)."
"Hai, bạn vừa thoa các sản phẩm dạng gel, hoặc vừa đắp mặt nạ xong, khi tiếp xúc với kem chống nắng thì dễ bị vón."
"Ba, lớp dưỡng bên dưới chưa thấm hết mà đã thoa kem chống nắng. Có người thoa sản phẩm lên mà không massage cho thấm, để da còn ướt nhẹp, rồi để khô tự nhiên, hoặc dùng quạt, máy sấy thổi khô, những cách này không giúp sản phẩm tự thấm vào da. Sản phẩm chưa thấm vào da mà gặp kem chống nắng thì sẽ bị vón."
"Bốn, thoa quá mạnh tay, hoặc cứ chà đi chà lại, ma sát khiến sản phẩm dễ vón cục. (nghe không rõ) đừng chà qua lại, hãy massage thuận theo đường vân da."
"Năm, thoa quá nhiều lớp. Quá nhiều tinh chất, sữa dưỡng, kem dưỡng khiến một số thành phần tích tụ lại nên bị vón."

# Kêu gọi hành động (40–44 giây)
"Cuối cùng, da có lớp sừng già cỗi, không tẩy da chết định kỳ (?), không thể thấm tốt (?). (Cuối video nghe không rõ, cần bổ sung)"` },

    { id:'vt9', cat:'hoat-chat', status:0, title:'Lỗ chân lông to và cách chọn collagen',
      video:{ url:'https://www.instagram.com/p/DMdINIavxg_/',
              note:'3 tiêu chí chọn mua chính là điểm bán của sản phẩm, trình bày như kiến thức trung lập. Kết bằng "Bạn học được chưa?".' },
      script:
`Khung: Kiến thức → giải pháp · Độ dài: khoảng 34 giây · Kết bằng: "Bạn học được chưa?"
Nguồn: lời thoại dịch sang tiếng Việt từ video mẫu (tiếng Trung phồn thể). Chỗ có (?) hoặc (nghe không rõ) là chỗ bản chép tự động chưa chắc chắn, cần nghe lại video.

# Đặt vấn đề (0–14 giây)
"Rõ ràng có dưỡng da, da cũng không dễ ra dầu, nhưng càng lớn tuổi, lỗ chân lông càng ngày càng to. Thật ra kích thước lỗ chân lông có liên quan rất mật thiết đến việc mất collagen. Vì vùng da quanh lỗ chân lông có độ đàn hồi, là nhờ collagen nâng đỡ. Nên theo tuổi tác, cấu trúc vốn nâng đỡ lỗ chân lông không còn căng nữa, cuối cùng khiến lỗ chân lông to hơn, thậm chí bắt đầu chảy xệ."

# Phân tích (14–32 giây)
"Vậy có phải cần bổ sung collagen không? Thật ra từ năm 20 tuổi, lượng collagen mỗi năm đều giảm dần. Muốn chọn collagen, hãy nhớ mấy điểm này: mỗi ngày nạp ít nhất 5 gram; chọn loại có kèm thành phần vitamin C; chọn loại chứa nhiều dạng collagen, vì mỗi dạng tác động ở một chỗ khác nhau. Da có rất nhiều cấu trúc, nhiều lớp, collagen nhiều dạng sẽ giúp bạn (nghe không rõ) từng tấc da đều được chăm sóc."

# Kêu gọi hành động (32–34 giây)
"Bạn học được chưa?"` },

    { id:'vs1', cat:'kien-thuc-da', status:0, title:'Vì sao nám càng trị càng nặng hơn',
      video:{ url:'https://www.tiktok.com/@chungngocnhiceo/video/7644196801079414037',
              note:'Video mẫu từ Kho video mẫu (TikTok @chungngocnhiceo), chủ đề trị nám.' },
      script:
`Khung: (điền sau khi có lời thoại) · Độ dài: khoảng … giây
Nguồn: video mẫu TikTok @chungngocnhiceo. Chưa chép lời thoại, dán lời thoại của video vào 3 phần dưới đây.

# Đặt vấn đề (0–… giây)
""

# Phân tích (…–… giây)
""

# Kêu gọi hành động (…–… giây)
""` },
    { id:'vs2', cat:'kien-thuc-da', status:0, title:'Điều trị bao lâu sẽ hết nám',
      video:{ url:'https://www.tiktok.com/@chungngocnhiceo/video/7284935378274979073',
              note:'Video mẫu từ Kho video mẫu (TikTok @chungngocnhiceo), chủ đề trị nám.' },
      script:
`Khung: (điền sau khi có lời thoại) · Độ dài: khoảng … giây
Nguồn: video mẫu TikTok @chungngocnhiceo. Chưa chép lời thoại, dán lời thoại của video vào 3 phần dưới đây.

# Đặt vấn đề (0–… giây)
""

# Phân tích (…–… giây)
""

# Kêu gọi hành động (…–… giây)
""` },
    { id:'vs3', cat:'hoat-chat', status:0, title:'Kem mờ nám an toàn cho da',
      video:{ url:'https://www.tiktok.com/@chungngocnhiceo/video/7382446972092878087',
              note:'Video mẫu từ Kho video mẫu (TikTok @chungngocnhiceo), chủ đề trị nám.' },
      script:
`Khung: (điền sau khi có lời thoại) · Độ dài: khoảng … giây
Nguồn: video mẫu TikTok @chungngocnhiceo. Chưa chép lời thoại, dán lời thoại của video vào 3 phần dưới đây.

# Đặt vấn đề (0–… giây)
""

# Phân tích (…–… giây)
""

# Kêu gọi hành động (…–… giây)
""` },
    { id:'vs4', cat:'niem-tin', status:0, title:'Sản phẩm mắc quá sao mua được',
      video:{ url:'https://www.tiktok.com/@chungngocnhiceo/video/7283749506678541570',
              note:'Video mẫu từ Kho video mẫu (TikTok @chungngocnhiceo), chủ đề trị nám.' },
      script:
`Khung: (điền sau khi có lời thoại) · Độ dài: khoảng … giây
Nguồn: video mẫu TikTok @chungngocnhiceo. Chưa chép lời thoại, dán lời thoại của video vào 3 phần dưới đây.

# Đặt vấn đề (0–… giây)
""

# Phân tích (…–… giây)
""

# Kêu gọi hành động (…–… giây)
""` },
    { id:'vs5', cat:'kien-thuc-da', status:0, title:'Sai lầm khiến trị nám mãi không hết',
      video:{ url:'https://www.tiktok.com/@chungngocnhiceo/video/7310079977385430274',
              note:'Video mẫu từ Kho video mẫu (TikTok @chungngocnhiceo), chủ đề trị nám.' },
      script:
`Khung: (điền sau khi có lời thoại) · Độ dài: khoảng … giây
Nguồn: video mẫu TikTok @chungngocnhiceo. Chưa chép lời thoại, dán lời thoại của video vào 3 phần dưới đây.

# Đặt vấn đề (0–… giây)
""

# Phân tích (…–… giây)
""

# Kêu gọi hành động (…–… giây)
""` },
    { id:'vs6', cat:'hoat-chat', status:0, title:'Sai lầm cần tránh khi mua mỹ phẩm',
      video:{ url:'https://www.tiktok.com/@chungngocnhiceo/video/7277943310705003778',
              note:'Video mẫu từ Kho video mẫu (TikTok @chungngocnhiceo), chủ đề trị nám.' },
      script:
`Khung: (điền sau khi có lời thoại) · Độ dài: khoảng … giây
Nguồn: video mẫu TikTok @chungngocnhiceo. Chưa chép lời thoại, dán lời thoại của video vào 3 phần dưới đây.

# Đặt vấn đề (0–… giây)
""

# Phân tích (…–… giây)
""

# Kêu gọi hành động (…–… giây)
""` },
    { id:'vs7', cat:'kien-thuc-da', status:0, title:'Tìm hiểu các cấp độ trong điều trị nám',
      video:{ url:'https://www.tiktok.com/@chungngocnhiceo/video/7616744511254826260',
              note:'Video mẫu từ Kho video mẫu (TikTok @chungngocnhiceo), chủ đề trị nám.' },
      script:
`Khung: (điền sau khi có lời thoại) · Độ dài: khoảng … giây
Nguồn: video mẫu TikTok @chungngocnhiceo. Chưa chép lời thoại, dán lời thoại của video vào 3 phần dưới đây.

# Đặt vấn đề (0–… giây)
""

# Phân tích (…–… giây)
""

# Kêu gọi hành động (…–… giây)
""` },
    { id:'vs8', cat:'niem-tin', status:0, title:'Hãy kiên nhẫn để tái sinh làn da nám',
      video:{ url:'https://www.tiktok.com/@chungngocnhiceo/video/7481483820873649415',
              note:'Video mẫu từ Kho video mẫu (TikTok @chungngocnhiceo), chủ đề trị nám.' },
      script:
`Khung: (điền sau khi có lời thoại) · Độ dài: khoảng … giây
Nguồn: video mẫu TikTok @chungngocnhiceo. Chưa chép lời thoại, dán lời thoại của video vào 3 phần dưới đây.

# Đặt vấn đề (0–… giây)
""

# Phân tích (…–… giây)
""

# Kêu gọi hành động (…–… giây)
""` },
    { id:'vs9', cat:'niem-tin', status:0, title:'Bạn sẽ không phải trị nám nữa nếu kiên nhẫn',
      video:{ url:'https://www.tiktok.com/@chungngocnhiceo/video/7346805739354197250',
              note:'Video mẫu từ Kho video mẫu (TikTok @chungngocnhiceo), chủ đề trị nám.' },
      script:
`Khung: (điền sau khi có lời thoại) · Độ dài: khoảng … giây
Nguồn: video mẫu TikTok @chungngocnhiceo. Chưa chép lời thoại, dán lời thoại của video vào 3 phần dưới đây.

# Đặt vấn đề (0–… giây)
""

# Phân tích (…–… giây)
""

# Kêu gọi hành động (…–… giây)
""` },
    { id:'vs10', cat:'hoat-chat', status:0, title:'Nuôi dưỡng làn da đúng cách',
      video:{ url:'https://www.tiktok.com/@chungngocnhiceo/video/7634025550440320276',
              note:'Video mẫu từ Kho video mẫu (TikTok @chungngocnhiceo), chủ đề trị nám.' },
      script:
`Khung: (điền sau khi có lời thoại) · Độ dài: khoảng … giây
Nguồn: video mẫu TikTok @chungngocnhiceo. Chưa chép lời thoại, dán lời thoại của video vào 3 phần dưới đây.

# Đặt vấn đề (0–… giây)
""

# Phân tích (…–… giây)
""

# Kêu gọi hành động (…–… giây)
""` },
    { id:'vs11', cat:'kien-thuc-da', status:0, title:'Càng nôn nóng nám càng trơ lì',
      video:{ url:'https://www.tiktok.com/@chungngocnhiceo/video/7618444121803328788',
              note:'Video mẫu từ Kho video mẫu (TikTok @chungngocnhiceo), chủ đề trị nám.' },
      script:
`Khung: (điền sau khi có lời thoại) · Độ dài: khoảng … giây
Nguồn: video mẫu TikTok @chungngocnhiceo. Chưa chép lời thoại, dán lời thoại của video vào 3 phần dưới đây.

# Đặt vấn đề (0–… giây)
""

# Phân tích (…–… giây)
""

# Kêu gọi hành động (…–… giây)
""` },
    { id:'vs12', cat:'kien-thuc-da', status:0, title:'Đừng đợi đến khi có nếp nhăn rồi mới bắt đầu',
      video:{ url:'https://www.tiktok.com/@chungngocnhiceo/video/7603214488753458452',
              note:'Video mẫu từ Kho video mẫu (TikTok @chungngocnhiceo), chủ đề trị nám.' },
      script:
`Khung: (điền sau khi có lời thoại) · Độ dài: khoảng … giây
Nguồn: video mẫu TikTok @chungngocnhiceo. Chưa chép lời thoại, dán lời thoại của video vào 3 phần dưới đây.

# Đặt vấn đề (0–… giây)
""

# Phân tích (…–… giây)
""

# Kêu gọi hành động (…–… giây)
""` },

    { id:'t1', cat:'kien-thuc-da', status:0, title:'Càng rửa mặt da càng khô', script:
`Khung: Bạn đang làm sai · Độ dài: khoảng 45 giây · Từ khóa bình luận: 洗臉
Nỗi đau khách hàng: rửa mặt kỹ mỗi ngày mà da vẫn khô, căng rít.
Hình ảnh: Cận mặt người dẫn. Chữ to ①②③ trên màn hình. Cảnh vòi nước bốc hơi, minh họa ấn nhẹ khăn.

# Đặt vấn đề (0–9 giây)
"Bạn có phải ngày nào cũng rửa mặt rất kỹ, mà da càng rửa càng khô, càng căng rít?"
"Đừng vội đổi sữa rửa mặt, có thể bạn đang rửa sai cách."
"Nhớ thả tim, chia sẻ cho người bạn hay bị khô da, sợ không tìm lại được thì lưu video trước nhé."

# Phân tích (9–32 giây)
"Thứ nhất, nước quá nóng. Nước nóng cuốn luôn lớp dầu tự nhiên mà da cần, chỉ cần nước ấm gần nhiệt độ cơ thể là đủ."
"Thứ hai, rửa quá lâu, quá nhiều lần. Một ngày rửa hai lần là đủ, đừng để sữa rửa mặt trên da quá lâu."
"Thứ ba, chà khăn thật mạnh. Khi lau khô, chỉ ấn nhẹ khăn lên mặt, đừng chà qua lại."

# Kêu gọi hành động (32–45 giây)
"Rửa mặt là bước đầu tiên của dưỡng da. Làm đúng bước đầu thì các bước sau mới không uổng công."
"Muốn biết da bạn nên rửa thế nào? Bình luận '洗臉', tôi gửi bạn các bước rửa mặt đúng."` },

    { id:'t2', cat:'hoat-chat', status:0, title:'Chọn kem dưỡng ẩm mùa đông nhớ 3 điểm', script:
`Khung: Chọn X nhớ 3 điểm · Độ dài: khoảng 46 giây · Từ khóa bình luận: 保濕
Nỗi đau khách hàng: mùa đông da khô bong tróc, thoa kem dày lại bí và nổi mụn ẩn.
Hình ảnh: Cận vùng da khô. So 2 kết cấu trên mu bàn tay. Cận bảng thành phần sản phẩm.
Lưu ý cho biên tập: Sửa 3 tiêu chí cho trùng đúng điểm mạnh của sản phẩm dưỡng ẩm mình đang bán. Không nhắc giá.

# Đặt vấn đề (0–10 giây)
"Mùa đông đến là da khô bong tróc, trang điểm thì mốc nền?"
"Nhiều người cứ thoa thật nhiều kem, kết quả da càng bí, còn nổi mụn ẩn."
"Trước khi chọn sản phẩm dưỡng ẩm, nhớ 3 điểm này."

# Phân tích (10–34 giây)
"Thứ nhất, xem thành phần. Chọn loại có thành phần giữ ẩm như ceramide, hyaluronic acid để giữ nước cho da."
"Thứ hai, xem kết cấu. Da dầu chọn dạng gel hoặc sữa dưỡng mỏng nhẹ, da khô mới hợp kem đặc."
"Thứ ba, xem mức kích ứng. Giao mùa da nhạy cảm hơn, nên tránh loại nhiều cồn và hương liệu."

# Kêu gọi hành động (34–46 giây)
"Dưỡng ẩm không phải càng thoa dày càng tốt, mà phải chọn đúng, thoa đúng."
"Chưa biết mình hợp loại nào? Bình luận '保濕', tôi xem giúp bạn."` },

    { id:'t3', cat:'kien-thuc-da', status:0, title:'5 dấu hiệu da đang thiếu nước', script:
`Khung: N dấu hiệu · Độ dài: khoảng 60 giây · Từ khóa bình luận: 缺水
Nỗi đau khách hàng: da đổ dầu mà vẫn căng, mốc nền, không biết là do thiếu nước.
Hình ảnh: Mỗi dấu hiệu hiện một chữ số to. Người dẫn đếm ngón tay.

# Đặt vấn đề (0–8 giây)
"Nếu da bạn có 5 dấu hiệu này, tức là da đang thiếu nước, nhất định phải xem hết."
"Nhiều người nghĩ chỉ da khô mới thiếu nước, thật ra da dầu cũng bị."

# Phân tích (8–45 giây)
"Một, trang điểm dễ mốc nền."
"Hai, rửa mặt xong không thoa gì là thấy căng rít ngay."
"Ba, nếp nhăn nhỏ rõ hơn, nhất là quanh mắt và khóe miệng."
"Bốn, đổ dầu nhiều hơn nhưng sờ vào vẫn thấy sần."
"Năm, thoa đồ dưỡng thấy châm chích."

# Kêu gọi hành động (45–60 giây)
"Thiếu nước không phải cứ thoa thật nhiều, mà phải cấp nước vào rồi khóa nước lại."
"Bạn có mấy dấu hiệu? Bình luận '缺水', tôi chỉ bạn cách cấp nước."` },

    { id:'t4', cat:'niem-tin', status:0, title:'Vì sao tôi chọn mỹ phẩm Hàn cho da phụ nữ Đài Loan', script:
`Khung: Câu chuyện và niềm tin · Độ dài: khoảng 70 giây · Kết bằng: mời nhắn tin
Nỗi đau khách hàng: nghi ngờ "lại một bên bán hàng", chưa tin thương hiệu.
Hình ảnh: Người dẫn nói thẳng vào camera. Xen cảnh sản phẩm trên bàn. Không chèn giá.

# Đặt vấn đề (0–15 giây)
"Tôi gặp rất nhiều chị em Đài Loan mua cả tủ mỹ phẩm mà da vẫn không ổn định."
"Đài Loan hè thì nóng ẩm, đông lại khô, da rất dễ bị ngoài dầu trong khô."

# Phân tích (15–45 giây)
"Trước đây tôi cũng vậy, trên mạng giới thiệu gì là mua theo…"
Người dẫn kể chuyện thật của mình: đã thử gì, da từng gặp vấn đề gì.
"Tôi chọn thương hiệu này vì…"
Biên tập điền lý do thật của sản phẩm, không nói quá, không so sánh hạ thấp hãng khác.

# Kêu gọi hành động (45–70 giây)
"Tôi chỉ giới thiệu những sản phẩm chính mình đã dùng và hiểu rõ công thức."
"Nếu dưỡng mãi mà da không khá lên, nhắn tin cho tôi, tôi xem da giúp bạn."` },

    { id:'t5', cat:'hoat-chat', status:0, title:'Thoa đúng thứ tự mới hiệu quả', script:
`Khung: Kiến thức → giải pháp · Độ dài: khoảng 80 giây · Từ khóa bình luận: 順序
Nỗi đau khách hàng: thoa nhiều lọ mà da không thay đổi.
Hình ảnh: Xếp sản phẩm thành hàng theo thứ tự, có chữ số trên từng lọ.

# Đặt vấn đề (0–20 giây)
"Bạn có phải thoa rất nhiều lọ mà da vẫn chẳng thay đổi?"
"Đừng vội trách sản phẩm, có thể bạn đang thoa sai thứ tự."
"Nhớ thả tim, sợ không tìm lại được thì lưu video trước nhé."

# Phân tích (20–70 giây)
"Nguyên tắc là từ lỏng đến đặc, từ mỏng đến dày: nước hoa hồng, tinh chất, rồi sữa dưỡng hoặc kem."
"Ban ngày, bước cuối cùng luôn là kem chống nắng."
"Đợi từng lớp thấm rồi mới thoa lớp sau, không cần thoa thật nhiều lọ một lúc."
"Mỗi làn da cần số bước khác nhau."

# Kêu gọi hành động (70–80 giây)
"Muốn biết da bạn cần mấy bước? Bình luận '順序'."` },

    { id:'t6', cat:'hoat-chat', status:0, title:'Đắp mặt nạ giấy sai cách', script:
`Khung: Bạn đang làm sai · Độ dài: khoảng 45 giây · Từ khóa bình luận: 面膜
Nỗi đau khách hàng: đắp mặt nạ mỗi ngày, đắp thật lâu mà da vẫn khô.
Hình ảnh: Cảnh mặt nạ khô cong mép. Đồng hồ đếm giờ.

# Đặt vấn đề (0–8 giây)
"Nhiều người nghĩ mặt nạ đắp càng lâu càng tốt, đắp mỗi ngày mới đủ ẩm."
"Thật ra như vậy chưa chắc đã tốt."

# Phân tích (8–36 giây)
"Thứ nhất, đắp quá lâu. Khi mặt nạ khô lại, nó có thể hút ngược nước trên da. Chỉ cần đắp đúng thời gian ghi trên bao bì."
"Thứ hai, đắp xong không khóa ẩm. Mặt nạ chỉ cấp nước, cuối cùng phải dùng sữa dưỡng hoặc kem để khóa lại."
"Thứ ba, da đang đỏ, nhạy cảm mà vẫn đắp mỗi ngày. Lúc này hãy để da nghỉ."

# Kêu gọi hành động (36–45 giây)
"Bình luận '面膜', tôi chỉ bạn một tuần nên đắp mấy lần là vừa."` },

    { id:'t7', cat:'kien-thuc-da', status:0, title:'Lỗ chân lông to: 3 nguyên nhân ít ai biết', script:
`Khung: Kiến thức → giải pháp · Độ dài: khoảng 75 giây · Từ khóa bình luận: 毛孔
Nỗi đau khách hàng: da không quá dầu mà lỗ chân lông vẫn ngày càng to.
Hình ảnh: Hình minh họa 3 dạng lỗ chân lông: tròn to, bị tắc, hình giọt nước.

# Đặt vấn đề (0–20 giây)
"Rõ ràng da không quá dầu mà lỗ chân lông ngày càng to?"
"Lỗ chân lông to chưa chắc là do dầu."
"Nhớ thả tim, lưu video lại trước nhé."

# Phân tích (20–55 giây)
"Một, do dầu: tuyến bã nhờn hoạt động mạnh làm giãn lỗ chân lông."
"Hai, do tắc: làm sạch chưa kỹ, tế bào sừng tích tụ."
"Ba, do lão hóa: collagen mất dần, lỗ chân lông mất điểm tựa, chảy xệ thành hình giọt nước."

# Kêu gọi hành động (55–75 giây)
"Nguyên nhân khác nhau thì cách chăm cũng khác nhau."
"Bạn thuộc kiểu nào? Bình luận '毛孔', tôi chỉ bạn cách chăm."` },

    { id:'t8', cat:'hoat-chat', status:0, title:'Chọn serum nhớ 3 điểm', script:
`Khung: Chọn X nhớ 3 điểm · Độ dài: khoảng 40 giây · Từ khóa bình luận: 精華
Nỗi đau khách hàng: serum quá nhiều loại, mua đắt mà không hợp.
Hình ảnh: Nhỏ serum lên tay, so kết cấu. Chữ to 3 tiêu chí.
Lưu ý cho biên tập: Thành phần chính ở ý thứ hai điền theo serum mình đang bán.

# Đặt vấn đề (0–10 giây)
"Serum nhiều loại như vậy, rốt cuộc nên chọn thế nào?"
"Chọn sai serum thì đắt mấy cũng vô ích."

# Phân tích (10–34 giây)
"Thứ nhất, xác định vấn đề muốn cải thiện nhất: dưỡng ẩm, xỉn màu hay lỗ chân lông. Mỗi lần tập trung một mục tiêu."
"Thứ hai, xem thành phần chính có đúng với vấn đề đó không."
"Thứ ba, xem kết cấu: da dầu chọn loại mỏng nhẹ, da khô chọn loại giàu dưỡng."

# Kêu gọi hành động (34–40 giây)
"Bạn học được chưa? Bình luận '精華', tôi chọn giúp bạn."` },

    { id:'t9', cat:'hoat-chat', status:0, title:'Lần đầu dùng retinol hoặc acid: 3 sai lầm', script:
`Khung: Bạn đang làm sai · Độ dài: khoảng 45 giây · Từ khóa bình luận: A醇
Nỗi đau khách hàng: mới dùng retinol, acid đã bong tróc, đỏ rát.
Hình ảnh: Lịch tuần đánh dấu ngày dùng. Cận lọ kem chống nắng.

# Đặt vấn đề (0–8 giây)
"Lần đầu dùng retinol hay acid, nhiều người vừa dùng đã bong tróc, đỏ da."
"Không phải sản phẩm tệ, mà là dùng sai cách."

# Phân tích (8–40 giây)
"Thứ nhất, bắt đầu bằng nồng độ cao, dùng mỗi ngày. Hãy bắt đầu từ nồng độ thấp, mỗi tuần 2–3 lần."
"Thứ hai, chồng nhiều loại acid trong cùng một tối. Mỗi lần chỉ dùng một loại."
"Thứ ba, ban ngày không chống nắng. Trong thời gian dùng retinol hoặc acid nhất định phải chống nắng kỹ."
"Da đang tổn thương hoặc đang mang thai thì hỏi ý kiến chuyên môn trước khi dùng."

# Kêu gọi hành động (40–45 giây)
"Bình luận 'A醇', tôi gửi bạn lịch dùng cho người mới."` },

    { id:'t10', cat:'kien-thuc-da', status:0, title:'5 dấu hiệu da đang nhạy cảm', script:
`Khung: N dấu hiệu · Độ dài: khoảng 68 giây · Từ khóa bình luận: 敏感
Nỗi đau khách hàng: da tự nhiên đỏ, rát, ngứa mà vẫn tiếp tục đổi sản phẩm.
Hình ảnh: Mỗi dấu hiệu một chữ số to. Hạn chế cảnh thoa sản phẩm.

# Đặt vấn đề (0–4 giây)
"Năm dấu hiệu này xuất hiện nghĩa là hàng rào bảo vệ da đang kêu cứu."

# Phân tích (4–50 giây)
"Một, trước giờ thoa không sao, giờ thoa lại thấy rát, đỏ."
"Hai, trời nóng lạnh thất thường là mặt đỏ lên."
"Ba, dễ ngứa, bong vảy."
"Bốn, tự nhiên nổi nhiều mụn ẩn li ti."
"Năm, trang điểm bị mốc nền."

# Kêu gọi hành động (50–68 giây)
"Lúc này đừng đổi sản phẩm liên tục, đừng tẩy tế bào chết, hãy đơn giản hóa các bước dưỡng."
"Bình luận '敏感', tôi chỉ bạn cách chăm sóc."` },

    { id:'t11', cat:'kien-thuc-da', status:0, title:'Thức khuya, quầng thâm: chăm trong lẫn ngoài', script:
`Khung: Kiến thức → giải pháp · Độ dài: khoảng 82 giây · Kết bằng: mời theo dõi
Nỗi đau khách hàng: quầng thâm ngày càng rõ, đổi kem mắt liên tục không đỡ.
Hình ảnh: Cận vùng mắt. Minh họa vỗ nhẹ bằng ngón áp út. Cảnh rau, trứng, quả mọng.

# Đặt vấn đề (0–22 giây)
"Quầng thâm ngày càng rõ, đừng vội đổi kem mắt."
"Làn da mỗi ngày đều phản ánh thói quen sinh hoạt của bạn."
"Nhớ thả tim, chia sẻ cho người bạn đang khổ vì quầng thâm."

# Phân tích (22–65 giây)
"Một, cố gắng ngủ đúng giờ."
"Hai, đừng dụi mắt, tẩy trang nhẹ tay."
"Ba, ăn nhiều rau xanh đậm, trứng và các loại quả mọng."
"Bên ngoài, thoa kem mắt bằng ngón áp út, vỗ nhẹ, không kéo da."

# Kêu gọi hành động (65–82 giây)
"Chăm cả trong lẫn ngoài thì vùng mắt mới ngày càng tươi tắn."
"Muốn bớt đi đường vòng, hãy theo dõi tôi, bạn sẽ ngày càng tốt hơn."` },

    { id:'t12', cat:'hoat-chat', status:0, title:'Mùa đông vẫn phải chống nắng', script:
`Khung: Bạn đang làm sai · Độ dài: khoảng 38 giây · Từ khóa bình luận: 防曬
Nỗi đau khách hàng: trời lạnh, âm u nên bỏ kem chống nắng.
Hình ảnh: Cảnh trời âm u ngoài cửa sổ. Cận lượng kem chống nắng trên hai ngón tay.

# Đặt vấn đề (0–8 giây)
"Mùa đông, trời âm u, nhiều người bỏ luôn kem chống nắng."
"Thật ra tia UV có quanh năm."

# Phân tích (8–30 giây)
"Một, trời âm u vẫn có tia UV."
"Hai, ngồi gần cửa sổ, lái xe vẫn bị nắng chiếu."
"Ba, bỏ chống nắng lâu ngày, da xỉn màu và đốm nâu sẽ tích tụ dần."
"Cách dùng đúng: thoa mỗi sáng trước khi ra ngoài, thoa đủ lượng, ở ngoài lâu thì nhớ thoa lại."

# Kêu gọi hành động (30–38 giây)
"Bình luận '防曬', tôi chỉ bạn cách chọn kem chống nắng mùa đông."` },

    { id:'t13', cat:'kien-thuc-da', status:0, title:'Dưỡng da 2 tuần trước Tết', script:
`Khung: Kiến thức → giải pháp · Độ dài: khoảng 70 giây · Từ khóa bình luận: 過年
Nỗi đau khách hàng: muốn da đẹp, trang điểm ăn phấn dịp Tết.
Hình ảnh: Lịch đếm ngược đến Tết, trang trí màu đỏ nhẹ.

# Đặt vấn đề (0–20 giây)
"Tết muốn da hồng hào, trang điểm ăn phấn, bắt đầu dưỡng từ bây giờ vẫn kịp."
"Đừng đợi sát Tết mới vội thử sản phẩm mới, sản phẩm mạnh."
"Lưu lại rồi làm theo nhé."

# Phân tích (20–60 giây)
"Tuần thứ nhất: đơn giản hóa các bước dưỡng, tăng cường dưỡng ẩm."
"Tuần thứ hai: ngủ đúng giờ, uống đủ nước, đắp mặt nạ cấp ẩm đúng thời gian hướng dẫn."
"Một hai ngày trước Tết: không tẩy tế bào chết, không làm liệu trình mạnh."

# Kêu gọi hành động (60–70 giây)
"Bình luận '過年', tôi gửi bạn bảng dưỡng da 2 tuần."` },

    { id:'t14', cat:'kien-thuc-da', status:0, title:'Trang điểm ngày Tết không mốc nền', script:
`Khung: N dấu hiệu · Độ dài: khoảng 62 giây · Từ khóa bình luận: 卡粉
Nỗi đau khách hàng: lớp nền mốc, đọng vân, nhất là khi da khô mùa đông.
Hình ảnh: So lớp nền mốc và lớp nền mịn. Chữ số to cho từng nguyên nhân.

# Đặt vấn đề (0–4 giây)
"Trang điểm cứ bị mốc nền, bong nền? Có thể là do 4 nguyên nhân này."

# Phân tích (4–45 giây)
"Một, da quá khô: dưỡng ẩm kỹ trước khi trang điểm."
"Hai, đồ dưỡng chưa thấm đã đánh nền: đợi vài phút."
"Ba, thoa nền quá dày: một lớp mỏng, tán đều là đủ."
"Bốn, tế bào sừng tích tụ: làm sạch nhẹ nhàng đều đặn, đừng đợi sát lúc trang điểm mới tẩy tế bào chết."

# Kêu gọi hành động (45–62 giây)
"Đừng vội vứt kem nền, hãy điều chỉnh làn da trước."
"Bình luận '卡粉', tôi chỉ bạn cách dưỡng trước khi trang điểm."` },

    { id:'t15', cat:'kien-thuc-da', status:0, title:'Phục hồi da sau Tết', script:
`Khung: Kiến thức → giải pháp · Độ dài: khoảng 75 giây · Từ khóa bình luận: 修護
Nỗi đau khách hàng: sau Tết da xỉn, dễ nổi mụn vì thức khuya, ăn nhiều.
Hình ảnh: Cảnh mâm cỗ, bánh kẹo Tết; sau đó cảnh rau, nước lọc, bộ dưỡng tối giản.

# Đặt vấn đề (0–22 giây)
"Ăn Tết xong da vừa xỉn màu vừa dễ nổi mụn?"
"Thức khuya, ăn đồ đậm vị, uống nhiều nước ngọt, lại lười dưỡng da, da đều phản ánh hết."
"Thả tim, chia sẻ cho người bạn cũng ăn Tết quá đà."

# Phân tích (22–55 giây)
"Một, quay lại giờ giấc sinh hoạt đều đặn."
"Hai, đơn giản hóa dưỡng da: làm sạch, dưỡng ẩm, chống nắng."
"Ba, ăn nhiều rau, trái cây, uống đủ nước."

# Kêu gọi hành động (55–75 giây)
"Mỗi làn da khác nhau, cách phục hồi cũng khác nhau."
"Bình luận '修護', tôi xem giúp bạn nên điều chỉnh thế nào."` },

    { id:'t16', cat:'niem-tin', status:0, title:'Câu chuyện khách hàng: da trước và sau', script:
`Khung: Câu chuyện và niềm tin · Độ dài: khoảng 75 giây · Kết bằng: mời nhắn tin
Nỗi đau khách hàng: cần thấy một người thật giống mình đã thay đổi.
Lưu ý: Chỉ dùng hình và lời kể khi khách đồng ý bằng văn bản. Không chỉnh sửa ảnh trước và sau. Chỉ kể cảm nhận thật của khách, không hứa hẹn kết quả.

# Đặt vấn đề (0–20 giây)
"Lần đầu chị ấy tìm đến tôi, chị không dám để mặt mộc ra đường."
"Chị đã thử rất nhiều sản phẩm được giới thiệu trên mạng, da vẫn lúc tốt lúc xấu."

# Phân tích (20–55 giây)
"Tôi xem tình trạng da trước, đơn giản hóa các bước dưỡng, rồi phối lại các bước phù hợp với chị."
"Vài tuần sau, chị nói với tôi bây giờ trang điểm ăn phấn hơn nhiều, bản thân cũng tự tin hơn."

# Kêu gọi hành động (55–75 giây)
"Dưỡng da không phải mua càng nhiều càng tốt, mà là dùng đúng cách."
"Nếu bạn cũng gặp vấn đề tương tự, nhắn tin cho tôi, tôi xem giúp bạn."` },

    { id:'t17', cat:'niem-tin', status:0, title:'Dưỡng da 10 phút mỗi sáng, bớt được lớp nền', script:
`Khung: Câu chuyện và niềm tin · Độ dài: khoảng 70 giây · Kết bằng: mời nhắn tin
Nỗi đau khách hàng: nghĩ dưỡng da phải mua nhiều, thoa nhiều, mất nhiều thời gian.
Lưu ý: Người dẫn kể đúng thói quen thật của mình. Không nói "hoàn toàn không cần trang điểm" hay hứa kết quả.

# Đặt vấn đề (0–20 giây)
"Sáng tối chỉ cần khoảng 10 phút cho làn da."
"Nhiều người nghĩ dùng bộ dưỡng này phải mua thật nhiều, thoa thật nhiều. Thật ra không cần."

# Phân tích (20–52 giây)
"Buổi tối tôi dùng nhiều bước hơn. Buổi sáng chỉ vài bước là ra khỏi nhà, từ lúc rửa mặt đến lúc đi mất khoảng 15–20 phút."
"Mỗi người được hướng dẫn cách dùng riêng, theo vùng da muốn cải thiện."

# Kêu gọi hành động (52–70 giây)
"Nếu sáng nào bạn cũng phải trang điểm thật kỹ mới dám ra đường, thì đừng vất vả như vậy nữa."
"Muốn bớt lớp nền mỗi sáng, nhắn tin cho tôi để được tư vấn cách dưỡng phù hợp."` }
  ],

  newScript:
`Khung: · Độ dài: khoảng … giây · Từ khóa bình luận:
Nỗi đau khách hàng:
Hình ảnh:

# Đặt vấn đề (0–10 giây)
""

# Phân tích (10–35 giây)
"Thứ nhất, …"
"Thứ hai, …"
"Thứ ba, …"

# Kêu gọi hành động (35–45 giây)
""
`,

  checklist: [
    '3 giây đầu nói thẳng nỗi đau, không chào hỏi, không giới thiệu thương hiệu',
    'Đủ 3 đoạn (Đặt vấn đề, Phân tích, Kêu gọi hành động), đúng thời lượng',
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
