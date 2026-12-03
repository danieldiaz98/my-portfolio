import { ContactLink } from '../models/contact-link.model';
import { ExperienceItem } from '../models/experience-item.model';
import { Interest } from '../models/interest.model';
import { Project } from '../models/project.model';
import { SkillGroup } from '../models/skill-group.model';

export const CONTACT_EMAIL = 'danieldiaz.g98@gmail.com';
export const CV_PATH = '/assets/CV_DanielDiaz.pdf';
export const GITHUB_URL = 'https://github.com/danieldiaz98';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/daniel-diazgarcia';

export const EXPERIENCE_ITEMS: readonly ExperienceItem[] = [
  {
    descriptionKey: 'EXPERIENCE.ASSOCIATE',
    dotColor: 'var(--color-terracotta-400)',
  },
  {
    descriptionKey: 'EXPERIENCE.INTERN',
    dotColor: 'var(--color-ochre-300)',
  },
];

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    titleKey: 'SKILLS.FRONTEND',
    lines: [
      {
        labelKey: 'SKILLS.LANGUAGES',
        items: ['HTML', 'CSS', 'TypeScript', 'JavaScript'],
      },
      {
        labelKey: 'SKILLS.FRAMEWORKS',
        items: ['Angular', 'React'],
      },
      {
        labelKey: 'SKILLS.STYLES',
        items: ['Tailwind CSS', 'Bootstrap'],
      },
    ],
  },
  {
    titleKey: 'SKILLS.BACKEND',
    lines: [
      {
        labelKey: 'SKILLS.LANGUAGES',
        items: ['C#', 'Java', 'Python'],
      },
      {
        labelKey: 'SKILLS.FRAMEWORKS',
        items: ['.NET', 'ASP.NET Core', 'Entity Framework Core', 'FastAPI'],
      },
      {
        labelKey: 'SKILLS.TESTING',
        items: ['NUnit', 'xUnit', 'NSubstitute'],
      },
    ],
  },
  {
    titleKey: 'SKILLS.DATABASES',
    chips: ['SQL Server', 'PostgreSQL', 'Firebase', 'Supabase'],
  },
  {
    titleKey: 'SKILLS.AI',
    chips: ['LangChain', 'LangSmith'],
  },
  {
    titleKey: 'SKILLS.DEVOPS',
    chips: ['Git', 'GitHub', 'Azure DevOps'],
  },
];

export const INTERESTS: readonly Interest[] = [
  { labelKey: 'ABOUT.INTERESTS.ITEMS.OCEAN', dotColor: 'var(--color-atlantic-400)' },
  { labelKey: 'ABOUT.INTERESTS.ITEMS.VOLCANO', dotColor: 'var(--color-terracotta-400)' },
  { labelKey: 'ABOUT.INTERESTS.ITEMS.ART', dotColor: 'var(--color-ochre-300)' },
  { labelKey: 'ABOUT.INTERESTS.ITEMS.OPEN_SOURCE', dotColor: 'var(--color-organic-400)' },
  { labelKey: 'ABOUT.INTERESTS.ITEMS.PHOTOGRAPHY', dotColor: 'var(--color-ochre-400)' },
  { labelKey: 'ABOUT.INTERESTS.ITEMS.TRAVEL', dotColor: 'var(--color-atlantic-500)' },
  { labelKey: 'ABOUT.INTERESTS.ITEMS.READING', dotColor: 'var(--color-organic-500)' },
  { labelKey: 'ABOUT.INTERESTS.ITEMS.MUSIC', dotColor: 'var(--color-terracotta-500)' },
];

export const CURRENTLY_ITEM_KEYS: readonly string[] = [
  'ABOUT.STACK.CURRENTLY_ITEMS.BUILDING',
  'ABOUT.STACK.CURRENTLY_ITEMS.LEARNING',
  'ABOUT.STACK.CURRENTLY_ITEMS.LOOKING',
];

export const CONTACT_LINKS: readonly ContactLink[] = [
  {
    labelKey: 'ABOUT.CONTACT.GITHUB',
    href: GITHUB_URL,
    icon: '/assets/github.png',
    external: true,
  },
  {
    labelKey: 'ABOUT.CONTACT.LINKEDIN',
    href: LINKEDIN_URL,
    icon: '/assets/linkedin.png',
    external: true,
  },
  {
    labelKey: 'ABOUT.CONTACT.EMAIL',
    href: `mailto:${CONTACT_EMAIL}`,
    icon: '/assets/mail.png',
    external: false,
  },
  {
    labelKey: 'ABOUT.CONTACT.CV',
    href: CV_PATH,
    external: false,
    download: true,
  },
];

export const PROJECTS: readonly Project[] = [
  {
    title: 'Portfolio Website',
    description: 'PROJECTS.ITEMS.PORTFOLIO.DESCRIPTION',
    technologies: ['Angular', 'TypeScript', 'Tailwind CSS'],
    githubUrl: 'https://github.com/danieldiaz98/my-portfolio',
  },
  {
    title: 'EcoFire API',
    description: 'PROJECTS.ITEMS.ECOFIRE.DESCRIPTION',
    technologies: ['Python', 'FastAPI', 'Pydantic', 'Pytest'],
    githubUrl: 'https://github.com/danieldiaz98/EcoFireApi',
  },
  {
    title: 'Waver',
    description: 'PROJECTS.ITEMS.WAVER.DESCRIPTION',
    technologies: ['React', 'Vite', 'Capacitor', 'Supabase', 'Google Maps API', 'Stormglass API'],
    githubUrl: 'https://github.com/danieldiaz98/Waver',
  },
  {
    title: 'DeliYou',
    description: 'PROJECTS.ITEMS.DELIYOU.DESCRIPTION',
    technologies: ['Kotlin', 'Android', 'Firebase Auth', 'Firestore', 'SQLite', 'Picasso'],
    githubUrl: 'https://github.com/danieldiaz98/DeliYou',
  },
];
