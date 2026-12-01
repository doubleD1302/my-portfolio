import type { Text } from '../i18n';

export interface ProjectLink {
  kind: 'live' | 'source';
  url: string;
  /** Optional label when a project has more than one link of the same kind. */
  label?: Text;
}

export interface FeaturedProject {
  id: string;
  name: string;
  tagline: Text;
  year: string;
  context: Text;
  summary: Text;
  points: Text[];
  stack: string[];
  links: ProjectLink[];
}

export interface SideProject {
  id: string;
  name: string;
  year: string;
  description: Text;
  stack: string[];
  url: string;
}

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'moody',
    name: 'MooDy',
    tagline: { en: 'Multi-vendor marketplace', vi: 'Sàn thương mại điện tử đa người bán' },
    year: '2026',
    context: {
      en: 'Team of 3 · I wrote about two thirds of the commits',
      vi: 'Nhóm 3 người · Tôi viết khoảng 2/3 số commit'
    },
    summary: {
      en: 'An online marketplace where many shops sell in one place. It has a React web app, a Flutter mobile app and a two-layer Node.js backend on top of MySQL.',
      vi: 'Sàn thương mại điện tử nơi nhiều shop cùng bán hàng. Hệ thống gồm web React, app mobile Flutter và backend Node.js hai tầng chạy trên MySQL.'
    },
    points: [
      {
        en: 'Split the backend into a public API (JWT auth, rate limiting, Helmet) and an internal data API. Only the data API talks to MySQL. The public API calls it with a service key and a 5-second deadline.',
        vi: 'Tách backend thành API công khai (xác thực JWT, giới hạn tần suất, Helmet) và một Data API nội bộ. Chỉ Data API được kết nối MySQL. API công khai gọi nó bằng service key với thời hạn 5 giây.'
      },
      {
        en: 'Designed a 23-table MySQL 8.4 schema. CHECK constraints and composite foreign keys stop an order line from pointing at another shop’s product.',
        vi: 'Thiết kế schema MySQL 8.4 gồm 23 bảng. Ràng buộc CHECK và khóa ngoại kết hợp ngăn một dòng đơn hàng trỏ nhầm sang sản phẩm của shop khác.'
      },
      {
        en: 'Built the buyer flow (search filters, a cart grouped by shop, vouchers, order tracking) and a seller center with revenue, low-stock alerts and order handling.',
        vi: 'Làm luồng người mua (lọc tìm kiếm, giỏ hàng gom theo shop, mã giảm giá, theo dõi đơn) và kênh người bán với doanh thu, cảnh báo tồn kho và xử lý đơn hàng.'
      },
      {
        en: 'Deployed the web app on Vercel, the APIs on Render and the database on Aiven. Product images go to S3-compatible storage.',
        vi: 'Triển khai web trên Vercel, các API trên Render và cơ sở dữ liệu trên Aiven. Ảnh sản phẩm lưu trên object storage tương thích S3.'
      }
    ],
    stack: ['React 19', 'Vite', 'Tailwind CSS 4', 'Flutter', 'Node.js', 'Express 5', 'Sequelize', 'MySQL 8.4', 'JWT', 'S3'],
    links: [
      { kind: 'live', url: 'https://novashop-web-delta.vercel.app' },
      { kind: 'source', url: 'https://github.com/doubleD1302/nova_shop' }
    ]
  },
  {
    id: 'stella-sora-vh',
    name: 'Stella Sora Việt Hóa',
    tagline: { en: 'Game translation and installers', vi: 'Việt hóa game và bộ cài đặt' },
    year: '2026',
    context: {
      en: 'Community project · Maintainer',
      vi: 'Dự án cộng đồng · Người duy trì'
    },
    summary: {
      en: 'An unofficial, non-commercial Vietnamese translation of the game Stella Sora, with installers for Windows and Android. The releases have been downloaded more than 5,400 times.',
      vi: 'Bản Việt hóa không chính thức, phi thương mại cho game Stella Sora, kèm bộ cài cho Windows và Android. Các bản phát hành đã được tải hơn 5.400 lần.'
    },
    points: [
      {
        en: 'Wrote Python scripts that extract the game’s text, merge in the translations and rebuild the patch files for each game update.',
        vi: 'Viết script Python để trích xuất văn bản trong game, ghép bản dịch và đóng gói lại file patch sau mỗi lần game cập nhật.'
      },
      {
        en: 'Built a Windows launcher (PySide6, packaged with PyInstaller) and an Android app (Java). Both install the patch and check GitHub Releases for updates.',
        vi: 'Làm launcher Windows (PySide6, đóng gói bằng PyInstaller) và app Android (Java). Cả hai đều cài patch và kiểm tra bản mới trên GitHub Releases.'
      },
      {
        en: 'Made SS-Trans, a web tool for the translation team. It flags missing or extra formatting tags in each line, suggests terms from a 300-entry glossary and syncs with Google Sheets.',
        vi: 'Làm SS-Trans, công cụ web cho nhóm dịch. Công cụ báo lỗi khi câu dịch thiếu hoặc thừa thẻ định dạng, gợi ý thuật ngữ từ bảng hơn 300 mục và đồng bộ với Google Sheets.'
      },
      {
        en: 'Published a landing page on Vercel that always links to the latest installer.',
        vi: 'Làm trang giới thiệu trên Vercel, luôn trỏ tới bộ cài mới nhất.'
      }
    ],
    stack: ['Python', 'PySide6', 'PyInstaller', 'Java (Android)', 'JavaScript', 'Google Apps Script', 'GitHub Releases'],
    links: [
      { kind: 'live', url: 'https://stellasoravh.vercel.app' },
      { kind: 'source', url: 'https://github.com/doubleD1302/AmeeVH' },
      {
        kind: 'source',
        url: 'https://github.com/doubleD1302/SS-Trans',
        label: { en: 'SS-Trans source', vi: 'Mã nguồn SS-Trans' }
      }
    ]
  },
  {
    id: 'pos-ga',
    name: 'POS-GA',
    tagline: { en: 'Point of sale for a poultry shop', vi: 'Phần mềm bán hàng cho cửa hàng gà' },
    year: '2026',
    context: { en: 'Personal project', vi: 'Dự án cá nhân' },
    summary: {
      en: 'A sales and bookkeeping app for a small poultry business. It handles selling by weight or by head, customer debt, stock and cash flow.',
      vi: 'Ứng dụng bán hàng và ghi sổ cho một hộ kinh doanh gà. Ứng dụng xử lý bán theo cân hoặc theo con, công nợ khách hàng, tồn kho và dòng tiền.'
    },
    points: [
      {
        en: 'Checkout prices each line by kilogram or by head. It then shows a VietQR code with the exact amount, so customers can pay by bank transfer at the counter.',
        vi: 'Màn hình bán hàng tính tiền từng dòng theo kg hoặc theo con. Sau đó ứng dụng hiện mã VietQR có sẵn số tiền để khách chuyển khoản ngay tại quầy.'
      },
      {
        en: 'Sales can be recorded as debt. Each customer has a ledger of what they owe and what they have paid back.',
        vi: 'Có thể ghi nợ khi bán. Mỗi khách hàng có sổ theo dõi số tiền còn nợ và các lần đã trả.'
      },
      {
        en: 'Inventory and dashboard pages track birds in and out, and chart revenue, costs and profit with Recharts.',
        vi: 'Trang tồn kho và trang tổng quan theo dõi lượng gà nhập và xuất, đồng thời vẽ biểu đồ doanh thu, chi phí và lợi nhuận bằng Recharts.'
      },
      {
        en: 'Data is stored in Supabase (PostgreSQL). Each business signs in with its own 6-digit code.',
        vi: 'Dữ liệu lưu trên Supabase (PostgreSQL). Mỗi hộ kinh doanh đăng nhập bằng mã 6 số riêng.'
      }
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Recharts'],
    links: [
      { kind: 'live', url: 'https://posga.vercel.app' },
      { kind: 'source', url: 'https://github.com/doubleD1302/POS-GA' }
    ]
  },
  {
    id: 'nhom-ba-khi',
    name: 'Nhóm Bá Khí',
    tagline: { en: 'Part-time jobs for students', vi: 'Ứng dụng việc làm thêm cho sinh viên' },
    year: '2026',
    context: {
      en: 'Course project (Mobile Programming) · Team of 4',
      vi: 'Đồ án môn Lập trình thiết bị di động · Nhóm 4 người'
    },
    summary: {
      en: 'Students find part-time jobs that fit their free time and log their shifts. Employers post jobs and pick applicants. Admins verify employers and handle reports.',
      vi: 'Sinh viên tìm việc làm thêm khớp với lịch rảnh và ghi nhận ca làm. Nhà tuyển dụng đăng tin và chọn ứng viên. Quản trị viên xác minh nhà tuyển dụng và xử lý báo cáo vi phạm.'
    },
    points: [
      {
        en: 'My part was the shared backend: a Node.js/Express API with JWT sign-in, role checks and rate limiting, on top of a PostgreSQL schema.',
        vi: 'Phần tôi phụ trách là backend dùng chung: API Node.js/Express có đăng nhập JWT, phân quyền theo vai trò và giới hạn tần suất, chạy trên schema PostgreSQL.'
      },
      {
        en: 'Connected the Flutter student app and the Android employer/admin app to that API, and deployed it on Render.',
        vi: 'Kết nối app Flutter cho sinh viên và app Android cho nhà tuyển dụng/quản trị với API đó, rồi triển khai lên Render.'
      },
      {
        en: 'Added a local mode on PGlite, so teammates can run the backend without installing PostgreSQL.',
        vi: 'Thêm chế độ chạy cục bộ bằng PGlite để các thành viên chạy backend mà không cần cài PostgreSQL.'
      }
    ],
    stack: ['Node.js', 'Express', 'PostgreSQL', 'JWT', 'PGlite', 'Flutter', 'Android', 'Render'],
    links: [{ kind: 'source', url: 'https://github.com/doubleD1302/nhomBaKhi' }]
  }
];

export const sideProjects: SideProject[] = [
  {
    id: 'thiencobot',
    name: 'ThienCobot',
    year: '2026',
    description: {
      en: 'A cultivation-themed RPG bot for Discord with over 20 command modules (gacha, auctions, world bosses, dungeons). It renders player cards as images.',
      vi: 'Bot nhập vai tu tiên cho Discord với hơn 20 nhóm lệnh (gacha, đấu giá, boss thế giới, bí cảnh). Bot vẽ thẻ nhân vật thành ảnh.'
    },
    stack: ['Node.js', 'discord.js', 'Sequelize', 'MySQL', 'Canvas'],
    url: 'https://github.com/doubleD1302/ThienCobot'
  },
  {
    id: 'gemini-studio',
    name: 'Gemini Project Studio',
    year: '2026',
    description: {
      en: 'A desktop coding assistant that works through Gemini in the browser. You approve every file edit and command it runs. The core logic has 249 Node tests.',
      vi: 'Trợ lý lập trình trên desktop, hoạt động qua Gemini trên trình duyệt. Bạn duyệt từng thao tác sửa file và từng lệnh nó chạy. Phần lõi có 249 bài test Node.'
    },
    stack: ['Electron', 'React', 'TypeScript', 'Chrome extension'],
    url: 'https://github.com/doubleD1302/Gemini-Amee'
  },
  {
    id: 'antigravity-auto-pilot',
    name: 'Antigravity Auto Pilot',
    year: '2026',
    description: {
      en: 'A Windows tool that clicks confirmation buttons in an AI coding IDE through UI Automation. It refuses when the command nearby looks destructive, such as rm -rf or DROP TABLE.',
      vi: 'Công cụ Windows tự bấm nút xác nhận trong một IDE lập trình AI qua UI Automation. Công cụ từ chối bấm nếu lệnh xung quanh có dấu hiệu nguy hiểm như rm -rf hay DROP TABLE.'
    },
    stack: ['C#', '.NET 8', 'WPF', 'UI Automation'],
    url: 'https://github.com/doubleD1302/antigravity-auto-pilot'
  },
  {
    id: 'hope',
    name: 'Hope',
    year: '2026',
    description: {
      en: 'An iOS app for pharmacy staff to manage tasks and shift checklists, with reminders and JSON backup.',
      vi: 'App iOS giúp nhân viên nhà thuốc quản lý công việc và checklist theo ca, có nhắc việc và sao lưu JSON.'
    },
    stack: ['Swift', 'SwiftUI', 'SwiftData'],
    url: 'https://github.com/doubleD1302/PharmaHOPE'
  },
  {
    id: 'czn-vh',
    name: 'CZN-VH',
    year: '2026',
    description: {
      en: 'A patcher app for a Vietnamese translation of Chaos Zero Nightmare. Downloaded more than 3,100 times.',
      vi: 'App cài bản Việt hóa cho Chaos Zero Nightmare, đã được tải hơn 3.100 lần.'
    },
    stack: ['Flutter', 'Dart', 'Python'],
    url: 'https://github.com/doubleD1302/CZN-VH'
  },
  {
    id: 'tensura-vh',
    name: 'TensuraVH',
    year: '2026',
    description: {
      en: 'An Android patcher that writes about 3,900 translated strings into a Unity game’s cache through Shizuku, without modifying the APK.',
      vi: 'App Android ghi khoảng 3.900 câu đã dịch vào cache của một game Unity thông qua Shizuku, không cần sửa APK.'
    },
    stack: ['Python', 'Android', 'Shizuku', 'Unity assets'],
    url: 'https://github.com/doubleD1302/TensuraVH'
  },
  {
    id: 'r1999-vh',
    name: 'r1999VH',
    year: '2026',
    description: {
      en: 'A Vietnamese translation of Reverse: 1999, with a style guide, a glossary and a self-updating Windows launcher.',
      vi: 'Bản Việt hóa Reverse: 1999, kèm hướng dẫn văn phong, bảng thuật ngữ và launcher Windows tự cập nhật.'
    },
    stack: ['Python', 'PySide6'],
    url: 'https://github.com/doubleD1302/r1999VH'
  },
  {
    id: 'blooming-home',
    name: 'Blooming Home',
    year: '2026',
    description: {
      en: 'An early-stage garden game. The project is set up with strict type checking, unit tests and browser smoke tests from the first commit.',
      vi: 'Game làm vườn ở giai đoạn đầu. Dự án được thiết lập kiểm tra kiểu nghiêm ngặt, unit test và smoke test trình duyệt ngay từ commit đầu tiên.'
    },
    stack: ['Phaser 4', 'TypeScript', 'Vitest', 'Playwright'],
    url: 'https://github.com/doubleD1302/ameeLV999'
  },
  {
    id: 'nocoffe',
    name: 'NoCoffe',
    year: '2026',
    description: {
      en: 'A point-of-sale app for a coffee shop. Stock is deducted from each drink’s recipe, and the app covers waste logging and shifts. I led the team.',
      vi: 'Phần mềm bán hàng cho quán cà phê. Kho được trừ theo công thức từng món, có ghi hao hụt và quản lý ca làm. Tôi là trưởng nhóm.'
    },
    stack: ['JavaScript', 'Express', 'MongoDB', 'Mongoose'],
    url: 'https://github.com/doubleD1302/NoCoffe'
  },
  {
    id: 'shopthethao',
    name: 'ShopTheThao',
    year: '2026',
    description: {
      en: 'A sportswear store built on a hand-written PHP MVC. In this team of 2, I built vouchers, back-in-stock emails, the news section and the Docker setup.',
      vi: 'Web bán đồ thể thao trên mô hình MVC tự viết bằng PHP. Trong nhóm 2 người, tôi làm mã giảm giá, email báo có hàng, mục tin tức và cấu hình Docker.'
    },
    stack: ['PHP 8.2', 'MySQL', 'PDO', 'Bootstrap', 'Docker'],
    url: 'https://github.com/ducbaotaplaptrinh/ShopTheThao'
  }
];
