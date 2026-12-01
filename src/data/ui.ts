import type { Text } from '../i18n';

export const ui = {
  meta: {
    title: {
      en: 'Nguyễn Đức Đạt · Full-stack developer',
      vi: 'Nguyễn Đức Đạt · Lập trình viên full-stack'
    },
    description: {
      en: 'Portfolio of Nguyễn Đức Đạt, a Software Engineering student building web, mobile and desktop apps with React, Node.js, Flutter, MySQL and PostgreSQL.',
      vi: 'Portfolio của Nguyễn Đức Đạt, sinh viên Kỹ thuật phần mềm, xây dựng ứng dụng web, mobile và desktop với React, Node.js, Flutter, MySQL và PostgreSQL.'
    }
  },
  skipLink: { en: 'Skip to content', vi: 'Bỏ qua, đến nội dung chính' },
  nav: {
    label: { en: 'Main', vi: 'Điều hướng chính' },
    work: { en: 'Work', vi: 'Dự án' },
    skills: { en: 'Skills', vi: 'Kỹ năng' },
    background: { en: 'Background', vi: 'Quá trình' },
    contact: { en: 'Contact', vi: 'Liên hệ' }
  },
  language: { en: 'Language', vi: 'Ngôn ngữ' },
  themeToDark: { en: 'Switch to dark theme', vi: 'Chuyển sang giao diện tối' },
  themeToLight: { en: 'Switch to light theme', vi: 'Chuyển sang giao diện sáng' },
  cv: { en: 'CV', vi: 'CV' },
  hero: {
    seeWork: { en: 'See my work', vi: 'Xem dự án' },
    downloadCv: { en: 'Download CV', vi: 'Tải CV' },
    photoAlt: { en: 'Portrait of Nguyễn Đức Đạt', vi: 'Ảnh chân dung Nguyễn Đức Đạt' }
  },
  work: {
    title: { en: 'Selected work', vi: 'Dự án tiêu biểu' },
    intro: {
      en: 'Four projects I can walk through in detail. The source code for each one is on GitHub.',
      vi: 'Bốn dự án tôi có thể trình bày chi tiết. Mã nguồn của từng dự án đều có trên GitHub.'
    },
    live: { en: 'Live site', vi: 'Xem trang' },
    source: { en: 'Source', vi: 'Mã nguồn' }
  },
  more: {
    title: { en: 'More projects', vi: 'Dự án khác' },
    intro: {
      en: 'Smaller tools, experiments and community work.',
      vi: 'Công cụ nhỏ, thử nghiệm và dự án cộng đồng.'
    },
    all: { en: 'All repositories on GitHub', vi: 'Xem tất cả repo trên GitHub' }
  },
  skills: {
    title: { en: 'Skills', vi: 'Kỹ năng' },
    intro: {
      en: 'Only what I have used in real projects, with where to find it.',
      vi: 'Chỉ những gì tôi đã dùng trong dự án thật, kèm nơi có thể xem.'
    },
    usedIn: { en: 'Used in', vi: 'Dùng trong' }
  },
  background: {
    title: { en: 'Background', vi: 'Quá trình' }
  },
  contact: {
    title: { en: 'Contact', vi: 'Liên hệ' },
    text: {
      en: 'I am looking for an internship or fresher role in software development. Email is the best way to reach me.',
      vi: 'Tôi đang tìm vị trí thực tập hoặc fresher về phát triển phần mềm. Cách tốt nhất để liên hệ là gửi email.'
    },
    copy: { en: 'Copy', vi: 'Sao chép' },
    copied: { en: 'Copied', vi: 'Đã chép' },
    copyLabel: { en: 'Copy email address', vi: 'Sao chép địa chỉ email' }
  },
  footer: {
    built: { en: 'Built with TypeScript and Vite.', vi: 'Làm bằng TypeScript và Vite.' },
    source: { en: 'Source code', vi: 'Mã nguồn' }
  },
  newTab: { en: '(opens in a new tab)', vi: '(mở thẻ mới)' }
} satisfies Record<string, Text | Record<string, Text>>;
