const words = list => list.split('\n').map(line => line.split('|'));

// The first lesson follows the vocabulary list. Subsequent lessons use
// short practice sets aligned with their textbook topics.
export const lessons = [
[16,10,'你常去图书馆吗','Thói quen và thư viện',`现在|xiànzài|bây giờ
跟|gēn|với, theo
一起|yìqǐ|cùng nhau
咱们|zánmen|chúng ta
走|zǒu|đi
常常|chángcháng|thường xuyên
有时候|yǒu shíhou|đôi khi
借|jiè|mượn, cho mượn
上网|shàngwǎng|lên mạng
查|chá|tra cứu
资料|zīliào|tài liệu
总是|zǒngshì|luôn luôn
安静|ānjìng|yên tĩnh
晚上|wǎnshang|buổi tối
复习|fùxí|ôn tập
课文|kèwén|bài khóa
预习|yùxí|xem bài trước
生词|shēngcí|từ mới
或者|huòzhě|hoặc
练习|liànxí|luyện tập, bài tập
聊天儿|liáotiānr|trò chuyện
收发|shōufā|nhận và gửi
伊妹儿|yīmèir|thư điện tử
电影|diànyǐng|phim
电视剧|diànshìjù|phim truyền hình
休息|xiūxi|nghỉ ngơi
宿舍|sùshè|ký túc xá
公园|gōngyuán|công viên
超市|chāoshì|siêu thị
东西|dōngxi|đồ vật, đồ đạc`,
[['Từ chỉ thời gian đứng trước động từ','我晚上复习课文。','Buổi tối tôi ôn bài khóa.','Wǒ wǎnshang fùxí kèwén.'],['Câu hỏi lựa chọn với 还是','你喝茶还是喝咖啡？','Bạn uống trà hay cà phê?','Nǐ hē chá háishi hē kāfēi?'],['或者 thường dùng để nêu lựa chọn trong câu trần thuật','我晚上看书或者做练习。','Buổi tối tôi đọc sách hoặc làm bài tập.','Wǒ wǎnshang kàn shū huòzhě zuò liànxí.'],['好吗 ở cuối câu để hỏi ý kiến','咱们一起去，好吗？','Chúng ta cùng đi, được không?','Zánmen yìqǐ qù, hǎo ma?']],
[['你常去图书馆吗？','Bạn có thường đến thư viện không?','Nǐ cháng qù túshūguǎn ma?'],['我常借书，也常在那儿看书。','Tôi thường mượn sách và cũng thường đọc sách ở đó.','Wǒ cháng jiè shū, yě cháng zài nàr kàn shū.'],['我总在宿舍看书。','Tôi luôn đọc sách ở ký túc xá.','Wǒ zǒng zài sùshè kàn shū.'],['晚上你常做什么？','Buổi tối bạn thường làm gì?','Wǎnshang nǐ cháng zuò shénme?'],['复习课文，预习生词，或者做练习。','Ôn bài khóa, xem trước từ mới hoặc làm bài tập.','Fùxí kèwén, yùxí shēngcí, huòzhě zuò liànxí.']]],
[17,23,'他在做什么呢','Việc đang làm',`正在|zhèngzài|đang
语法|yǔfǎ|ngữ pháp
教|jiāo|dạy
怎么|zěnme|bằng cách nào`,
[['在 / 正在 + động từ + 呢','他正在做饭呢。','Anh ấy đang nấu ăn.','Tā zhèngzài zuò fàn ne.'],['Động từ với hai tân ngữ','王老师教我们语法。','Thầy Vương dạy ngữ pháp cho chúng tôi.','Wáng lǎoshī jiāo wǒmen yǔfǎ.'],['怎么 + động từ để hỏi cách thức','你怎么去学校？','Bạn đi đến trường bằng cách nào?','Nǐ zěnme qù xuéxiào?']],
[['他在做什么呢？','Anh ấy đang làm gì vậy?','Tā zài zuò shénme ne?'],['谁教你们语法？','Ai dạy ngữ pháp cho các bạn?','Shéi jiāo nǐmen yǔfǎ?']]],
[18,37,'我去邮局寄包裹','Bưu điện và gửi đồ',`邮局|yóujú|bưu điện
包裹|bāoguǒ|bưu kiện
寄|jì|gửi
邮票|yóupiào|tem thư`,
[['Hai động từ nối tiếp để chỉ mục đích','我去邮局寄包裹。','Tôi đến bưu điện để gửi bưu kiện.','Wǒ qù yóujú jì bāoguǒ.'],['顺便 để nói việc làm tiện thể','顺便替我买几张邮票吧。','Tiện thể mua hộ tôi vài con tem nhé.','Shùnbiàn tì wǒ mǎi jǐ zhāng yóupiào ba.']],
[['我去邮局寄包裹。','Tôi đến bưu điện gửi bưu kiện.','Wǒ qù yóujú jì bāoguǒ.'],['外贸代表团明天去上海参观。','Ngày mai đoàn đại biểu ngoại thương đến Thượng Hải tham quan.','Wàimào dàibiǎotuán míngtiān qù Shànghǎi cānguān.']]],
[19,49,'可以试试吗','Mua sắm và mặc cả',`试|shì|thử
便宜|piányi|rẻ
人民币|rénmínbì|nhân dân tệ
少|shǎo|ít`,
[['Lặp động từ để diễn đạt làm thử hoặc làm nhẹ nhàng','我可以试试吗？','Tôi thử được không?','Wǒ kěyǐ shìshi ma?'],['Tính từ + 一点儿 hoặc 有一点儿 + tính từ','这件有一点儿贵，便宜一点儿吧。','Cái này hơi đắt, bớt một chút nhé.','Zhè jiàn yǒu yìdiǎnr guì, piányi yìdiǎnr ba.']],
[['可以试试吗？','Tôi thử được không?','Kěyǐ shìshi ma?'],['便宜一点儿吧。','Rẻ hơn một chút nhé.','Piányi yìdiǎnr ba.']]],
[20,63,'祝你生日快乐','Sinh nhật và ngày tháng',`生日|shēngrì|sinh nhật
祝|zhù|chúc
毕业|bìyè|tốt nghiệp
快乐|kuàilè|vui vẻ`,
[['Vị ngữ danh từ khi nói ngày tháng','今天十一月二十一日。','Hôm nay là ngày 21 tháng 11.','Jīntiān shíyī yuè èrshíyī rì.'],['Diễn đạt ngày tháng theo thứ tự năm, tháng, ngày','我二〇〇一年五月十日出生。','Tôi sinh ngày 10 tháng 5 năm 2001.','Wǒ èr líng líng yī nián wǔ yuè shí rì chūshēng.'],['Lên giọng để hỏi xác nhận','你明天生日？','Mai là sinh nhật bạn à?','Nǐ míngtiān shēngrì?']],
[['你哪一年大学毕业？','Bạn tốt nghiệp đại học năm nào?','Nǐ nǎ yì nián dàxué bìyè?'],['祝你生日快乐！','Chúc bạn sinh nhật vui vẻ!','Zhù nǐ shēngrì kuàilè!']]],
[21,77,'我们明天七点一刻出发','Giờ giấc và lịch trình',`明天|míngtiān|ngày mai
一刻|yí kè|mười lăm phút
出发|chūfā|khởi hành
早上|zǎoshang|buổi sáng`,
[['Giờ + 点 + số phút hoặc 一刻','我们明天七点一刻出发。','Ngày mai chúng ta khởi hành lúc 7 giờ 15.','Wǒmen míngtiān qī diǎn yí kè chūfā.']],
[['我的一天','Một ngày của tôi','Wǒ de yì tiān'],['明天早上七点一刻出发。','Sáng mai khởi hành lúc 7 giờ 15.','Míngtiān zǎoshang qī diǎn yí kè chūfā.']]],
[22,91,'我打算请老师教我京剧','Sở thích và dự định',`打算|dǎsuàn|dự định
京剧|jīngjù|Kinh kịch
书法|shūfǎ|thư pháp
感兴趣|gǎn xìngqù|có hứng thú`,
[['请 + người + việc muốn người đó làm','我请老师教我京剧。','Tôi nhờ thầy dạy Kinh kịch.','Wǒ qǐng lǎoshī jiāo wǒ jīngjù.'],['对 + chủ đề + 感兴趣','我对书法感兴趣。','Tôi có hứng thú với thư pháp.','Wǒ duì shūfǎ gǎn xìngqù.']],
[['我打算请老师教我京剧。','Tôi định nhờ thầy dạy Kinh kịch.','Wǒ dǎsuàn qǐng lǎoshī jiāo wǒ jīngjù.'],['我来中国以前就对书法感兴趣。','Tôi đã thích thư pháp từ trước khi đến Trung Quốc.','Wǒ lái Zhōngguó yǐqián jiù duì shūfǎ gǎn xìngqù.']]],
[23,105,'学校里边有邮局吗','Vị trí và hỏi đường',`学校|xuéxiào|trường học
里边|lǐbian|bên trong
博物馆|bówùguǎn|bảo tàng
远|yuǎn|xa`,
[['Địa điểm + 有 + người hoặc vật','学校里边有一个邮局。','Trong trường có một bưu điện.','Xuéxiào lǐbian yǒu yí ge yóujú.'],['离 hỏi khoảng cách, 从 và 往 nói điểm xuất phát và hướng','从这儿往前走，邮局离这儿不远。','Từ đây đi thẳng, bưu điện cách đây không xa.','Cóng zhèr wǎng qián zǒu, yóujú lí zhèr bù yuǎn.']],
[['学校里边有邮局吗？','Trong trường có bưu điện không?','Xuéxiào lǐbian yǒu yóujú ma?'],['从这儿到博物馆有多远？','Từ đây đến bảo tàng bao xa?','Cóng zhèr dào bówùguǎn yǒu duō yuǎn?']]],
[24,123,'我想学太极拳','Khả năng và mong muốn',`太极拳|tàijíquán|Thái Cực Quyền
能|néng|có thể
遍|biàn|lượt
为什么|wèishénme|tại sao`,
[['想 / 能 + động từ','我想学太极拳。','Tôi muốn học Thái Cực Quyền.','Wǒ xiǎng xué tàijíquán.'],['为什么 + mệnh đề để hỏi nguyên nhân','你为什么想学太极拳？','Tại sao bạn muốn học Thái Cực Quyền?','Nǐ wèishénme xiǎng xué tàijíquán?']],
[['我想学太极拳。','Tôi muốn học Thái Cực Quyền.','Wǒ xiǎng xué tàijíquán.'],['您能不能再说一遍？','Thầy có thể nói lại một lần được không?','Nín néng bu néng zài shuō yí biàn?']]],
[25,138,'她学得很好','Nhận xét cách làm',`每天|měitiān|mỗi ngày
起|qǐ|dậy
怎么样|zěnmeyàng|như thế nào
可以|kěyǐ|được, tạm ổn`,
[['Động từ + 得 + phần miêu tả','她每天都起得很早。','Cô ấy ngày nào cũng dậy rất sớm.','Tā měitiān dōu qǐ de hěn zǎo.']],
[['她学得很好。','Cô ấy học rất tốt.','Tā xué de hěn hǎo.'],['她每天都起得很早。','Cô ấy ngày nào cũng dậy rất sớm.','Tā měitiān dōu qǐ de hěn zǎo.']]],
[26,153,'田芳去哪儿了','Thay đổi và hành động lặp lại',`哪儿|nǎr|ở đâu
打电话|dǎ diànhuà|gọi điện
又|yòu|lại, đã xảy ra
再|zài|lại, sẽ làm`,
[['了 ở cuối câu báo tình huống mới','田芳去学校了。','Điền Phương đi đến trường rồi.','Tián Fāng qù xuéxiào le.'],['又 cho việc đã lặp lại và 再 cho việc sẽ làm tiếp','他又来了，明天再来。','Anh ấy lại đến rồi, ngày mai sẽ đến tiếp.','Tā yòu lái le, míngtiān zài lái.']],
[['田芳去哪儿了？','Điền Phương đi đâu rồi?','Tián Fāng qù nǎr le?'],['他又来电话了。','Anh ấy lại gọi điện đến rồi.','Tā yòu lái diànhuà le.']]],
[27,169,'玛丽哭了','Cảm xúc và nguyên nhân',`哭|kū|khóc
难过|nánguò|buồn
因为|yīnwèi|bởi vì
所以|suǒyǐ|cho nên`,
[['Động từ + 了 để nói việc đã hoàn thành','他吃了一些鱼。','Anh ấy đã ăn một ít cá.','Tā chī le yìxiē yú.'],['因为 … 所以 … để nối nguyên nhân và kết quả','因为她很难过，所以她哭了。','Vì cô ấy rất buồn nên cô ấy đã khóc.','Yīnwèi tā hěn nánguò, suǒyǐ tā kū le.']],
[['你怎么了？','Bạn sao thế?','Nǐ zěnme le?'],['别难过了。','Đừng buồn nữa.','Bié nánguò le.']]],
[28,186,'我吃了早饭就来了','Trình tự và điều kiện',`早饭|zǎofàn|bữa sáng
下班|xiàbān|tan làm
客厅|kètīng|phòng khách
卧室|wòshì|phòng ngủ`,
[['就 diễn đạt sớm hoặc ngay sau, 才 diễn đạt muộn','我七点就到了，他八点才到。','Tôi đến ngay từ 7 giờ, 8 giờ anh ấy mới đến.','Wǒ qī diǎn jiù dào le, tā bā diǎn cái dào.'],['要是 … 就 … để đặt điều kiện','要是你有空，我们就一起去。','Nếu bạn rảnh thì chúng ta cùng đi.','Yàoshi nǐ yǒu kòng, wǒmen jiù yìqǐ qù.'],['虽然 … 但是 … để diễn đạt nhượng bộ','虽然客厅很小，但是卧室很大。','Tuy phòng khách nhỏ, phòng ngủ lại rộng.','Suīrán kètīng hěn xiǎo, dànshì wòshì hěn dà.']],
[['我吃了早饭就来了。','Tôi ăn sáng xong là đến ngay.','Wǒ chī le zǎofàn jiù lái le.'],['我早就下班了。','Tôi đã tan làm từ lâu rồi.','Wǒ zǎo jiù xiàbān le.']]],
[29,201,'我都做对了','Kết quả hành động',`做对|zuòduì|làm đúng
看完|kànwán|xem xong
作业|zuòyè|bài tập về nhà
找到|zhǎodào|tìm thấy`,
[['Động từ + bổ ngữ kết quả','我把作业做完了。','Tôi đã làm xong bài tập.','Wǒ bǎ zuòyè zuòwán le.'],['Bổ ngữ kết quả 上, 成, 到','我终于找到了那本书。','Cuối cùng tôi đã tìm thấy cuốn sách đó.','Wǒ zhōngyú zhǎodào le nà běn shū.'],['Cụm chủ vị + 的 + danh từ','这是我买的书。','Đây là cuốn sách tôi mua.','Zhè shì wǒ mǎi de shū.']],
[['我都做对了。','Tôi làm đúng hết rồi.','Wǒ dōu zuòduì le.'],['看完电影再做作业。','Xem phim xong rồi hãy làm bài tập.','Kànwán diànyǐng zài zuò zuòyè.']]],
[30,217,'我来了两个多月了','Thời lượng và thói quen',`习惯|xíguàn|quen, thói quen
小时|xiǎoshí|giờ đồng hồ
练|liàn|luyện
月|yuè|tháng`,
[['Động từ + khoảng thời gian','我每天练一个小时。','Tôi luyện một tiếng mỗi ngày.','Wǒ měitiān liàn yí ge xiǎoshí.'],['Số + lượng từ + 多 để diễn đạt số lượng hơn mốc','我来了两个多月了。','Tôi đến đây được hơn hai tháng rồi.','Wǒ lái le liǎng ge duō yuè le.'],['Có thể chèn thành phần giữa hai phần của động từ ly hợp','我跟朋友见了一次面。','Tôi gặp bạn một lần.','Wǒ gēn péngyou jiàn le yí cì miàn.']],
[['我来了两个多月了。','Tôi đến đây hơn hai tháng rồi.','Wǒ lái le liǎng ge duō yuè le.'],['我每天都练一个小时。','Tôi luyện tập một tiếng mỗi ngày.','Wǒ měitiān dōu liàn yí ge xiǎoshí.']]],
].map(([number,page,title,topic,vocab,grammar,reading]) => ({
  number,page,title,topic,
  cards:[
    ...words(vocab).map(([front,pinyin,back])=>({kind:'Từ mới',front,pinyin,back})),
    ...grammar.map(([front,example,back,pinyin])=>({kind:'Cấu trúc',front,example,back,pinyin})),
    ...reading.map(([front,back,pinyin])=>({kind:'Bài khóa',front,back,pinyin})),
  ].map((card,index)=>({...card,id:`${number}-${index}`})),
}));
