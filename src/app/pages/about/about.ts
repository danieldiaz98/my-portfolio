import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

interface AboutInterest {
  readonly labelKey: string;
  readonly dotColor: string;
}

interface AboutStackGroup {
  readonly labelKey: string;
  readonly items: readonly string[];
}

interface AboutLink {
  readonly labelKey: string;
  readonly href: string;
  readonly icon?: string;
  readonly external: boolean;
  readonly download?: boolean;
}

const INTERESTS: readonly AboutInterest[] = [
  { labelKey: 'ABOUT.INTERESTS.ITEMS.OCEAN', dotColor: 'var(--color-atlantic-400)' },
  { labelKey: 'ABOUT.INTERESTS.ITEMS.VOLCANO', dotColor: 'var(--color-terracotta-400)' },
  { labelKey: 'ABOUT.INTERESTS.ITEMS.ART', dotColor: 'var(--color-ochre-300)' },
  { labelKey: 'ABOUT.INTERESTS.ITEMS.OPEN_SOURCE', dotColor: 'var(--color-organic-400)' },
  { labelKey: 'ABOUT.INTERESTS.ITEMS.PHOTOGRAPHY', dotColor: 'var(--color-ochre-400)' },
  { labelKey: 'ABOUT.INTERESTS.ITEMS.TRAVEL', dotColor: 'var(--color-atlantic-500)' },
  { labelKey: 'ABOUT.INTERESTS.ITEMS.READING', dotColor: 'var(--color-organic-500)' },
  { labelKey: 'ABOUT.INTERESTS.ITEMS.MUSIC', dotColor: 'var(--color-terracotta-500)' },
];

const STACK_GROUPS: readonly AboutStackGroup[] = [
  {
    labelKey: 'ABOUT.STACK.GROUPS.FRONTEND',
    items: ['Angular', 'TypeScript', 'Tailwind CSS'],
  },
  {
    labelKey: 'ABOUT.STACK.GROUPS.BACKEND',
    items: ['C#', '.NET', 'FastAPI'],
  },
  {
    labelKey: 'ABOUT.STACK.GROUPS.DATA',
    items: ['SQL Server', 'PostgreSQL', 'Supabase'],
  },
];

const CURRENTLY_KEYS: readonly string[] = [
  'ABOUT.STACK.CURRENTLY_ITEMS.BUILDING',
  'ABOUT.STACK.CURRENTLY_ITEMS.LEARNING',
  'ABOUT.STACK.CURRENTLY_ITEMS.LOOKING',
];

const CONTACT_LINKS: readonly AboutLink[] = [
  {
    labelKey: 'ABOUT.CONTACT.GITHUB',
    href: 'https://github.com/danieldiaz98',
    icon: '/assets/github.png',
    external: true,
  },
  {
    labelKey: 'ABOUT.CONTACT.LINKEDIN',
    href: 'https://www.linkedin.com/in/daniel-diazgarcia',
    icon: '/assets/linkedin.png',
    external: true,
  },
  {
    labelKey: 'ABOUT.CONTACT.EMAIL',
    href: 'mailto:danieldiaz.g98@gmail.com',
    icon: '/assets/mail.png',
    external: false,
  },
  {
    labelKey: 'ABOUT.CONTACT.CV',
    href: '/assets/CV_DanielDiaz.pdf',
    external: false,
    download: true,
  },
];

@Component({
  selector: 'app-about',
  imports: [TranslatePipe],
  styleUrl: './about.css',
  templateUrl: './about.html',
})
export class About {
  protected readonly interests = INTERESTS;
  protected readonly stackGroups = STACK_GROUPS;
  protected readonly currently = CURRENTLY_KEYS;
  protected readonly contactLinks = CONTACT_LINKS;
}
