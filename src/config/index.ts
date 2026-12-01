
import type { SiteConfig, SiteContent } from "../types";

export const SITE_CONFIG: SiteConfig = {
  title: "Alejandro Múnez — Lập trình viên Mobile & Web",
  author: "Alejandro Múnez Cuntez",
  description:
    "Kỹ sư phần mềm tại San Francisco, Hoa Kỳ. Chuyên thiết kế giao diện UI, phát triển và bảo trì các ứng dụng web và di động.",
  lang: "vi",
  siteLogo: "/public/Vertical_portrait,_1080x1920._Keep_the_202606031957.jpeg",
  navLinks: [
    { text: "Kinh nghiệm", href: "#experience" },
    { text: "Dự án", href: "#projects" },
    { text: "Giới thiệu", href: "#about" },
  ],
  socialLinks: [
    { text: "Facebook", href: "https://www.facebook.com/share/14xre4rsePy/" },
  ],
  socialImage: "/zen-og.png",
  canonicalURL: "https://astro-zen.vercel.app",
};

export const SITE_CONTENT: SiteContent = {
  hero: {
    name: "Lê Minh",
    specialty: "Lập trình viên Web",
    summary:
      "Sinh viên lập trình viên tại FPT Polytechnic. Chuyên thiết kế giao diện UI, phát triển và bảo trì các ứng dụng web và di động.",
    email: "minzhoo2206@gmail.com",
  },

  experience: [
    {
      company: "FPT Polytechnic",
      position: "Developer",
      startDate: "30/09/2026",
      endDate: "31/10/2026",
      summary: [
        "Thiết kế website bán hàng tích hợp json-server và localstorage"
      ],
    },

    {
      company: "Bankit",
      position: "Lập trình viên ứng dụng di động",
      startDate: "Tháng 2/2017",
      endDate: "Tháng 5/2018",
      summary: [
        "Thiết kế và phát triển ứng dụng di động bằng Flutter, cho phép triển khai trên cả Android và iOS với một mã nguồn duy nhất. Giải pháp giúp giảm 50% thời gian phát triển và 30% chi phí bảo trì, đồng thời đảm bảo trải nghiệm nhất quán trên cả hai nền tảng.",

        "Tích hợp công nghệ xác thực sinh trắc học và mã hóa dữ liệu, nâng cao khả năng bảo mật thông tin người dùng. Việc triển khai giúp tăng 40% mức độ tin tưởng của người dùng và giảm 25% số lần truy cập trái phép.",
      ],
    },

    {
      company: "Driveer",
      position: "Lập trình viên Frontend",
      startDate: "Tháng 6/2015",
      endDate: "Tháng 10/2016",
      summary:
        "Phát triển và tích hợp hệ thống theo dõi phương tiện theo thời gian thực bằng WebSocket, cải thiện độ chính xác và tốc độ cập nhật dữ liệu trên ứng dụng. Tính năng này giúp tăng 30% mức độ hài lòng của người dùng và giảm 25% số lượng yêu cầu hỗ trợ khách hàng.",
    },
  ],

  projects: [
    {
      name: "Spotifu Music",
      summary:
        "Ứng dụng nghe nhạc trực tuyến với các tính năng cơ bản tương tự Spotify.",
      linkPreview: "/",
      linkSource: "https://github.com/immois/astro-zen",
      image: "/spotifu.png",
    },

    {
      name: "Shopp App",
      summary:
        "Nền tảng thương mại điện tử với các chức năng mua sắm tương tự Shopify.",
      linkPreview: "/",
      linkSource: "https://github.com/immois/astro-zen",
      image: "/shopify-clon.png",
    },

    {
      name: "ClonTagram",
      summary:
        "Mạng xã hội chia sẻ hình ảnh với các tính năng tương tự Instagram.",
      linkPreview: "/",
      linkSource: "https://github.com/immois/astro-zen",
      image: "/clone-ig.png",
    },
  ],

  about: {
    description: `
      Xin chào! Tôi là Alejandro Múnez, một lập trình viên Mobile và Web với niềm đam mê xây dựng những trải nghiệm kỹ thuật số hiện đại và thân thiện với người dùng.

      Với nền tảng kiến thức về phát triển ứng dụng Android, iOS và các công nghệ Frontend Web, tôi luôn yêu thích việc kết hợp tư duy sáng tạo với công nghệ để tạo ra những sản phẩm có giá trị.

      Trong quá trình làm việc, tôi đã tích lũy kinh nghiệm xây dựng các ứng dụng ổn định, dễ sử dụng và đáp ứng tốt nhu cầu thực tế. Các dự án của tôi trải dài từ ứng dụng di động đến website có giao diện tương thích với nhiều thiết bị, luôn chú trọng đến hiệu suất, tính bảo mật và khả năng mở rộng.
    `,
    image: "/alejandro-big.jpg",
  },
};

// #5755ff
