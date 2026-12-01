import type { Text } from '../i18n';

export interface BackgroundEntry {
  period: Text;
  title: Text;
  place: Text;
  description: Text;
}

export const background: BackgroundEntry[] = [
  {
    period: { en: '2026 – now', vi: '2026 – nay' },
    title: { en: 'Independent app developer', vi: 'Phát triển ứng dụng độc lập' },
    place: { en: 'Personal and open-source projects', vi: 'Dự án cá nhân và mã nguồn mở' },
    description: {
      en: 'Built and shipped apps on my own: a POS system for a small business, a native iOS app, and Android and Windows apps released through GitHub with auto-update, downloaded more than 8,500 times.',
      vi: 'Tự làm và phát hành ứng dụng: hệ thống bán hàng cho một hộ kinh doanh, app iOS native, và các app Android, Windows phát hành qua GitHub có tự cập nhật, đạt hơn 8.500 lượt tải.'
    }
  },
  {
    period: { en: 'Expected 2027', vi: 'Dự kiến 2027' },
    title: { en: 'B.Sc. in Software Engineering', vi: 'Cử nhân Kỹ thuật phần mềm' },
    place: { en: 'Van Hien University', vi: 'Đại học Văn Hiến' },
    description: {
      en: 'Coursework in object-oriented programming, data structures and algorithms, databases, and web and mobile development.',
      vi: 'Học lập trình hướng đối tượng, cấu trúc dữ liệu và giải thuật, cơ sở dữ liệu, lập trình web và di động.'
    }
  }
];
