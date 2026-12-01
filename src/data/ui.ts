import type { Text } from '../i18n';

export const ui = {
  meta: {
    title: {
      en: 'Nguyễn Đức Đạt · Full-stack developer',
      vi: 'Nguyễn Đức Đạt · Lập trình viên full-stack'
    },
    description: {
      en: 'Portfolio of Nguyễn Đức Đạt, a Software Engineering student building web and mobile apps with React, Node.js, Flutter, MySQL and PostgreSQL.',
      vi: 'Portfolio của Nguyễn Đức Đạt, sinh viên Kỹ thuật phần mềm, làm ứng dụng web và mobile với React, Node.js, Flutter, MySQL và PostgreSQL.'
    }
  },
  skipLink: { en: 'Skip to content', vi: 'Bỏ qua, đến nội dung chính' },
  nav: {
    label: { en: 'Sections', vi: 'Các mục' },
    about: { en: 'About', vi: 'Giới thiệu' },
    projects: { en: 'Projects', vi: 'Dự án' },
    skills: { en: 'Skills', vi: 'Kỹ năng' },
    journey: { en: 'Background', vi: 'Quá trình' },
    contact: { en: 'Contact', vi: 'Liên hệ' }
  },
  language: { en: 'Language', vi: 'Ngôn ngữ' },
  themeToDark: { en: 'Switch to dark theme', vi: 'Chuyển sang giao diện tối' },
  themeToLight: { en: 'Switch to light theme', vi: 'Chuyển sang giao diện sáng' },
  downloadCv: { en: 'Download résumé', vi: 'Tải CV' },
  photoAlt: { en: 'Portrait of Nguyễn Đức Đạt', vi: 'Ảnh chân dung Nguyễn Đức Đạt' },
  socialLabel: { en: 'Elsewhere', vi: 'Kênh khác' },
  projects: {
    live: { en: 'Live site', vi: 'Xem trang' },
    source: { en: 'Source', vi: 'Mã nguồn' },
    releases: { en: 'Releases', vi: 'Bản phát hành' },
    more: { en: 'More on GitHub', vi: 'Xem thêm trên GitHub' },
    otherTitle: { en: 'Other apps', vi: 'Ứng dụng khác' }
  },
  skills: {
    usedIn: { en: 'Used in', vi: 'Dùng trong' }
  },
  contact: {
    lead: {
      en: 'I am looking for an internship or fresher role. If you have one in mind, email is the quickest way to reach me.',
      vi: 'Tôi đang tìm vị trí thực tập hoặc fresher. Nếu anh/chị có vị trí phù hợp, gửi email là cách nhanh nhất để liên hệ với tôi.'
    },
    copy: { en: 'Copy', vi: 'Sao chép' },
    copied: { en: 'Copied', vi: 'Đã chép' },
    copyLabel: { en: 'Copy email address', vi: 'Sao chép địa chỉ email' },
    formTitle: { en: 'New message', vi: 'Thư mới' },
    to: { en: 'To', vi: 'Đến' },
    from: { en: 'From', vi: 'Từ' },
    topic: { en: 'Subject', vi: 'Chủ đề' },
    topics: [
      { en: 'Internship', vi: 'Thực tập' },
      { en: 'Fresher role', vi: 'Fresher' },
      { en: 'Project', vi: 'Dự án' },
      { en: 'Other', vi: 'Khác' }
    ],
    namePlaceholder: { en: 'Your name', vi: 'Họ và tên' },
    company: { en: 'Company', vi: 'Công ty' },
    companyPlaceholder: { en: 'Company (optional)', vi: 'Công ty (không bắt buộc)' },
    message: { en: 'Message', vi: 'Lời nhắn' },
    messagePlaceholder: {
      en: 'Hi Đạt, we have an internship opening for…',
      vi: 'Chào Đạt, bên mình đang tuyển thực tập vị trí…'
    },
    send: { en: 'Send', vi: 'Gửi thư' },
    sendNote: {
      en: 'Opens your email app with everything filled in.',
      vi: 'Mở ứng dụng email của bạn với nội dung đã điền sẵn.'
    },
    errorName: { en: 'Please enter your name.', vi: 'Vui lòng nhập họ tên.' },
    errorMessage: { en: 'Please write a short message.', vi: 'Vui lòng viết vài dòng lời nhắn.' }
  },
  footer: {
    built: {
      en: 'Built by hand with TypeScript and Vite. Layout inspired by Brittany Chiang’s portfolio.',
      vi: 'Tự viết bằng TypeScript và Vite. Bố cục lấy cảm hứng từ portfolio của Brittany Chiang.'
    },
    source: { en: 'Source code', vi: 'Mã nguồn' }
  },
  newTab: { en: '(opens in a new tab)', vi: '(mở thẻ mới)' }
} satisfies Record<string, Text | Record<string, Text | Text[]>>;
