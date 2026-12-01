import type { Text } from '../i18n';

export interface SkillGroup {
  title: Text;
  items: string[];
  /** Project names where these were used, so a reader can check. */
  usedIn: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: { en: 'Languages', vi: 'Ngôn ngữ' },
    items: ['TypeScript', 'JavaScript', 'Python', 'Dart', 'Java', 'C#', 'PHP', 'SQL', 'Swift', 'Kotlin'],
    usedIn: ['MooDy', 'POS-GA', 'Stella Sora Việt Hóa', 'CZN-VH', 'Antigravity Auto Pilot', 'Hope']
  },
  {
    title: { en: 'Frontend', vi: 'Frontend' },
    items: ['React', 'Vite', 'Tailwind CSS', 'HTML & CSS', 'React Router', 'Recharts', 'Bootstrap', 'Phaser'],
    usedIn: ['MooDy', 'POS-GA', 'SS-Trans', 'Blooming Home']
  },
  {
    title: { en: 'Backend', vi: 'Backend' },
    items: ['Node.js', 'Express', 'REST APIs', 'JWT', 'Sequelize', 'Mongoose', 'PHP MVC + PDO', 'discord.js'],
    usedIn: ['MooDy', 'Nhóm Bá Khí', 'ThienCobot', 'ShopTheThao', 'NoCoffe']
  },
  {
    title: { en: 'Databases', vi: 'Cơ sở dữ liệu' },
    items: ['MySQL', 'PostgreSQL', 'Supabase', 'MongoDB', 'SQLite', 'Firebase'],
    usedIn: ['MooDy', 'Nhóm Bá Khí', 'POS-GA', 'NoCoffe', 'ThienCobot']
  },
  {
    title: { en: 'Mobile & desktop', vi: 'Mobile & desktop' },
    items: ['Flutter', 'Android', 'SwiftUI', 'Electron', 'WPF (.NET 8)', 'PySide6'],
    usedIn: ['MooDy', 'Nhóm Bá Khí', 'Hope', 'Gemini Project Studio', 'Stella Sora Việt Hóa']
  },
  {
    title: { en: 'Tools & deployment', vi: 'Công cụ & triển khai' },
    items: ['Git & GitHub', 'GitHub Actions', 'Docker', 'Vercel', 'Render', 'Vitest', 'Playwright', 'PyInstaller'],
    usedIn: ['MooDy', 'Stella Sora Việt Hóa', 'ShopTheThao', 'Blooming Home']
  }
];
