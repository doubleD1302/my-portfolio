import type { Text } from '../i18n';

export const profile = {
  name: 'Nguyễn Đức Đạt',
  role: {
    en: 'Software Engineering student · Full-stack developer',
    vi: 'Sinh viên Kỹ thuật phần mềm · Lập trình viên full-stack'
  } as Text,
  intro: {
    en: 'I build web and mobile apps end to end: the interface, the API and the database behind it. Most of my projects started from a real need: a point-of-sale app for a poultry shop, a part-time job app for students, and Vietnamese translations of games people in my community play.',
    vi: 'Tôi xây dựng ứng dụng web và mobile từ đầu đến cuối: giao diện, API và cơ sở dữ liệu phía sau. Phần lớn dự án của tôi bắt đầu từ một nhu cầu có thật: phần mềm bán hàng cho một cửa hàng gà, ứng dụng tìm việc làm thêm cho sinh viên, và bản Việt hóa cho những game cộng đồng đang chơi.'
  } as Text,
  status: {
    en: 'Open to internship and fresher roles',
    vi: 'Đang tìm vị trí thực tập / fresher'
  } as Text,
  location: { en: 'Vietnam', vi: 'Việt Nam' } as Text,
  email: 'channelpha2005@gmail.com',
  github: 'https://github.com/doubleD1302',
  githubHandle: 'doubleD1302',
  facebook: 'https://www.facebook.com/datnguyen.kei',
  // Relative paths so the site works both at "/" and under "/my-portfolio/" on GitHub Pages.
  cvUrl: 'CV_Nguyen_Duc_Dat.pdf',
  avatarUrl: 'images/avatar.jpg',
  sourceUrl: 'https://github.com/doubleD1302/my-portfolio'
};

/** Numbers that can be checked on GitHub. Update them when they change. */
export const facts: Array<{ value: string; label: Text }> = [
  {
    value: '8,500+',
    label: {
      en: 'downloads of my game translation releases (Dec 2026)',
      vi: 'lượt tải các bản Việt hóa game do tôi phát hành (12/2026)'
    }
  },
  {
    value: '4',
    label: {
      en: 'platforms I have built apps for: web, Android, Windows, iOS',
      vi: 'nền tảng tôi đã làm ứng dụng: web, Android, Windows, iOS'
    }
  },
  {
    value: '2027',
    label: {
      en: 'expected graduation, Van Hien University',
      vi: 'dự kiến tốt nghiệp, Đại học Văn Hiến'
    }
  }
];
