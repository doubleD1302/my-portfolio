import type { Text } from '../i18n';

export interface SkillGroup {
  title: Text;
  items: string[];
  /** Projects on this page where these were used, so a reader can check. */
  usedIn: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: { en: 'Languages', vi: 'Ngôn ngữ' },
    items: ['TypeScript', 'JavaScript', 'Python', 'Dart', 'Java', 'C#', 'PHP', 'Swift', 'SQL'],
    usedIn: ['MooDy', 'POS-GA', 'Gemini Project Studio', 'CZN-VH', 'Antigravity Auto Pilot', 'ShopTheThao', 'Hope']
  },
  {
    title: { en: 'Frontend', vi: 'Frontend' },
    items: ['React', 'Vite', 'Tailwind CSS', 'React Router', 'Recharts', 'HTML & CSS'],
    usedIn: ['MooDy', 'POS-GA', 'Gemini Project Studio']
  },
  {
    title: { en: 'Backend', vi: 'Backend' },
    items: ['Node.js', 'Express', 'REST APIs', 'JWT', 'Sequelize', 'Mongoose', 'discord.js'],
    usedIn: ['MooDy', 'Nhóm Bá Khí', 'ThienCobot', 'NoCoffe']
  },
  {
    title: { en: 'Databases', vi: 'Cơ sở dữ liệu' },
    items: ['MySQL', 'PostgreSQL', 'Supabase', 'MongoDB', 'Firebase'],
    usedIn: ['MooDy', 'Nhóm Bá Khí', 'POS-GA', 'NoCoffe']
  },
  {
    title: { en: 'Mobile & desktop', vi: 'Mobile & desktop' },
    items: ['Flutter', 'Android', 'Electron', 'SwiftUI', 'WPF (.NET 8)', 'PySide6'],
    usedIn: ['MooDy', 'Nhóm Bá Khí', 'Gemini Project Studio', 'Hope', 'CZN-VH']
  },
  {
    title: { en: 'Tools & deployment', vi: 'Công cụ & triển khai' },
    items: ['Git & GitHub', 'GitHub Actions', 'Docker', 'Vercel', 'Render', 'Node test runner', 'PyInstaller'],
    usedIn: ['MooDy', 'Nhóm Bá Khí', 'Gemini Project Studio', 'ShopTheThao']
  }
];
