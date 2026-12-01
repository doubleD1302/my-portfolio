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
  downloadCv: { en: 'Download CV', vi: 'Tải CV' },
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
      en: 'The best way to reach me is email or LinkedIn. You can also write directly below.',
      vi: 'Cách tốt nhất để liên hệ là email hoặc LinkedIn. Bạn cũng có thể viết ngay bên dưới.'
    },
    copy: { en: 'Copy', vi: 'Sao chép' },
    copied: { en: 'Copied', vi: 'Đã chép' },
    copyLabel: { en: 'Copy email address', vi: 'Sao chép địa chỉ email' },
    formTitle: { en: 'Send a message', vi: 'Gửi tin nhắn' },
    name: { en: 'Your name', vi: 'Tên của bạn' },
    from: { en: 'Your email', vi: 'Email của bạn' },
    message: { en: 'Message', vi: 'Nội dung' },
    messagePlaceholder: {
      en: 'Hi Đạt, we have an internship opening for…',
      vi: 'Chào Đạt, bên mình đang tuyển thực tập…'
    },
    send: { en: 'Open in email app', vi: 'Mở bằng ứng dụng email' },
    sendNote: {
      en: 'This opens your email app with the message filled in. Nothing is stored on this site.',
      vi: 'Nút này mở ứng dụng email của bạn với nội dung đã điền sẵn. Trang web không lưu lại gì.'
    },
    subject: { en: 'Contact from your portfolio', vi: 'Liên hệ từ portfolio' },
    required: { en: 'Please fill in your name and message.', vi: 'Vui lòng điền tên và nội dung.' }
  },
  footer: {
    built: {
      en: 'Built by hand with TypeScript and Vite. Layout inspired by Brittany Chiang’s portfolio.',
      vi: 'Tự viết bằng TypeScript và Vite. Bố cục lấy cảm hứng từ portfolio của Brittany Chiang.'
    },
    source: { en: 'Source code', vi: 'Mã nguồn' }
  },
  newTab: { en: '(opens in a new tab)', vi: '(mở thẻ mới)' }
} satisfies Record<string, Text | Record<string, Text>>;
