import type { Text } from '../i18n';

export interface ProjectLink {
  kind: 'live' | 'source' | 'releases';
  url: string;
  /** Needed when a project has more than one link of the same kind. */
  label?: Text;
}

export type ProjectMedia =
  /** Web app screenshot, framed as a browser window showing the URL. */
  | { kind: 'screen'; src: string; width: number; height: number; alt: Text }
  /** Desktop app screenshot, framed as an app window with its title. */
  | { kind: 'window'; title: string; src: string; width: number; height: number; alt: Text }
  /** Light-background artwork such as a database diagram. */
  | { kind: 'diagram'; src: string; width: number; height: number; alt: Text }
  /** Mobile screenshots, shown side by side. */
  | { kind: 'phones'; srcs: string[]; width: number; height: number; alt: Text }
  /** App icon on the app's own brand colours, for apps without public screenshots. */
  | { kind: 'appicon'; src: string; title: string; platform: string; features: string[]; theme: 'hope'; alt: Text };

export interface Project {
  id: string;
  name: string;
  tagline: Text;
  year: string;
  context: Text;
  /** One verifiable number or status, shown next to the title. */
  metric?: Text;
  summary: Text;
  points: Text[];
  stack: string[];
  links: ProjectLink[];
  media: ProjectMedia;
}

export interface SmallProject {
  id: string;
  name: string;
  kind: Text;
  description: Text;
  stack: string[];
  url: string;
}

export const projects: Project[] = [
  {
    id: 'moody',
    name: 'MooDy',
    tagline: { en: 'Multi-vendor marketplace', vi: 'Sàn thương mại điện tử đa người bán' },
    year: '2026',
    context: { en: 'Team of 3 · I wrote about two thirds of the commits', vi: 'Nhóm 3 người · Tôi viết khoảng 2/3 số commit' },
    metric: { en: 'Live', vi: 'Đang chạy' },
    summary: {
      en: 'An online marketplace where many shops sell in one place. It has a React web app, a Flutter mobile app and a two-layer Node.js backend on top of MySQL.',
      vi: 'Sàn thương mại điện tử nơi nhiều shop cùng bán hàng. Hệ thống gồm web React, app mobile Flutter và backend Node.js hai tầng chạy trên MySQL.'
    },
    points: [
      {
        en: 'Split the backend into a public API (JWT auth, rate limiting, Helmet) and an internal data API. Only the data API can reach MySQL, and the public API calls it with a service key and a 5-second deadline.',
        vi: 'Tách backend thành API công khai (xác thực JWT, giới hạn tần suất, Helmet) và Data API nội bộ. Chỉ Data API được truy cập MySQL. API công khai gọi nó bằng service key với thời hạn 5 giây.'
      },
      {
        en: 'Designed a 23-table MySQL 8.4 schema. CHECK constraints and composite foreign keys stop an order line from pointing at another shop’s product.',
        vi: 'Thiết kế schema MySQL 8.4 gồm 23 bảng. Ràng buộc CHECK và khóa ngoại kết hợp ngăn một dòng đơn hàng trỏ nhầm sang sản phẩm của shop khác.'
      },
      {
        en: 'Built the buyer flow (search filters, a cart grouped by shop, vouchers, order tracking) and a seller center. Deployed on Vercel, Render and Aiven, with images in S3-compatible storage.',
        vi: 'Làm luồng người mua (lọc tìm kiếm, giỏ hàng gom theo shop, mã giảm giá, theo dõi đơn) và kênh người bán. Triển khai trên Vercel, Render và Aiven, ảnh lưu trên storage tương thích S3.'
      }
    ],
    stack: ['React 19', 'Tailwind CSS 4', 'Flutter', 'Node.js', 'Express 5', 'Sequelize', 'MySQL 8.4', 'JWT'],
    links: [
      { kind: 'live', url: 'https://novashop-web-delta.vercel.app' },
      { kind: 'source', url: 'https://github.com/doubleD1302/nova_shop' }
    ],
    media: {
      kind: 'screen',
      src: 'images/projects/moody.jpg',
      width: 1440,
      height: 900,
      alt: { en: 'MooDy home page with search, categories and promotion banners', vi: 'Trang chủ MooDy với ô tìm kiếm, danh mục và banner khuyến mãi' }
    }
  },
  {
    id: 'pos-ga',
    name: 'POS-GA',
    tagline: { en: 'Point of sale for a poultry shop', vi: 'Phần mềm bán hàng cho cửa hàng gà' },
    year: '2026',
    context: { en: 'Personal project', vi: 'Dự án cá nhân' },
    metric: { en: 'Live', vi: 'Đang chạy' },
    summary: {
      en: 'A sales and bookkeeping app for a small poultry business. It handles selling by weight or by head, customer debt, stock and cash flow.',
      vi: 'Ứng dụng bán hàng và ghi sổ cho một hộ kinh doanh gà. Ứng dụng xử lý bán theo cân hoặc theo con, công nợ khách hàng, tồn kho và dòng tiền.'
    },
    points: [
      {
        en: 'Checkout prices each line by kilogram or by head, then shows a VietQR code with the exact amount so customers can pay by bank transfer at the counter.',
        vi: 'Màn hình bán hàng tính tiền từng dòng theo kg hoặc theo con, rồi hiện mã VietQR có sẵn số tiền để khách chuyển khoản ngay tại quầy.'
      },
      {
        en: 'Sales can be recorded as debt, and each customer has a ledger of what they owe and what they have paid back.',
        vi: 'Có thể ghi nợ khi bán, mỗi khách hàng có sổ theo dõi số tiền còn nợ và các lần đã trả.'
      },
      {
        en: 'Stock and dashboard pages chart revenue, costs and profit with Recharts. Each business signs in with its own 6-digit code, and data is stored in Supabase.',
        vi: 'Trang tồn kho và tổng quan vẽ biểu đồ doanh thu, chi phí, lợi nhuận bằng Recharts. Mỗi hộ kinh doanh đăng nhập bằng mã 6 số riêng, dữ liệu lưu trên Supabase.'
      }
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'Recharts'],
    links: [
      { kind: 'live', url: 'https://posga.vercel.app' },
      { kind: 'source', url: 'https://github.com/doubleD1302/POS-GA' }
    ],
    media: {
      kind: 'screen',
      src: 'images/projects/posga.jpg',
      width: 1280,
      height: 800,
      alt: { en: 'POS-GA sign-in screen asking for a 6-digit business code', vi: 'Màn hình đăng nhập POS-GA yêu cầu mã doanh nghiệp 6 số' }
    }
  },
  {
    id: 'hope',
    name: 'Hope',
    tagline: { en: 'iOS app for pharmacy shift work', vi: 'App iOS cho ca làm ở nhà thuốc' },
    year: '2026',
    context: { en: 'Personal project · In development', vi: 'Dự án cá nhân · Đang phát triển' },
    metric: { en: 'Native iOS', vi: 'iOS native' },
    summary: {
      en: 'An iPhone app that helps pharmacy staff plan shifts and keep track of tasks during a shift. It also has a quiet “garden” tab with breathing exercises, ambient sound and a short journal for breaks.',
      vi: 'App iPhone giúp nhân viên nhà thuốc lên lịch ca và theo dõi công việc trong ca. App còn có tab “Vườn” với bài tập thở, âm thanh nền và nhật ký ngắn cho giờ nghỉ.'
    },
    points: [
      {
        en: 'Built with SwiftUI and SwiftData. A home-screen widget and Live Activities read the same database through a shared App Group.',
        vi: 'Viết bằng SwiftUI và SwiftData. Widget màn hình chính và Live Activities đọc chung cơ sở dữ liệu qua App Group.'
      },
      {
        en: 'Each shift type has its own checklist template. Reminders fire before, at and 15 minutes after a deadline, and can be snoozed from the notification.',
        vi: 'Mỗi loại ca có mẫu checklist riêng. App nhắc trước hạn, đúng hạn và 15 phút sau khi quá hạn, có thể hoãn ngay trong thông báo.'
      },
      {
        en: 'Search ignores case and Vietnamese accents. JSON backup and restore merges records by ID and keeps whichever copy is newer.',
        vi: 'Tìm kiếm không phân biệt hoa thường và dấu tiếng Việt. Sao lưu/khôi phục JSON ghép bản ghi theo ID và giữ bản mới hơn.'
      },
      {
        en: 'Ambient sounds are synthesized on the device, so they work offline. The XCTest suite and the IPA build run on macOS in GitHub Actions.',
        vi: 'Âm thanh nền được tổng hợp ngay trên máy nên dùng được khi offline. Bộ XCTest và bản build IPA chạy trên macOS bằng GitHub Actions.'
      }
    ],
    stack: ['Swift', 'SwiftUI', 'SwiftData', 'WidgetKit', 'ActivityKit', 'XCTest', 'GitHub Actions'],
    links: [{ kind: 'source', url: 'https://github.com/doubleD1302/PharmaHOPE' }],
    media: {
      kind: 'appicon',
      src: 'images/projects/hope-icon.png',
      title: 'Hope',
      platform: 'iOS 17 · SwiftUI',
      features: ['Widgets', 'Live Activities', 'Shortcuts', 'Offline'],
      theme: 'hope',
      alt: { en: 'Hope app icon', vi: 'Icon của app Hope' }
    }
  },
  {
    id: 'gemini-studio',
    name: 'Gemini Project Studio',
    tagline: { en: 'Desktop coding assistant', vi: 'Trợ lý lập trình trên desktop' },
    year: '2026',
    context: { en: 'Personal project · In development (v0.2)', vi: 'Dự án cá nhân · Đang phát triển (v0.2)' },
    metric: { en: '249 tests', vi: '249 bài test' },
    summary: {
      en: 'A desktop app that lets Gemini, running in the browser, work on a local project like an agent: read files, search code, propose edits and run commands. Every edit and command waits for the user’s approval and can be undone.',
      vi: 'App desktop cho phép Gemini (chạy trên trình duyệt) làm việc với một dự án trên máy như một agent: đọc file, tìm code, đề xuất sửa và chạy lệnh. Mọi thao tác sửa file và chạy lệnh đều chờ người dùng duyệt và có thể hoàn tác.'
    },
    points: [
      {
        en: 'Gemini Web has no tool-calling API, so I designed a plain-text protocol. The model answers with tool blocks, and the app parses them, runs the tool and sends the result back.',
        vi: 'Gemini Web không có API gọi công cụ, nên tôi thiết kế một giao thức bằng văn bản: model trả lời bằng các khối lệnh, app phân tích, chạy công cụ và gửi kết quả ngược lại.'
      },
      {
        en: 'The Electron main process exposes a small set of tools to the React UI: file reading and search (BM25 ranking), git status and diff, and shell commands with a timeout.',
        vi: 'Tiến trình chính của Electron cung cấp một bộ công cụ nhỏ cho giao diện React: đọc và tìm file (xếp hạng BM25), git status/diff, và chạy lệnh shell có giới hạn thời gian.'
      },
      {
        en: 'The core logic is covered by 249 Node tests that run against a fake model. The live browser round-trip has not been tested end to end yet.',
        vi: 'Phần lõi có 249 bài test Node chạy với model giả lập. Luồng gửi/nhận thật qua trình duyệt chưa được kiểm thử trọn vẹn.'
      }
    ],
    stack: ['Electron', 'React 19', 'TypeScript', 'Node.js', 'Chrome extension'],
    links: [{ kind: 'source', url: 'https://github.com/doubleD1302/Gemini-Amee' }],
    media: {
      kind: 'window',
      title: 'Gemini Project Studio',
      src: 'images/projects/gemini-studio.jpg',
      width: 1440,
      height: 900,
      alt: {
        en: 'Gemini Project Studio with a file tree, chat answer and code inspector (design preview from the repository)',
        vi: 'Gemini Project Studio với cây thư mục, câu trả lời và khung xem code (bản xem trước giao diện trong repo)'
      }
    }
  },
  {
    id: 'nhom-ba-khi',
    name: 'Nhóm Bá Khí',
    tagline: { en: 'Part-time jobs for students', vi: 'Ứng dụng việc làm thêm cho sinh viên' },
    year: '2026',
    context: { en: 'Course project, team of 4 · In development', vi: 'Đồ án môn học, nhóm 4 người · Đang phát triển' },
    metric: { en: 'Backend lead', vi: 'Phụ trách backend' },
    summary: {
      en: 'Students find part-time jobs that fit their free time and log their shifts. Employers post jobs and pick applicants, and admins verify employers and handle reports.',
      vi: 'Sinh viên tìm việc làm thêm khớp với lịch rảnh và ghi nhận ca làm. Nhà tuyển dụng đăng tin và chọn ứng viên, quản trị viên xác minh nhà tuyển dụng và xử lý báo cáo vi phạm.'
    },
    points: [
      {
        en: 'My part is the shared backend: a Node.js/Express API with JWT sign-in, role checks and rate limiting, on a 14-table PostgreSQL schema (diagram above).',
        vi: 'Phần tôi phụ trách là backend dùng chung: API Node.js/Express có đăng nhập JWT, phân quyền theo vai trò và giới hạn tần suất, trên schema PostgreSQL 14 bảng (sơ đồ phía trên).'
      },
      {
        en: 'The Flutter student app and the Android employer/admin app both talk to this API. It is deployed on Render.',
        vi: 'App Flutter cho sinh viên và app Android cho nhà tuyển dụng/quản trị đều dùng chung API này. API được triển khai trên Render.'
      },
      {
        en: 'Added a local mode on PGlite, so teammates can run the backend without installing PostgreSQL.',
        vi: 'Thêm chế độ chạy cục bộ bằng PGlite để các thành viên chạy backend mà không cần cài PostgreSQL.'
      }
    ],
    stack: ['Node.js', 'Express', 'PostgreSQL', 'JWT', 'PGlite', 'Flutter', 'Android', 'Render'],
    links: [{ kind: 'source', url: 'https://github.com/doubleD1302/nhomBaKhi' }],
    media: {
      kind: 'diagram',
      src: 'images/projects/nhom-ba-khi-erd.png',
      width: 1431,
      height: 1095,
      alt: {
        en: 'Entity-relationship diagram of the 14-table job platform database',
        vi: 'Sơ đồ quan hệ thực thể của cơ sở dữ liệu 14 bảng'
      }
    }
  },
  {
    id: 'patch-installers',
    name: 'CZN-VH & AmeeVH',
    tagline: { en: 'Android and Windows installer apps', vi: 'App cài đặt cho Android và Windows' },
    year: '2026',
    context: { en: 'Community projects · Built and maintained alone', vi: 'Dự án cộng đồng · Tự làm và duy trì' },
    metric: { en: '8,500+ downloads', vi: '8.500+ lượt tải' },
    summary: {
      en: 'Two installer apps that apply community-made language patches to games on Android and Windows. They only change text, can restore the original files, and update themselves from GitHub Releases.',
      vi: 'Hai app cài đặt bản vá ngôn ngữ do cộng đồng làm cho game trên Android và Windows. App chỉ thay văn bản, có thể khôi phục file gốc và tự cập nhật từ GitHub Releases.'
    },
    points: [
      {
        en: 'Built the Android app in Flutter. It uses Shizuku to copy files into the game’s data folder, so users do not need root.',
        vi: 'Làm app Android bằng Flutter, dùng Shizuku để chép file vào thư mục dữ liệu của game nên người dùng không cần root.'
      },
      {
        en: 'The app and its data have separate version numbers. Both are checked against GitHub Releases and can download in the background over Wi-Fi.',
        vi: 'App và dữ liệu có số phiên bản riêng. Cả hai được kiểm tra trên GitHub Releases và có thể tải ở chế độ nền khi có Wi-Fi.'
      },
      {
        en: 'Built Windows launchers in PySide6, packaged with PyInstaller, plus Python scripts that rebuild the patch after each game update.',
        vi: 'Làm launcher Windows bằng PySide6, đóng gói bằng PyInstaller, cùng các script Python đóng gói lại bản vá sau mỗi lần game cập nhật.'
      }
    ],
    stack: ['Flutter', 'Dart', 'Python', 'PySide6', 'Java (Android)', 'GitHub Releases'],
    links: [
      { kind: 'source', url: 'https://github.com/doubleD1302/CZN-VH', label: { en: 'CZN-VH source', vi: 'Mã nguồn CZN-VH' } },
      { kind: 'source', url: 'https://github.com/doubleD1302/AmeeVH', label: { en: 'AmeeVH source', vi: 'Mã nguồn AmeeVH' } },
      { kind: 'releases', url: 'https://github.com/doubleD1302/CZN-VH/releases' }
    ],
    media: {
      kind: 'phones',
      srcs: ['images/projects/czn-01-thiet-lap.jpg', 'images/projects/czn-02-cap-nhat.jpg'],
      width: 480,
      height: 1040,
      alt: { en: 'Setup and update screens of the CZN-VH Android app', vi: 'Màn hình thiết lập và cập nhật của app CZN-VH trên Android' }
    }
  }
];

export const smallProjects: SmallProject[] = [
  {
    id: 'thiencobot',
    name: 'ThienCobot',
    kind: { en: 'Discord bot', vi: 'Bot Discord' },
    description: {
      en: 'A role-playing game bot with over 20 command modules (gacha, auctions, world bosses, dungeons) that renders player cards as images. 200+ commits.',
      vi: 'Bot game nhập vai với hơn 20 nhóm lệnh (gacha, đấu giá, boss thế giới, bí cảnh), vẽ thẻ nhân vật thành ảnh. Hơn 200 commit.'
    },
    stack: ['Node.js', 'discord.js', 'Sequelize', 'MySQL'],
    url: 'https://github.com/doubleD1302/ThienCobot'
  },
  {
    id: 'antigravity-auto-pilot',
    name: 'Antigravity Auto Pilot',
    kind: { en: 'Windows desktop tool', vi: 'Công cụ desktop Windows' },
    description: {
      en: 'Clicks confirmation buttons in an AI coding IDE through UI Automation, and refuses when the nearby command looks destructive (rm -rf, DROP TABLE).',
      vi: 'Tự bấm nút xác nhận trong một IDE lập trình AI qua UI Automation, và từ chối khi lệnh xung quanh có dấu hiệu nguy hiểm (rm -rf, DROP TABLE).'
    },
    stack: ['C#', '.NET 8', 'WPF'],
    url: 'https://github.com/doubleD1302/antigravity-auto-pilot'
  },
  {
    id: 'nocoffe',
    name: 'NoCoffe',
    kind: { en: 'Coffee shop POS · team lead', vi: 'POS quán cà phê · trưởng nhóm' },
    description: {
      en: 'Single-page POS that deducts stock from each drink’s recipe, logs waste and tracks staff shifts.',
      vi: 'POS dạng single-page, trừ kho theo công thức từng món, ghi hao hụt và quản lý ca làm của nhân viên.'
    },
    stack: ['JavaScript', 'Express', 'MongoDB'],
    url: 'https://github.com/doubleD1302/NoCoffe'
  },
  {
    id: 'shopthethao',
    name: 'ShopTheThao',
    kind: { en: 'E-commerce site · team of 2', vi: 'Web bán hàng · nhóm 2 người' },
    description: {
      en: 'Sportswear store on a hand-written PHP MVC. I built vouchers, back-in-stock emails, the news section and the Docker setup.',
      vi: 'Web bán đồ thể thao trên mô hình MVC tự viết bằng PHP. Tôi làm mã giảm giá, email báo có hàng, mục tin tức và cấu hình Docker.'
    },
    stack: ['PHP 8.2', 'MySQL', 'Docker'],
    url: 'https://github.com/ducbaotaplaptrinh/ShopTheThao'
  }
];
