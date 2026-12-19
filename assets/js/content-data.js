/* ============================================================
   MediaOS — Content kiến thức: dữ liệu chủ đề, khung kịch bản, video mẫu
   Sửa nội dung tại file này; trang hiển thị ở assets/js/pages/content.js
   ============================================================ */

'use strict';

const CONTENT_LIB = {

  /* --- Nhóm chủ đề --- */
  categories: [
    { id:'all',       label:'Tất cả' },
    { id:'lam-sach',  label:'🧼 Làm sạch & trang điểm' },
    { id:'duong-am',  label:'💧 Dưỡng ẩm' },
    { id:'mun',       label:'🔴 Mụn, lỗ chân lông & nhạy cảm' },
    { id:'hoat-chat', label:'⚗️ Hoạt chất & cách dùng' },
    { id:'bao-ve',    label:'🛡️ Chống nắng & vùng mắt' },
    { id:'mua-vu',    label:'🧧 Theo mùa & Tết' },
    { id:'niem-tin',  label:'🤝 Niềm tin & câu chuyện' }
  ],

  statuses: ['Chưa làm', 'Đang viết', 'Đã duyệt', 'Đã quay', 'Đã đăng'],

  /* --- 5 khung kịch bản --- */
  frames: [
    {
      id:'K1', name:'Bạn đang làm sai điều này', use:'Phá một hiểu lầm hoặc thói quen sai ai cũng làm', length:'35–50 giây', samples:[8],
      beats:[
        { t:'0–4',   step:'Nêu thói quen phổ biến',          zh:'很多人一……就會想要……',                      vn:'Nhiều người hễ… là…' },
        { t:'4–8',   step:'Phủ định thẳng',                   zh:'但其實我沒有很推薦大家這樣做',                vn:'Nhưng thật ra tôi không khuyến khích làm vậy' },
        { t:'8–25',  step:'Vì sao sai + chuyện khách thật',   zh:'我常看到很多客人……',                         vn:'Tôi thường gặp nhiều khách…' },
        { t:'25–35', step:'Cách làm đúng',                    zh:'正確的方式是……',                             vn:'Cách đúng là…' },
        { t:'35–45', step:'Câu kết khiến người xem giật mình', zh:'很多人以為在照顧皮膚，卻是讓皮膚一直好不了的原因', vn:'Tưởng đang chăm da, hóa ra là lý do da mãi không khỏe' }
      ]
    },
    {
      id:'K2', name:'N dấu hiệu, bạn có mấy cái?', use:'Người xem tự đối chiếu với da mình nên xem đến hết', length:'60–90 giây', samples:[6],
      beats:[
        { t:'0–4',   step:'Mời tự kiểm tra',                                   zh:'如果你的皮膚已經出現這五個訊號，一定要看完', vn:'Nếu da bạn đã có 5 tín hiệu này, nhất định phải xem hết' },
        { t:'4–70',  step:'Mỗi dấu hiệu: triệu chứng → đừng làm sai → nguyên nhân', zh:'先不要急著……，有可能是……',          vn:'Đừng vội…, có thể là do…' },
        { t:'70–80', step:'Câu chốt',                                          zh:'皮膚不好不是一兩天造成的',                   vn:'Da xấu không phải do một hai ngày' },
        { t:'80–90', step:'Mồi bình luận từ khóa',                             zh:'有以上問題的話，底下留言「○○」，我把方法傳給你', vn:'Gặp các vấn đề trên, bình luận "○○", tôi gửi cách cho bạn' }
      ]
    },
    {
      id:'K3', name:'Kiến thức → giải pháp (7 bước)', use:'Khung chính để xây hình ảnh chuyên gia', length:'70–95 giây', samples:[4,5],
      beats:[
        { t:'0–5',   step:'1. Nỗi đau',                 zh:'你是不是也……，但是皮膚都沒有變好？',          vn:'Bạn có phải cũng…, mà da vẫn không đẹp lên?' },
        { t:'5–15',  step:'2. Đừng vội trách sản phẩm', zh:'千萬不要急著怪產品沒有效',                   vn:'Đừng vội trách sản phẩm không hiệu quả' },
        { t:'15–25', step:'3. Xin tim, chia sẻ, lưu',   zh:'記得輕輕點螢幕兩下，分享給身邊的朋友，怕找不到先收藏起來', vn:'Chạm hai lần, chia sẻ cho bạn bè, lưu lại kẻo quên' },
        { t:'25–60', step:'4. Ba ý đánh số',            zh:'第一……第二……第三……',                         vn:'Thứ nhất… thứ hai… thứ ba…' },
        { t:'60–70', step:'5. Chăm da theo từng người', zh:'真正的肌膚管理，是依照每個人的膚況……',       vn:'Chăm da thật sự là dựa vào da từng người…' },
        { t:'70–80', step:'6. Uy tín bằng con số',      zh:'這幾年來我陪伴了超過○○位女性……',             vn:'Mấy năm qua tôi đồng hành cùng hơn ○○ phụ nữ…' },
        { t:'80–90', step:'7. Kêu gọi theo dõi',        zh:'想少走冤枉路，關注我，你會變得更好',           vn:'Muốn bớt đường vòng, theo dõi tôi, bạn sẽ tốt hơn' }
      ]
    },
    {
      id:'K4', name:'Chọn X nhớ 3 điểm', use:'Dẫn khéo đến sản phẩm: 3 tiêu chí = 3 điểm mạnh của sản phẩm mình', length:'30–50 giây', samples:[9],
      beats:[
        { t:'0–4',   step:'Nỗi đau',                    zh:'明明有在保養，但是……',          vn:'Rõ ràng có chăm sóc, vậy mà…' },
        { t:'4–12',  step:'Nguyên nhân đơn giản',       zh:'其實……跟……有很密切的關係',       vn:'Thật ra… liên quan rất chặt đến…' },
        { t:'12–15', step:'Hỏi thay người xem',         zh:'那我是不是就要……了？',           vn:'Vậy có phải tôi nên…?' },
        { t:'15–30', step:'Ba tiêu chí',                zh:'要選……，記住這幾點',             vn:'Khi chọn…, nhớ mấy điểm sau' },
        { t:'30–35', step:'Câu hỏi tương tác',          zh:'你學會了嗎？',                   vn:'Bạn học được chưa?' }
      ]
    },
    {
      id:'K5', name:'Câu chuyện & niềm tin', use:'Video ghim đầu trang, gửi cho khách đang phân vân', length:'60–80 giây', samples:[7,2],
      beats:[
        { t:'0–8',   step:'Tình trạng chung',           zh:'我看過很多人手上都有滿滿一整櫃保養品，但皮膚就是不穩', vn:'Nhiều người có cả tủ mỹ phẩm mà da vẫn không ổn' },
        { t:'8–22',  step:'Ví dụ dễ hiểu',              zh:'用錯保養品，就像感冒卻吃止痛藥',     vn:'Dùng sai mỹ phẩm như bị cảm mà uống thuốc giảm đau' },
        { t:'22–40', step:'Chuyện bản thân trước và sau', zh:'以前的我也是這樣，網路上推什麼我就跟著買', vn:'Trước đây tôi cũng vậy, trên mạng giới thiệu gì là mua theo' },
        { t:'40–60', step:'Vì sao tin sản phẩm này',    zh:'這也是為什麼我只推薦我自己用過的品牌', vn:'Vì vậy tôi chỉ giới thiệu thương hiệu mình đã dùng' },
        { t:'60–75', step:'Bằng chứng + lời mời',       zh:'如果你一直保養皮膚沒有起色，可以來找我', vn:'Nếu dưỡng mãi da không khá lên, hãy tìm tôi' }
      ]
    }
  ],

  /* --- 9 video mẫu (đã dịch thoại) --- */
  videos: [
    { id:1, code:'Df3hvbbPFBj', topic:'Phụ nữ sau 40 phải biết yêu bản thân', frame:'Cảm hứng', length:'60s', hook:'女人最可怕的真的不是年紀越來越大', cta:'Bình luận câu cố định "我會越來越好"', lesson:'Cấu trúc "A quan trọng hơn B"; câu bình luận cố định kéo tương tác rất mạnh.' },
    { id:2, code:'DftNK5gvpQk', topic:'Dưỡng da 10 phút, bỏ được phấn nền', frame:'K5', length:'81s', hook:'早晚只要10分鐘，就可以改善你肌膚的所有問題', cta:'Nhắn tin riêng (私訊)', lesson:'Xóa 2 rào cản "phải mua nhiều" và "phải thoa nhiều" bằng chuyện của chính người nói.' },
    { id:3, code:'DdLBiclPHEc', topic:'3 thói quen khiến bạn không giàu', frame:'Danh sách 3 ý', length:'71s', hook:'一個人有沒有錢其實真的看得出來', cta:'Bình luận câu cố định', lesson:'Chủ đề ngoài làm đẹp nhưng cùng khung 3 ý + câu bình luận cố định như video 1.' },
    { id:4, code:'DbccEY_vALk', topic:'Quầng thâm mắt: 3 thực phẩm nên ăn', frame:'K3', length:'79s', hook:'如果你的黑眼圈越來越明顯了，你不要一直急著換保養品', cta:'Theo dõi tài khoản', lesson:'Cho kiến thức trước, chuyển sang "chăm trong lẫn ngoài" rồi mới nhắc dịch vụ; uy tín bằng con số 3.600 khách.' },
    { id:5, code:'Dcxo33Jvk63', topic:'Dưỡng mãi không hiệu quả: 3 nguyên nhân', frame:'K3', length:'94s', hook:'千萬不要急著怪產品沒有效，可能是這三件事情出問題了', cta:'Theo dõi tài khoản', lesson:'Cùng khung 7 bước với video 4, chỉ thay chủ đề: một khung dùng cho cả loạt video.' },
    { id:6, code:'DfPBkoWxZ3O', topic:'5 tín hiệu cầu cứu của làn da', frame:'K2', length:'86s', hook:'如果你的皮膚已經有出現這五個求救訊號，你一定要把這邊看完', cta:'Bình luận "皮膚" để nhận cách khắc phục', lesson:'Mỗi dấu hiệu theo công thức triệu chứng → đừng làm sai → nguyên nhân → hậu quả.' },
    { id:7, code:'DQ8Vc-4gQlS', topic:'Tủ đầy mỹ phẩm, vì sao chỉ giới thiệu hãng mình hiểu', frame:'K5', length:'78s', hook:'我看過很多人手上都有滿滿一整櫃保養品，但皮膚就是不穩', cta:'Tìm tôi để phân tích da', lesson:'Biến "chỉ bán một hãng" thành điểm cộng; ví dụ "bị cảm mà uống thuốc giảm đau".' },
    { id:8, code:'DNIobJtvXIS', topic:'Có nên dùng miếng dán mụn?', frame:'K1', length:'41s', hook:'可能很多人長痘痘就會想要貼痘痘貼', cta:'Câu kết gây lo lắng, không CTA trực tiếp', lesson:'Phủ định thẳng thói quen phổ biến, giải thích bằng chuyện khách thật, rồi cho cách dùng đúng.' },
    { id:9, code:'DMdINIavxg_', topic:'Lỗ chân lông to do mất collagen', frame:'K4', length:'33s', hook:'明明有在保養，皮膚也不容易出油，但是年紀越大，毛孔越來越粗大', cta:'"你學會了嗎？"', lesson:'3 tiêu chí chọn mua chính là điểm bán của sản phẩm, trình bày như kiến thức trung lập.' }
  ],

  /* --- Kho chủ đề + sườn kịch bản ---
     beats: t = giây, vn = nội dung, zh = lời thoại gợi ý (phồn thể Đài Loan) */
  topics: [
    {
      id:1, cat:'lam-sach', frame:'K1', week:1, date:'21/12/2026', sample:8, kw:'洗臉', full:true,
      title:'Càng rửa mặt da càng khô',
      pain:'Rửa mặt kỹ mỗi ngày mà da vẫn khô, căng rít.',
      beats:[
        { t:'0–3',   vn:'Hook: rửa kỹ mà da càng rửa càng khô?',                     zh:'你是不是每天都很認真洗臉，皮膚卻越洗越乾、越洗越緊繃？' },
        { t:'3–6',   vn:'Đừng vội đổi sữa rửa mặt, có thể bạn rửa sai cách',          zh:'先不要急著換洗面乳，可能是你的洗臉方式錯了。' },
        { t:'6–9',   vn:'Xin tim, chia sẻ, lưu',                                       zh:'記得點兩下愛心，分享給常常覺得臉很乾的朋友，怕找不到就先收藏。' },
        { t:'9–17',  vn:'① Nước quá nóng cuốn đi lớp dầu tự nhiên → dùng nước ấm',    zh:'第一，水溫太燙。熱水會把皮膚該有的油脂一起洗掉，用接近體溫的溫水就好。' },
        { t:'17–25', vn:'② Rửa quá lâu, quá nhiều lần → 2 lần/ngày là đủ',            zh:'第二，洗太久、洗太多次。一天洗兩次就夠了，洗面乳在臉上不要停留太久。' },
        { t:'25–32', vn:'③ Chà khăn mạnh → ấn nhẹ khăn lên mặt',                      zh:'第三，用毛巾用力擦。擦乾的時候用毛巾輕輕按壓，不要來回摩擦。' },
        { t:'32–38', vn:'Chốt: rửa mặt đúng thì các bước dưỡng sau mới không uổng',   zh:'洗臉是保養的第一步，第一步做對，後面的保養才不會白費。' },
        { t:'38–45', vn:'CTA bình luận từ khóa',                                       zh:'想知道你的膚質該怎麼洗？留言「洗臉」，我把正確的洗臉步驟傳給你。' }
      ],
      visual:'Cận mặt người dẫn; chữ to ①②③ trên màn hình; cảnh vòi nước bốc hơi, minh họa ấn nhẹ khăn.'
    },
    {
      id:2, cat:'duong-am', frame:'K4', week:1, date:'21/12/2026', sample:9, kw:'保濕', full:true,
      title:'Chọn kem dưỡng ẩm mùa đông nhớ 3 điểm',
      pain:'Mùa đông da khô bong tróc, thoa kem dày lại bí và nổi mụn ẩn.',
      beats:[
        { t:'0–3',   vn:'Hook: mùa đông da khô bong tróc, trang điểm mốc nền?',       zh:'冬天一到，臉就乾到脫皮、上妝卡粉？' },
        { t:'3–7',   vn:'Thoa thật nhiều kem lại càng bí, nổi mụn ẩn',                zh:'很多人就拚命擦乳霜，結果越擦越悶，甚至長粉刺。' },
        { t:'7–10',  vn:'Trước khi chọn, nhớ 3 điểm',                                  zh:'選保濕產品之前，先記住這三點。' },
        { t:'10–18', vn:'① Thành phần: ceramide, hyaluronic acid (sửa theo sản phẩm mình)', zh:'第一，看成分。找含有神經醯胺、玻尿酸這類保濕成分的產品，幫皮膚把水分留住。' },
        { t:'18–26', vn:'② Kết cấu theo loại da: da dầu chọn gel/sữa, da khô chọn kem', zh:'第二，看質地。油性肌選清爽的凝露或乳液，乾性肌才適合比較滋潤的乳霜。' },
        { t:'26–34', vn:'③ Mức kích ứng: tránh nhiều cồn, hương liệu khi giao mùa',    zh:'第三，看刺激性。換季時皮膚比較敏感，盡量避開酒精和香料多的產品。' },
        { t:'34–40', vn:'Chốt: dưỡng ẩm không phải càng dày càng tốt',                  zh:'保濕不是擦越厚越好，而是要選對、擦對。' },
        { t:'40–46', vn:'CTA bình luận từ khóa',                                        zh:'不知道自己適合哪一種？留言「保濕」，我幫你看看。' }
      ],
      visual:'Cận vùng da khô; so 2 kết cấu trên mu bàn tay; cận bảng thành phần sản phẩm.'
    },
    {
      id:3, cat:'duong-am', frame:'K2', week:2, date:'28/12/2026', sample:6, kw:'缺水',
      title:'5 dấu hiệu da đang thiếu nước',
      pain:'Da đổ dầu mà vẫn căng, mốc nền, nhưng không biết là do thiếu nước.',
      beats:[
        { t:'0–4',   vn:'Hook tự kiểm tra',                                    zh:'如果你的皮膚有這五個狀況，代表它正在缺水，一定要看完。' },
        { t:'4–8',   vn:'Hiểu lầm: chỉ da khô mới thiếu nước',                  zh:'很多人以為只有乾性肌才會缺水，其實油性肌也會。' },
        { t:'8–20',  vn:'① Trang điểm dễ mốc nền ② Rửa mặt xong căng rít ngay', zh:'第一，上妝容易卡粉。第二，洗完臉不擦東西，馬上覺得緊繃。' },
        { t:'20–35', vn:'③ Nếp nhăn nhỏ rõ hơn ④ Đổ dầu nhiều mà sờ vẫn sần',   zh:'第三，細紋變明顯。第四，出油變多，但摸起來粗粗的。' },
        { t:'35–45', vn:'⑤ Thoa đồ dưỡng thấy châm chích',                      zh:'第五，擦保養品會刺刺的。' },
        { t:'45–52', vn:'Chốt: cấp nước vào rồi khóa nước lại',                  zh:'缺水不是擦越多越好，是要把水補進去，再把水鎖住。' },
        { t:'52–60', vn:'CTA',                                                  zh:'你中了幾個？留言「缺水」，我告訴你該怎麼補。' }
      ],
      visual:'Mỗi dấu hiệu một chữ số to; người dẫn đếm ngón tay.'
    },
    {
      id:4, cat:'niem-tin', frame:'K5', week:2, date:'28/12/2026', sample:7, kw:'私訊',
      title:'Vì sao tôi chọn mỹ phẩm Hàn cho da phụ nữ Đài Loan',
      pain:'Khách nghi ngờ "lại một bên bán hàng", chưa tin thương hiệu.',
      beats:[
        { t:'0–6',   vn:'Tủ đầy mỹ phẩm mà da vẫn không ổn',                     zh:'我看過很多台灣女生，保養品買了一整櫃，皮膚還是不穩。' },
        { t:'6–15',  vn:'Khí hậu Đài Loan: hè nóng ẩm, đông khô → ngoài dầu trong khô', zh:'台灣夏天又濕又熱，冬天又乾，皮膚很容易外油內乾。' },
        { t:'15–30', vn:'Chuyện thật của người dẫn trước đây (người dẫn tự kể)',   zh:'以前的我也是這樣，網路上推什麼我就跟著買……' },
        { t:'30–45', vn:'Lý do chọn sản phẩm Hàn của thương hiệu (biên tập điền theo sản phẩm thật, không nói quá)', zh:'我選擇這個品牌，是因為它很重視保濕和修護，質地清爽……' },
        { t:'45–60', vn:'Chỉ giới thiệu thứ mình đã dùng và hiểu công thức',       zh:'我只推薦我自己用過、了解配方的產品。' },
        { t:'60–70', vn:'CTA nhắn tin',                                           zh:'如果你保養一直沒有起色，私訊我，我幫你看看你的膚況。' }
      ],
      visual:'Người dẫn nói thẳng camera; xen cảnh sản phẩm trên bàn; không chèn giá.'
    },
    {
      id:5, cat:'hoat-chat', frame:'K3', week:3, date:'04/01/2027', sample:5, kw:'順序',
      title:'Thoa đúng thứ tự mới hiệu quả',
      pain:'Thoa nhiều lọ mà da không thay đổi.',
      beats:[
        { t:'0–5',   vn:'Hook: thoa nhiều lọ mà da không đổi?',                 zh:'你是不是保養品擦了很多瓶，皮膚卻沒什麼變化？' },
        { t:'5–12',  vn:'Đừng trách sản phẩm, có thể sai thứ tự',               zh:'先不要怪產品，可能是你擦的順序錯了。' },
        { t:'12–20', vn:'Xin tim, chia sẻ, lưu',                                 zh:'記得點兩下愛心，怕找不到先收藏起來。' },
        { t:'20–50', vn:'Nguyên tắc: từ lỏng đến đặc. ① Toner ② Serum ③ Sữa dưỡng/kem ④ Ban ngày luôn kết thúc bằng chống nắng', zh:'原則是從水狀到油狀、從薄到厚。化妝水、精華、乳液或乳霜，白天最後一定要擦防曬。' },
        { t:'50–60', vn:'Mẹo: đợi từng lớp thấm rồi mới thoa lớp sau',          zh:'每一層等它吸收再擦下一層，不用一次擦很多瓶。' },
        { t:'60–70', vn:'Mỗi làn da cần số bước khác nhau',                       zh:'每個人的膚況不同，需要的步驟也不一樣。' },
        { t:'70–80', vn:'CTA',                                                    zh:'想知道你需要幾個步驟？留言「順序」。' }
      ],
      visual:'Xếp sản phẩm thành hàng theo thứ tự; chữ số trên từng lọ.'
    },
    {
      id:6, cat:'duong-am', frame:'K1', week:3, date:'04/01/2027', sample:8, kw:'面膜',
      title:'Đắp mặt nạ giấy sai cách',
      pain:'Đắp mặt nạ mỗi ngày, đắp thật lâu mà da vẫn khô.',
      beats:[
        { t:'0–4',   vn:'Thói quen: đắp càng lâu, càng nhiều càng tốt',       zh:'很多人覺得面膜敷越久越好、天天敷最保濕。' },
        { t:'4–8',   vn:'Phủ định',                                            zh:'其實這樣不一定好。' },
        { t:'8–18',  vn:'① Đắp quá lâu: mặt nạ khô lại hút ngược nước → theo thời gian ghi trên bao bì', zh:'第一，敷太久。面膜乾了反而會帶走皮膚的水分，照包裝建議的時間就好。' },
        { t:'18–28', vn:'② Đắp xong không khóa ẩm',                            zh:'第二，敷完不擦乳液。面膜只是補水，最後要用乳液或乳霜鎖住。' },
        { t:'28–36', vn:'③ Da đang đỏ, nhạy cảm vẫn đắp mỗi ngày',            zh:'第三，皮膚泛紅敏感的時候還天天敷，先讓皮膚休息。' },
        { t:'36–45', vn:'CTA',                                                 zh:'留言「面膜」，我告訴你一週敷幾次最剛好。' }
      ],
      visual:'Cảnh mặt nạ khô cong mép; đồng hồ đếm giờ.'
    },
    {
      id:7, cat:'mun', frame:'K3', week:4, date:'11/01/2027', sample:9, kw:'毛孔',
      title:'Lỗ chân lông to: 3 nguyên nhân ít ai biết',
      pain:'Không quá nhiều dầu mà lỗ chân lông vẫn ngày càng to.',
      beats:[
        { t:'0–5',   vn:'Hook',                                                 zh:'明明沒有很油，毛孔卻越來越明顯？' },
        { t:'5–12',  vn:'Không phải lúc nào cũng do dầu',                       zh:'毛孔粗大不一定是油的問題。' },
        { t:'12–20', vn:'Xin tim, chia sẻ, lưu',                                 zh:'記得點兩下愛心，先收藏起來。' },
        { t:'20–55', vn:'① Do dầu: tuyến bã hoạt động mạnh ② Do tắc: làm sạch chưa kỹ, sừng tích tụ ③ Do lão hóa: mất collagen, lỗ chân lông chảy xệ hình giọt nước', zh:'第一，出油型。第二，堵塞型，清潔不夠、角質堆積。第三，老化型，膠原蛋白流失，毛孔變成水滴狀。' },
        { t:'55–65', vn:'Mỗi nguyên nhân một hướng chăm khác nhau',              zh:'原因不一樣，保養的方向也不一樣。' },
        { t:'65–75', vn:'CTA',                                                   zh:'你是哪一種？留言「毛孔」，我告訴你怎麼保養。' }
      ],
      visual:'Hình minh họa 3 dạng lỗ chân lông (tròn, tắc, giọt nước).'
    },
    {
      id:8, cat:'hoat-chat', frame:'K4', week:4, date:'11/01/2027', sample:9, kw:'精華',
      title:'Chọn serum nhớ 3 điểm',
      pain:'Serum quá nhiều loại, mua đắt mà không hợp.',
      beats:[
        { t:'0–4',   vn:'Hook',                                                  zh:'精華液那麼多種，到底該怎麼選？' },
        { t:'4–10',  vn:'Chọn sai thì đắt mấy cũng vô ích',                       zh:'選錯精華，再貴也沒用。' },
        { t:'10–18', vn:'① Xác định một mục tiêu: dưỡng ẩm, xỉn màu hay lỗ chân lông', zh:'第一，先確定你最想改善的問題，一次專心一個目標。' },
        { t:'18–26', vn:'② Thành phần chính đúng với mục tiêu (điền theo serum mình bán)', zh:'第二，看主要成分有沒有對應你的問題。' },
        { t:'26–34', vn:'③ Kết cấu hợp loại da',                                  zh:'第三，看質地。油性肌選清爽，乾性肌選滋潤。' },
        { t:'34–40', vn:'Câu hỏi tương tác + CTA',                                zh:'你學會了嗎？留言「精華」，我幫你挑。' }
      ],
      visual:'Nhỏ serum lên tay, so kết cấu; chữ to 3 tiêu chí.'
    },
    {
      id:9, cat:'hoat-chat', frame:'K1', week:5, date:'18/01/2027', sample:8, kw:'A醇',
      title:'Lần đầu dùng retinol hoặc acid: 3 sai lầm',
      pain:'Mới dùng retinol/acid đã bong tróc, đỏ rát.',
      beats:[
        { t:'0–4',   vn:'Hook',                                                  zh:'第一次用A醇或酸類，很多人一用就脫皮、泛紅。' },
        { t:'4–8',   vn:'Không phải sản phẩm tệ, mà dùng sai',                    zh:'不是產品不好，是用法錯了。' },
        { t:'8–16',  vn:'① Bắt đầu nồng độ cao, dùng mỗi ngày → nồng độ thấp, 2–3 lần/tuần', zh:'第一，一開始就用高濃度、天天擦。先從低濃度、一週兩到三次開始。' },
        { t:'16–24', vn:'② Chồng nhiều loại acid cùng tối → mỗi lần một loại',    zh:'第二，同一個晚上疊很多種酸。一次用一種就好。' },
        { t:'24–32', vn:'③ Ban ngày không chống nắng',                            zh:'第三，白天不防曬。用A醇或酸類的期間一定要做好防曬。' },
        { t:'32–40', vn:'Lưu ý: da đang tổn thương hoặc đang mang thai thì hỏi ý kiến chuyên môn trước', zh:'皮膚正在受傷或懷孕期間，先詢問專業人員再使用。' },
        { t:'40–45', vn:'CTA',                                                    zh:'留言「A醇」，我把新手使用表傳給你。' }
      ],
      visual:'Lịch tuần đánh dấu ngày dùng; cận lọ chống nắng.'
    },
    {
      id:10, cat:'mun', frame:'K2', week:5, date:'18/01/2027', sample:6, kw:'敏感',
      title:'5 dấu hiệu da đang nhạy cảm',
      pain:'Da tự nhiên đỏ, rát, ngứa mà vẫn tiếp tục đổi sản phẩm.',
      beats:[
        { t:'0–4',   vn:'Hook',                                                   zh:'這五個訊號出現，代表你的皮膚屏障在求救。' },
        { t:'4–20',  vn:'① Trước thoa không sao, nay thoa thấy rát đỏ ② Nóng lạnh thất thường là mặt đỏ', zh:'第一，以前擦都沒事，現在擦會刺、會紅。第二，一冷一熱臉就泛紅。' },
        { t:'20–40', vn:'③ Hay ngứa, bong vảy ④ Tự nhiên nổi nhiều mụn ẩn nhỏ',     zh:'第三，容易癢、脫屑。第四，突然冒一堆小粉刺。' },
        { t:'40–50', vn:'⑤ Trang điểm bị mốc nền',                                 zh:'第五，上妝卡粉。' },
        { t:'50–60', vn:'Chốt: đừng đổi sản phẩm liên tục, đừng tẩy da chết, đơn giản hóa các bước', zh:'這時候不要一直換產品、不要去角質，先把保養簡化。' },
        { t:'60–68', vn:'CTA',                                                     zh:'留言「敏感」，我告訴你怎麼照顧。' }
      ],
      visual:'Mỗi dấu hiệu một chữ số to; giảm cảnh bôi sản phẩm.'
    },
    {
      id:11, cat:'bao-ve', frame:'K3', week:6, date:'25/01/2027', sample:4, kw:'黑眼圈',
      title:'Thức khuya, quầng thâm: chăm trong lẫn ngoài',
      pain:'Quầng thâm ngày càng rõ, đổi kem mắt liên tục không đỡ.',
      beats:[
        { t:'0–5',   vn:'Hook',                                                   zh:'黑眼圈越來越明顯，不要急著換眼霜。' },
        { t:'5–15',  vn:'Da phản ánh thói quen hằng ngày',                          zh:'其實皮膚每天都在反應你的生活習慣。' },
        { t:'15–22', vn:'Xin tim, chia sẻ, lưu',                                    zh:'記得點兩下愛心，分享給有黑眼圈困擾的朋友。' },
        { t:'22–55', vn:'① Ngủ đúng giờ ② Không dụi mắt, tẩy trang nhẹ tay ③ Ăn rau xanh đậm, trứng, quả mọng', zh:'第一，盡量固定時間睡。第二，不要揉眼睛，卸妝要輕。第三，多吃深綠色蔬菜、雞蛋、莓果。' },
        { t:'55–65', vn:'Bên ngoài: thoa kem mắt bằng ngón áp út, vỗ nhẹ, không kéo da', zh:'眼周保養用無名指輕拍，不要拉扯。' },
        { t:'65–75', vn:'Chăm cả trong lẫn ngoài',                                  zh:'內外一起調理，眼周才會越來越有精神。' },
        { t:'75–82', vn:'CTA theo dõi',                                             zh:'想少走冤枉路，關注我，你會變得更好。' }
      ],
      visual:'Cận vùng mắt; minh họa vỗ nhẹ bằng ngón áp út; cảnh rau, trứng, quả mọng.'
    },
    {
      id:12, cat:'bao-ve', frame:'K1', week:6, date:'25/01/2027', sample:8, kw:'防曬',
      title:'Mùa đông vẫn phải chống nắng',
      pain:'Trời lạnh, trời âm u nên bỏ chống nắng.',
      beats:[
        { t:'0–4',   vn:'Thói quen: mùa đông, trời âm u là bỏ chống nắng',           zh:'冬天、陰天，很多人就不擦防曬了。' },
        { t:'4–8',   vn:'Tia UV có quanh năm',                                       zh:'其實紫外線一年四季都在。' },
        { t:'8–20',  vn:'① Trời âm u vẫn có UV ② Ngồi gần cửa sổ, lái xe vẫn bị nắng chiếu ③ Bỏ chống nắng lâu dài → xỉn màu, đốm nâu tích tụ', zh:'第一，陰天也有紫外線。第二，坐在窗邊、開車也會曬到。第三，長期不防曬，暗沉和斑點會慢慢累積。' },
        { t:'20–30', vn:'Cách đúng: thoa mỗi sáng, đủ lượng, ra ngoài lâu thì thoa lại', zh:'每天出門前擦，份量要夠，長時間在外面記得補擦。' },
        { t:'30–38', vn:'CTA',                                                        zh:'留言「防曬」，我告訴你冬天怎麼選。' }
      ],
      visual:'Cảnh trời âm u ngoài cửa sổ; cận lượng kem chống nắng trên 2 ngón tay.'
    },
    {
      id:13, cat:'mua-vu', frame:'K3', week:7, date:'01/02/2027', sample:4, kw:'過年',
      title:'Dưỡng da 2 tuần trước Tết',
      pain:'Muốn da đẹp, trang điểm ăn phấn dịp Tết (春節).',
      beats:[
        { t:'0–5',   vn:'Hook',                                                     zh:'過年想要氣色好、上妝服貼，現在開始保養還來得及。' },
        { t:'5–12',  vn:'Đừng thử sản phẩm mới, mạnh vào sát Tết',                   zh:'千萬不要在過年前才急著試新的、刺激的產品。' },
        { t:'12–20', vn:'Xin tim, lưu',                                               zh:'先收藏起來，照著做。' },
        { t:'20–35', vn:'Tuần 1: đơn giản hóa các bước, tăng dưỡng ẩm',               zh:'第一週，保養簡化，加強保濕。' },
        { t:'35–50', vn:'Tuần 2: ngủ đúng giờ, uống đủ nước, đắp mặt nạ cấp ẩm đúng thời gian', zh:'第二週，作息規律、多喝水，照建議時間敷保濕面膜。' },
        { t:'50–60', vn:'1–2 ngày trước Tết: không tẩy da chết, không làm liệu trình mạnh', zh:'過年前一兩天，不要去角質，也不要做刺激的療程。' },
        { t:'60–70', vn:'CTA',                                                        zh:'留言「過年」，我把兩週保養表傳給你。' }
      ],
      visual:'Lịch đếm ngược đến Tết; màu đỏ trang trí nhẹ.'
    },
    {
      id:14, cat:'lam-sach', frame:'K2', week:7, date:'01/02/2027', sample:6, kw:'卡粉',
      title:'Trang điểm ngày Tết không mốc nền',
      pain:'Lớp nền mốc, đọng vân, nhất là khi da khô mùa đông.',
      beats:[
        { t:'0–4',   vn:'Hook',                                                     zh:'上妝一直卡粉、浮粉？可能是這四個原因。' },
        { t:'4–15',  vn:'① Da quá khô → dưỡng ẩm kỹ trước khi trang điểm',             zh:'第一，皮膚太乾。上妝前保濕要做好。' },
        { t:'15–25', vn:'② Đồ dưỡng chưa thấm đã đánh nền → đợi vài phút',             zh:'第二，保養品還沒吸收就上妝。先等幾分鐘。' },
        { t:'25–35', vn:'③ Thoa nền quá dày → lớp mỏng, tán đều',                      zh:'第三，粉底擦太厚。薄薄一層，推勻就好。' },
        { t:'35–45', vn:'④ Tế bào sừng tích tụ → làm sạch nhẹ nhàng đều đặn (không phải ngay trước khi trang điểm)', zh:'第四，角質堆積。平常溫和清潔，不要上妝前才去角質。' },
        { t:'45–55', vn:'Chốt: đừng vội vứt kem nền, chỉnh da trước',                   zh:'先不要把粉底液丟掉，先把皮膚調整好。' },
        { t:'55–62', vn:'CTA',                                                          zh:'留言「卡粉」，我告訴你上妝前怎麼保養。' }
      ],
      visual:'Cận lớp nền mốc vs lớp nền mịn; chữ số to từng nguyên nhân.'
    },
    {
      id:15, cat:'mua-vu', frame:'K3', week:8, date:'08/02/2027', sample:5, kw:'修護',
      title:'Phục hồi da sau Tết',
      pain:'Sau Tết da xỉn, dễ nổi mụn vì thức khuya, ăn nhiều.',
      beats:[
        { t:'0–5',   vn:'Hook',                                                      zh:'過完年皮膚又暗沉、又容易冒痘？' },
        { t:'5–15',  vn:'Nguyên nhân: thức khuya, ăn đậm vị, đồ ngọt, lười dưỡng',     zh:'熬夜、吃重口味、喝很多甜飲，保養又偷懶，皮膚都會反應出來。' },
        { t:'15–22', vn:'Xin tim, chia sẻ, lưu',                                       zh:'記得點兩下愛心，分享給一樣過年吃太多的朋友。' },
        { t:'22–55', vn:'① Quay lại giờ giấc đều đặn ② Đơn giản hóa: làm sạch + dưỡng ẩm + chống nắng ③ Ăn nhiều rau, trái cây, uống đủ nước', zh:'第一，先回到規律作息。第二，保養簡化，清潔、保濕、防曬做好。第三，多吃蔬菜水果、多喝水。' },
        { t:'55–65', vn:'Chăm da theo từng người',                                     zh:'每個人的膚況不同，修護的方式也不一樣。' },
        { t:'65–75', vn:'CTA',                                                          zh:'留言「修護」，我幫你看看該怎麼調整。' }
      ],
      visual:'Cảnh mâm cỗ, bánh kẹo Tết; sau đó cảnh rau, nước lọc, bộ dưỡng tối giản.'
    },
    {
      id:16, cat:'niem-tin', frame:'K5', week:8, date:'08/02/2027', sample:7, kw:'私訊',
      title:'Câu chuyện khách hàng: da trước và sau',
      pain:'Khách cần thấy người thật giống mình đã thay đổi.',
      beats:[
        { t:'0–8',   vn:'Tình trạng của khách lúc đầu, nói về cảm xúc (tự ti, ngại trang điểm)', zh:'她第一次來找我的時候，連出門都不敢素顏。' },
        { t:'8–20',  vn:'Khách đã thử những gì trước đó',                               zh:'她試過很多網紅推薦的產品，皮膚還是反反覆覆。' },
        { t:'20–40', vn:'Mình đã phân tích da và điều chỉnh gì (không nói quá)',        zh:'我先幫她看膚況，把保養簡化，重新搭配適合她的步驟。' },
        { t:'40–55', vn:'Thay đổi sau một thời gian: chỉ nói cảm nhận thật của khách',   zh:'幾個星期後，她跟我說，現在上妝服貼很多，自己也比較有自信。' },
        { t:'55–65', vn:'Bài học chung cho người xem',                                   zh:'保養不是買越多越好，而是用對方法。' },
        { t:'65–75', vn:'CTA',                                                           zh:'如果你也有一樣的困擾，私訊我，我幫你看看。' }
      ],
      visual:'Chỉ dùng hình và lời kể khi khách đồng ý bằng văn bản; không chỉnh sửa ảnh trước/sau.'
    }
  ],

  /* --- Checklist duyệt kịch bản --- */
  checklist: [
    '3 giây đầu nói thẳng nỗi đau, không chào hỏi, không giới thiệu thương hiệu',
    'Đúng một khung (K1–K5), đủ các bước, đúng thời lượng',
    'Mỗi ý kiến thức có nguồn, không viết theo cảm tính',
    'Không nhắc giá, khuyến mãi, "mua ngay"',
    'Kết bằng một hành động nhỏ: bình luận từ khóa, theo dõi hoặc nhắn tin',
    'Tiếng Trung phồn thể, cách nói Đài Loan; không dùng từ giản thể',
    'Không dùng từ chữa bệnh: 治療、治痘、消炎、根治、藥效',
    'Không dùng từ tuyệt đối: 永久、100%、馬上見效、第一名'
  ],

  /* --- Quy trình tuần (rút gọn) --- */
  process: [
    { day:'Thứ Hai',  task:'Chọn 2 chủ đề trong kho, đổi trạng thái sang "Đang viết"' },
    { day:'Thứ Ba',   task:'Viết kịch bản theo sườn, trưởng phòng duyệt theo checklist' },
    { day:'Thứ Tư',   task:'Quay cả 2 video trong một buổi' },
    { day:'Thứ Năm',  task:'Dựng, phụ đề phồn thể chữ to' },
    { day:'Thứ Sáu',  task:'Duyệt bản dựng, đăng bài; sau 7 ngày ghi lượt lưu và số bình luận từ khóa' }
  ]
};
