import type { Text } from '../i18n';

export interface BackgroundEntry {
  period: Text;
  title: Text;
  place: Text;
  description: Text;
}

export const background: BackgroundEntry[] = [
  {
    period: { en: 'Expected 2027', vi: 'Dự kiến 2027' },
    title: { en: 'B.Sc. in Software Engineering', vi: 'Cử nhân Kỹ thuật phần mềm' },
    place: { en: 'Van Hien University', vi: 'Đại học Văn Hiến' },
    description: {
      en: 'Coursework in object-oriented programming, data structures and algorithms, databases, web and mobile development. Several of the projects above began as course assignments.',
      vi: 'Học lập trình hướng đối tượng, cấu trúc dữ liệu và giải thuật, cơ sở dữ liệu, lập trình web và di động. Một số dự án ở trên bắt đầu từ đồ án môn học.'
    }
  },
  {
    period: { en: '2026 – now', vi: '2026 – nay' },
    title: { en: 'Maintainer, game translation projects', vi: 'Người duy trì các dự án Việt hóa game' },
    place: { en: 'Volunteer, open source', vi: 'Tình nguyện, mã nguồn mở' },
    description: {
      en: 'I run the releases for Stella Sora Việt Hóa and CZN-VH: tooling, installers, versioning and fixes when a game update breaks the patch. Taken together, the releases have more than 8,500 downloads.',
      vi: 'Tôi phụ trách phát hành cho Stella Sora Việt Hóa và CZN-VH: công cụ, bộ cài, đánh số phiên bản và sửa lỗi khi game cập nhật làm hỏng patch. Tổng cộng các bản phát hành có hơn 8.500 lượt tải.'
    }
  }
];
