import type { Text } from '../i18n';

export const profile = {
  name: 'Nguyễn Đức Đạt',
  role: { en: 'Full-stack developer', vi: 'Lập trình viên full-stack' } as Text,
  tagline: {
    en: 'Software Engineering student building web, mobile and desktop apps.',
    vi: 'Sinh viên Kỹ thuật phần mềm, làm ứng dụng web, mobile và desktop.'
  } as Text,
  about: [
    {
      en: 'I build apps end to end: the interface, the API and the database behind it. My work so far covers a multi-vendor marketplace, a point-of-sale system for a small business, a native iOS app and a desktop coding assistant.',
      vi: 'Tôi làm ứng dụng từ đầu đến cuối: giao diện, API và cơ sở dữ liệu phía sau. Các sản phẩm đã làm gồm một sàn thương mại điện tử đa người bán, một hệ thống bán hàng cho hộ kinh doanh, một app iOS native và một trợ lý lập trình trên desktop.'
    },
    {
      en: 'I care most about the parts users never see: clear API boundaries, database constraints that prevent bad data, and release pipelines that make updates boring. Some of my Android and Windows apps have been downloaded more than 8,500 times, which taught me to version carefully and fix bugs quickly.',
      vi: 'Tôi chú trọng nhất những phần người dùng không thấy: ranh giới API rõ ràng, ràng buộc dữ liệu để chặn dữ liệu sai, và quy trình phát hành đủ ổn định để mỗi lần cập nhật không còn là chuyện lớn. Một số app Android và Windows của tôi đã có hơn 8.500 lượt tải, nhờ đó tôi học được cách quản lý phiên bản cẩn thận và sửa lỗi nhanh.'
    },
    {
      en: 'I am looking for an internship or fresher role where I can work on a real product with a team.',
      vi: 'Tôi đang tìm vị trí thực tập hoặc fresher để được làm sản phẩm thật cùng một đội ngũ.'
    }
  ] as Text[],
  status: { en: 'Open to internship and fresher roles', vi: 'Đang tìm vị trí thực tập / fresher' } as Text,
  location: { en: 'Vietnam', vi: 'Việt Nam' } as Text,
  // Relative paths so the site works both at "/" and under "/my-portfolio/" on GitHub Pages.
  cvUrl: 'CV_Nguyen_Duc_Dat.pdf',
  avatarUrl: 'images/avatar.jpg',
  sourceUrl: 'https://github.com/doubleD1302/my-portfolio'
};

export type ChannelId = 'email' | 'linkedin' | 'github' | 'phone';

export interface Channel {
  id: ChannelId;
  label: Text;
  /** What is shown to the visitor, e.g. the address or handle. */
  value: string;
  href: string;
}

/**
 * Work-related contact channels, in display order.
 * A channel with an empty href is not shown (fill in the phone number to show it).
 */
export const channels: Channel[] = [
  {
    id: 'email',
    label: { en: 'Email', vi: 'Email' },
    value: 'channelpha2005@gmail.com',
    href: 'mailto:channelpha2005@gmail.com'
  },
  {
    id: 'linkedin',
    label: { en: 'LinkedIn', vi: 'LinkedIn' },
    value: 'Đạt Nguyễn',
    href: 'https://www.linkedin.com/in/%C4%91%E1%BA%A1t-nguy%E1%BB%85n-7ab4a3217/'
  },
  {
    id: 'github',
    label: { en: 'GitHub', vi: 'GitHub' },
    value: 'doubleD1302',
    href: 'https://github.com/doubleD1302'
  },
  {
    id: 'phone',
    label: { en: 'Phone', vi: 'Điện thoại' },
    value: '', // e.g. '0901 234 567'
    href: '' // e.g. 'tel:+84901234567'
  }
];

export const visibleChannels = (): Channel[] => channels.filter(c => c.href);

export const email = channels[0].value;

/** Numbers that can be checked on GitHub. Update them when they change. */
export const facts: Array<{ value: string; label: Text }> = [
  {
    value: '4',
    label: { en: 'platforms I have built for: web, iOS, Android, Windows', vi: 'nền tảng đã làm: web, iOS, Android, Windows' }
  },
  {
    value: '8,500+',
    label: { en: 'downloads of my Android and Windows apps (Dec 2026)', vi: 'lượt tải các app Android và Windows của tôi (12/2026)' }
  },
  {
    value: '2027',
    label: { en: 'expected graduation, Van Hien University', vi: 'dự kiến tốt nghiệp, Đại học Văn Hiến' }
  }
];
