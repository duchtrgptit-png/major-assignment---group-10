export type Block =
  | { type: "h2" | "h3" | "p" | "lead" | "quote"; text: string }
  | { type: "ul"; items: { label?: string; text: string }[] }
  | { type: "figure"; src: string; alt: string; caption?: string }
  | { type: "callout"; title: string; text: string };

export interface Post {
  slug: string;
  tag: string;
  title: string;
  shortTitle: string;
  excerpt: string;
  date: string;
  readTime: string;
  thumbnail: string;
  heroImage: string;
  blocks: Block[];
}

export const POSTS: Post[] = [
  {
    slug: "cach-tim-ve-may-bay-gia-re",
    tag: "Mẹo du lịch",
    title: "Cách tìm vé máy bay giá rẻ: 7 bí quyết tiết kiệm thông minh",
    shortTitle: "Cách tìm vé máy bay giá rẻ",
    excerpt:
      "Đặt vé sớm, so sánh nhiều chuyến bay và tránh khung giờ cao điểm sẽ giúp bạn tiết kiệm đáng kể.",
    date: "15/03/2026",
    readTime: "6 phút đọc",
    thumbnail: "/images/blog-1.jpg",
    heroImage: "/images/blog1_nen.jpg",
    blocks: [
      {
        type: "lead",
        text: "Việc săn được tấm vé máy bay giá rẻ không hề khó nếu bạn nắm trong tay những nguyên tắc cơ bản. Dưới đây là 7 bí quyết giúp bạn tiết kiệm đáng kể cho mỗi chuyến đi.",
      },
      { type: "h2", text: "1. Đặt vé sớm – nhưng đừng quá sớm" },
      {
        type: "p",
        text: "Thời điểm lý tưởng để đặt vé nội địa là khoảng 1–2 tháng trước ngày bay, còn với các chuyến quốc tế là 2–4 tháng. Đặt quá sớm hoặc quá sát ngày bay đều có thể khiến bạn phải trả mức giá cao hơn bình thường.",
      },
      {
        type: "p",
        text: "Nhiều người cho rằng đặt vé càng sớm càng rẻ, nhưng thực tế không hoàn toàn như vậy. Theo kinh nghiệm của nhiều tín đồ du lịch, thời điểm lý tưởng để đặt vé nội địa thường từ 1 đến 3 tháng trước ngày khởi hành, trong khi các chuyến bay quốc tế nên được đặt trước từ 2 đến 6 tháng. Việc đặt quá sớm có thể khiến bạn bỏ lỡ các chương trình ưu đãi được hãng hàng không tung ra sau đó, trong khi đặt quá muộn thường đồng nghĩa với mức giá cao hơn do lượng chỗ trống hạn chế.",
      },
      { type: "h2", text: "2. So sánh nhiều chuyến bay cùng lúc" },
      {
        type: "p",
        text: "Đừng vội mua ngay tấm vé đầu tiên bạn nhìn thấy. Hãy sử dụng công cụ tìm kiếm thông minh của IceTeaJourney để so sánh giá giữa nhiều hãng hàng không và nhiều khung giờ khác nhau chỉ trong vài giây.",
      },
      {
        type: "p",
        text: "Giá vé giữa các hãng hàng không và các khung giờ bay có thể chênh lệch đáng kể. Vì vậy, trước khi quyết định đặt vé, du khách nên dành thời gian so sánh nhiều lựa chọn khác nhau để tìm được mức giá phù hợp nhất. Ngoài việc xem xét giá vé cơ bản, cần chú ý đến các chi phí phát sinh như hành lý ký gửi, lựa chọn chỗ ngồi hay phí đổi lịch bay. Việc so sánh kỹ lưỡng sẽ giúp bạn tránh được những khoản chi phí ngoài dự kiến và lựa chọn chuyến bay tối ưu hơn.",
      },
      {
        type: "figure",
        src: "/images/blog1_muc2.jpeg",
        alt: "So sánh giá vé máy bay trên laptop và điện thoại",
        caption: "So sánh nhiều lựa chọn giúp bạn tìm được mức giá tốt nhất.",
      },
      { type: "h2", text: "3. Bay vào khung giờ và ngày ít cao điểm" },
      {
        type: "p",
        text: "Các chuyến bay sáng sớm, khuya muộn hoặc giữa tuần (thứ Ba, thứ Tư) thường rẻ hơn đáng kể so với cuối tuần và dịp lễ. Linh hoạt ngày bay là chìa khóa để tiết kiệm.",
      },
      {
        type: "p",
        text: "Một trong những bí quyết hiệu quả để tiết kiệm chi phí là lựa chọn bay vào các khung giờ ít được ưa chuộng như sáng sớm hoặc đêm muộn. Bên cạnh đó, các chuyến bay vào giữa tuần, đặc biệt là thứ Ba, thứ Tư hoặc thứ Năm, thường có giá thấp hơn so với cuối tuần. Nếu lịch trình linh hoạt, việc tránh các dịp lễ, Tết hoặc mùa du lịch cao điểm có thể giúp bạn tiết kiệm từ vài trăm nghìn đến hàng triệu đồng cho mỗi hành trình.",
      },
      { type: "h3", text: "Một vài lưu ý nhỏ giúp bạn tiết kiệm thêm:" },
      {
        type: "ul",
        items: [
          {
            text: "Xóa cookie hoặc dùng chế độ ẩn danh khi tìm kiếm nhiều lần.",
          },
          { text: "Đăng ký nhận thông báo khuyến mãi từ các hãng." },
          { text: "Cân nhắc chuyến bay nối chuyến nếu chênh lệch giá lớn." },
          { text: "Mang hành lý gọn nhẹ để tránh phí ký gửi." },
        ],
      },
      {
        type: "callout",
        title: "Mẹo từ IceTeaJourney",
        text: "Hãy đặt cảnh báo giá cho tuyến đường bạn quan tâm. Khi giá vé giảm, bạn sẽ là người đầu tiên nhận được thông báo và có thể đặt ngay trước khi vé tăng trở lại.",
      },
      { type: "h2", text: "4. Tận dụng các chương trình khuyến mãi" },
      {
        type: "p",
        text: "Các hãng hàng không thường tung ra ưu đãi vào dịp lễ, cuối năm hoặc các ngày sale đặc biệt. Theo dõi thường xuyên sẽ giúp bạn không bỏ lỡ cơ hội mua vé với giá hời.",
      },
      {
        type: "p",
        text: "Những chương trình như vé 0 đồng, ưu đãi theo mùa hay giảm giá dành cho thành viên có thể mang đến cơ hội sở hữu vé máy bay với chi phí rất thấp. Để không bỏ lỡ các ưu đãi này, du khách nên theo dõi website chính thức, ứng dụng di động hoặc đăng ký nhận thông báo từ các hãng hàng không và đơn vị đặt vé uy tín.",
      },
      {
        type: "figure",
        src: "https://i.etsystatic.com/41199959/r/il/ab3270/6063892832/il_fullxfull.6063892832_15bo.jpg",
        alt: "Tận dụng các chương trình khuyến mãi",
      },
      {
        type: "quote",
        text: "Với những bí quyết trên, hành trình tiếp theo của bạn chắc chắn sẽ tiết kiệm và dễ chịu hơn rất nhiều. Chúc bạn săn được những tấm vé ưng ý!",
      },
    ],
  },
  {
    slug: "huong-dan-check-in-tai-san-bay",
    tag: "Cẩm nang",
    title: "Hướng dẫn check-in tại sân bay: Từ A đến Z cho người mới",
    shortTitle: "Hướng dẫn check-in tại sân bay",
    excerpt:
      "Hiểu rõ quy trình check-in giúp bạn tiết kiệm thời gian và tránh rắc rối trước khi lên máy bay.",
    date: "10/03/2026",
    readTime: "5 phút đọc",
    thumbnail: "/images/blog-2.png",
    heroImage:
      "https://www.vounajanela.com/wp-content/uploads/2021/08/santos-dumont-conexao-3.jpg",
    blocks: [
      {
        type: "lead",
        text: "Hiểu rõ quy trình check-in sẽ giúp bạn tiết kiệm thời gian và tránh những rắc rối không đáng có. Hãy cùng IceTeaJourney đi qua từng bước nhé!",
      },
      { type: "h2", text: "1. Chuẩn bị giấy tờ trước khi đến sân bay" },
      {
        type: "p",
        text: "Trước ngày bay, hành khách cần kiểm tra kỹ các giấy tờ cần thiết để tránh gặp rắc rối trong quá trình làm thủ tục. Đối với các chuyến bay nội địa, giấy tờ tùy thân như căn cước công dân, hộ chiếu hoặc các giấy tờ hợp lệ khác là bắt buộc. Với các chuyến bay quốc tế, hộ chiếu và visa (nếu quốc gia đến yêu cầu) cần được chuẩn bị đầy đủ. Ngoài ra, hành khách nên lưu sẵn vé điện tử hoặc mã đặt chỗ trên điện thoại để dễ dàng xuất trình khi cần.",
      },
      { type: "h2", text: "2. Đến sân bay đúng giờ" },
      {
        type: "p",
        text: "Một trong những sai lầm phổ biến của người mới đi máy bay là đến sân bay quá sát giờ khởi hành. Trên thực tế, hành khách nên có mặt tại sân bay ít nhất từ 2 giờ trước chuyến bay nội địa và từ 3 giờ trước chuyến bay quốc tế. Việc đến sớm giúp có đủ thời gian để làm thủ tục, ký gửi hành lý, kiểm tra an ninh và xử lý các tình huống phát sinh ngoài dự kiến. Đặc biệt vào các dịp lễ, Tết hoặc mùa du lịch cao điểm, lượng hành khách tăng cao có thể khiến thời gian chờ đợi kéo dài hơn bình thường.",
      },
      {
        type: "figure",
        src: "/images/blog2_muc2.jpg",
        alt: "Máy check-in tự động tại sân bay",
        caption:
          "Check-in online hoặc tại kiosk giúp bạn tiết kiệm rất nhiều thời gian.",
      },
      { type: "h2", text: "3. Các hình thức check-in phổ biến" },
      {
        type: "ul",
        items: [
          {
            label: "Check-in online:",
            text: "Thực hiện qua website/app từ 24h trước giờ bay, nhận thẻ lên máy bay điện tử.",
          },
          {
            label: "Check-in tại kiosk:",
            text: "Tự thao tác trên máy tại sân bay, nhanh và tiện.",
          },
          {
            label: "Check-in tại quầy:",
            text: "Phù hợp khi bạn có hành lý ký gửi hoặc cần hỗ trợ đặc biệt.",
          },
        ],
      },
      {
        type: "p",
        text: "Hiện nay, các hãng hàng không cung cấp nhiều hình thức check-in nhằm giúp hành khách tiết kiệm thời gian. Phổ biến nhất là check-in tại quầy thủ tục ở sân bay, nơi nhân viên hỗ trợ trực tiếp việc nhận thẻ lên máy bay và ký gửi hành lý. Ngoài ra, nhiều hãng còn cho phép check-in trực tuyến thông qua website hoặc ứng dụng di động từ 24 đến 48 giờ trước giờ khởi hành. Một số sân bay cũng trang bị kiosk tự làm thủ tục, giúp hành khách chủ động in thẻ lên máy bay mà không cần xếp hàng tại quầy.",
      },
      {
        type: "callout",
        title: "Lưu ý về hành lý",
        text: "Kiểm tra kỹ quy định hành lý xách tay và ký gửi của hãng để tránh phát sinh phí. Các vật dụng như chất lỏng trên 100ml, pin sạc dự phòng cần tuân thủ quy định an ninh.",
      },
      { type: "h2", text: "4. Qua cửa an ninh và ra cửa lên máy bay" },
      {
        type: "p",
        text: "Sau khi check-in, hãy di chuyển qua khu vực kiểm tra an ninh, sau đó tìm đúng cửa (gate) ghi trên thẻ lên máy bay. Hãy có mặt tại cửa trước giờ bay khoảng 30–45 phút.",
      },
      {
        type: "p",
        text: "Tại đây, hành lý xách tay và các vật dụng cá nhân sẽ được soi chiếu để đảm bảo tuân thủ các quy định về an toàn hàng không. Hành khách nên chuẩn bị sẵn giấy tờ và thẻ lên máy bay để quá trình kiểm tra diễn ra nhanh chóng hơn. Sau khi qua cửa an ninh, hãy theo dõi thông tin trên màn hình điện tử để xác định chính xác cửa khởi hành (boarding gate) và thời gian lên máy bay. Việc có mặt tại cửa lên máy bay đúng giờ sẽ giúp hành trình diễn ra thuận lợi và tránh nguy cơ lỡ chuyến.",
      },
      {
        type: "figure",
        src: "https://nld.mediacdn.vn/291774122806476800/2023/5/3/can-cu-vao-tung-khung-gio-cao-diem-nia-mo-toi-da-he-thong-may-soi-chieu-an-ninh-16831101771801171026211.jpg",
        alt: "Khu vực kiểm tra an ninh tại sân bay",
      },
      {
        type: "quote",
        text: "Chỉ cần nắm vững các bước trên, bạn sẽ tự tin hoàn thành thủ tục một cách suôn sẻ. Chúc bạn có một chuyến bay thật thoải mái!",
      },
    ],
  },
  {
    slug: "diem-den-du-lich-noi-bat-2026",
    tag: "Điểm đến",
    title: "Những điểm đến du lịch nổi bật năm 2026 bạn không nên bỏ lỡ",
    shortTitle: "Những điểm đến nổi bật năm 2026",
    excerpt:
      "Khám phá những điểm đến được nhiều du khách chọn và tìm chuyến bay phù hợp cho hành trình của bạn.",
    date: "05/03/2026",
    readTime: "7 phút đọc",
    thumbnail: "/images/blog-3.jpg",
    heroImage:
      "https://thesinhtourism.vn/wp-content/uploads/2025/05/tour-du-lich-ha-long-sinh-cafe-travel-vinh-ha-long-008.jpg",
    blocks: [
      {
        type: "lead",
        text: "Năm 2026 hứa hẹn là thời điểm tuyệt vời để khám phá thế giới. Dưới đây là những điểm đến được du khách yêu thích nhất và những chuyến bay phù hợp để bắt đầu hành trình.",
      },
      { type: "h2", text: "1. Vịnh Hạ Long – Kỳ quan thiên nhiên" },
      {
        type: "p",
        text: "Với hàng nghìn đảo đá vôi kỳ vĩ nổi lên giữa làn nước xanh ngọc, Vịnh Hạ Long luôn là lựa chọn hàng đầu cho những ai yêu vẻ đẹp thiên nhiên. Du thuyền qua đêm trên vịnh là trải nghiệm không thể bỏ lỡ.",
      },
      {
        type: "figure",
        src: "https://media-cdn-v2.laodong.vn/Storage/NewsPortal/2023/2/13/1147154/007_Rs.jpg",
        alt: "Điểm ngắm trên cao Vịnh Hạ Long",
        caption:
          "Vịnh Hạ Long là điểm ngắm bình minh và hoàng hôn tuyệt nhất Châu Á.",
      },
      {
        type: "p",
        text: "Nằm ở tỉnh Quảng Ninh, Vịnh Hạ Long từ lâu đã trở thành biểu tượng du lịch của Việt Nam và là điểm đến được hàng triệu du khách trong nước, quốc tế yêu thích. Với hàng nghìn hòn đảo đá vôi lớn nhỏ nhô lên giữa làn nước xanh ngọc bích, nơi đây sở hữu khung cảnh thiên nhiên kỳ vĩ hiếm có trên thế giới. Năm 1994, Vịnh Hạ Long được UNESCO công nhận là Di sản Thiên nhiên Thế giới, khẳng định giá trị nổi bật về địa chất và cảnh quan.",
      },
      {
        type: "p",
        text: "Đến với Vịnh Hạ Long, du khách có cơ hội trải nghiệm nhiều hoạt động hấp dẫn như du thuyền trên vịnh, chèo kayak khám phá các hang động, tham quan hang Sửng Sốt, đảo Ti Tốp hay làng chài Cửa Vạn. Bên cạnh vẻ đẹp thiên nhiên, nơi đây còn gây ấn tượng bởi hệ sinh thái đa dạng và nền văn hóa biển đặc sắc. Vịnh Hạ Long không chỉ là niềm tự hào của Việt Nam mà còn là một trong những kỳ quan thiên nhiên nổi bật nhất châu Á.",
      },
      { type: "h2", text: "2. Đà Nẵng – Thành phố đáng sống" },
      {
        type: "p",
        text: "Đà Nẵng chinh phục du khách bằng những bãi biển trải dài, cầu Vàng nổi tiếng và ẩm thực phong phú. Đây là điểm dừng chân lý tưởng cho cả gia đình lẫn nhóm bạn trẻ.",
      },
      {
        type: "figure",
        src: "https://cdn.justfly.vn/1024x686/media/20/94/ce3d-41e5-4fa6-8d93-5f88043b88a7.jpg",
        alt: "Bãi biển Đà Nẵng lúc hoàng hôn",
        caption: "Bờ biển Đà Nẵng trải dài tuyệt đẹp dưới ánh hoàng hôn.",
      },
      {
        type: "p",
        text: "Được mệnh danh là “thành phố đáng sống”, Đà Nẵng là điểm đến thu hút du khách nhờ sự kết hợp hài hòa giữa nhịp sống hiện đại và vẻ đẹp thiên nhiên. Thành phố sở hữu những bãi biển nổi tiếng như Mỹ Khê, Non Nước cùng hệ thống hạ tầng phát triển đồng bộ, môi trường sống xanh sạch và người dân thân thiện. Những yếu tố này đã giúp Đà Nẵng trở thành một trong những trung tâm du lịch phát triển nhanh nhất cả nước.",
      },
      {
        type: "p",
        text: "Không chỉ nổi tiếng với biển đẹp, Đà Nẵng còn là cửa ngõ kết nối nhiều điểm du lịch nổi bật của miền Trung như Bà Nà Hills, bán đảo Sơn Trà và phố cổ Hội An. Cầu Rồng, cầu Sông Hàn hay các lễ hội pháo hoa quốc tế thường niên cũng góp phần tạo nên sức hút riêng cho thành phố bên sông Hàn. Với sự năng động, hiện đại cùng nhiều trải nghiệm đa dạng, Đà Nẵng luôn nằm trong danh sách những điểm đến không thể bỏ lỡ khi du lịch Việt Nam.",
      },
      { type: "h2", text: "3. Phú Quốc – Thiên đường biển đảo" },
      {
        type: "p",
        text: "Hòn đảo ngọc với những bãi cát trắng mịn, nước biển trong vắt và hệ thống resort đẳng cấp. Phú Quốc phù hợp cho cả kỳ nghỉ dưỡng sang trọng lẫn hành trình khám phá thiên nhiên hoang sơ.",
      },
      {
        type: "figure",
        src: "/images/blog3_muc3.jpeg",
        alt: "Biển đảo tại Phú Quốc",
        caption: "Check-in hòn đảo đẹp tựa thiên đường tại Phú Quốc.",
      },
      {
        type: "p",
        text: "Tọa lạc ngoài khơi tỉnh Kiên Giang, Phú Quốc được ví như “đảo ngọc” nhờ sở hữu những bãi biển tuyệt đẹp, làn nước trong xanh và hệ sinh thái thiên nhiên phong phú. Những địa danh nổi tiếng như Bãi Sao, Bãi Dài, Hòn Thơm hay Vườn quốc gia Phú Quốc đã góp phần đưa hòn đảo này trở thành một trong những điểm du lịch nghỉ dưỡng hàng đầu Đông Nam Á. Khí hậu ôn hòa quanh năm cũng là lợi thế giúp Phú Quốc thu hút du khách vào mọi mùa.",
      },
      {
        type: "p",
        text: "Những năm gần đây, Phú Quốc chứng kiến sự phát triển mạnh mẽ của các khu nghỉ dưỡng cao cấp, tổ hợp vui chơi giải trí và các dịch vụ du lịch hiện đại. Du khách có thể trải nghiệm lặn ngắm san hô, câu cá, khám phá chợ đêm hay thưởng thức đặc sản địa phương như hải sản tươi sống, nước mắm và hồ tiêu nổi tiếng. Sự kết hợp giữa thiên nhiên nguyên sơ và hạ tầng du lịch hiện đại đã giúp Phú Quốc trở thành điểm đến lý tưởng cho những kỳ nghỉ thư giãn bên biển.",
      },
      { type: "h3", text: "Một số điểm đến khác đáng chú ý:" },
      {
        type: "ul",
        items: [
          {
            label: "Ninh Bình",
            text: '– được ví như "Hạ Long trên cạn" với Tràng An, Tam Cốc và Hang Múa.',
          },
          {
            label: "Huế",
            text: "– cố đô với quần thể di tích lịch sử và ẩm thực đặc sắc.",
          },
          {
            label: "TP Hồ Chí Minh",
            text: "– trung tâm kinh tế, văn hóa sôi động nhất cả nước.",
          },
        ],
      },
      {
        type: "callout",
        title: "Gợi ý từ IceTeaJourney",
        text: "Hãy đặt vé sớm cho các điểm đến hot trong mùa cao điểm để có giá tốt nhất. Đừng quên kiểm tra thời tiết và mùa du lịch lý tưởng của từng địa điểm trước khi lên đường.",
      },
      {
        type: "quote",
        text: "Dù bạn chọn điểm đến nào, IceTeaJourney luôn sẵn sàng đồng hành cùng bạn với những chuyến bay tiện lợi và giá tốt nhất. Hành trình mới đang chờ bạn phía trước!",
      },
    ],
  },
];
