import { ExternalLink } from '../components/ExternalLink';
import { GitHubIcon } from '../components/icons/GitHubIcon';
import { InstagramIcon } from '../components/icons/InstagramIcon';
import { XIcon } from '../components/icons/XIcon';
import { LinkedInIcon } from '../components/icons/LinkedInIcon';
import { ThreadsIcon } from '../components/icons/ThreadsIcon';
import { TikTokIcon } from '../components/icons/TikTokIcon';
import { YouTubeIcon } from '../components/icons/YouTubeIcon';
import MyWebsite from '../images/logos/mywebsite.png';
import ServerLogo from '../images/logos/server.png';
import RahmaniLogo from '../images/logos/rahmani.svg';
import AxiomDigitalLogo from '../images/logos/axiom-digital-logo.png';
import AlefbeLogo from '../images/logos/alefbe.png';
import EconoSiftLogo from '../images/logos/econosift.png';
import NihongoPathLogo from '../images/logos/nihongo-path.svg';
import CraftyOSLogo from '../images/logos/craftyos.svg';
import EconoSimLogo from '../images/logos/econosim.svg';
import RunwayLogo from '../images/logos/runway.svg';
import ValuationModelsLogo from '../images/logos/valuation-models.svg';
import DeskSeekLogo from '../images/logos/deskseek.png';
import StudyBooksLogo from '../images/logos/study-books.svg';
import { ProjectCategory } from '../lib/projects';
import { education, experience } from './resume';

export const Name = 'Danel Rahmani';

export const About = (
  <>
    I study International Business at the University of Groningen and am spending this year at
    Waseda University in Tokyo, where I focus on finance and economics. I have kept the books of
    my family&apos;s atelier since 2020, and I founded{' '}
    <ExternalLink href="https://axiomdigital.nl">Axiom Digital</ExternalLink>. I am looking for a
    summer 2027 internship in corporate finance, M&amp;A or asset management.
  </>
);

export const AboutExtended = `I study International Business at the University of Groningen, founded Axiom Digital, and grew up in my family's tailoring atelier. This site is where those threads meet: my work, my writing, and the photos I take along the way.`;

export const AxiomDigital = {
  name: 'Axiom Digital',
  tagline: 'AI integration and digital transformation for businesses.',
  description:
    'My digital agency. I help businesses figure out where AI and automation actually pay off, then build and deliver it.',
  href: 'https://axiomdigital.nl',
  label: 'axiomdigital.nl',
  logo: AxiomDigitalLogo,
} as const;

// The Danel Explains channels, kept apart from the personal profiles in SocialMedia
// so the two Instagram accounts are never confused.
export const DanelExplains = [
  { name: 'YouTube', link: 'https://www.youtube.com/@DanelExplains', icon: YouTubeIcon },
  { name: 'Instagram', link: 'https://www.instagram.com/danelexplains', icon: InstagramIcon },
  { name: 'TikTok', link: 'https://www.tiktok.com/@danelexplains', icon: TikTokIcon },
] as const;

export type Project = {
  title: string;
  category: ProjectCategory;
  techStack: string[];
  description: string;
  logo: any;
  links?: {
    label: string;
    href: string;
    /** Brand icon; GitHub links get theirs automatically. */
    icon?: React.ComponentType<{ className?: string }>;
  }[];
};

export const MyCurrentProjects: Project[] = [
  {
    title: 'Axiom Digital',
    category: 'business',
    techStack: ['Business', 'AI', 'Digital Transformation', 'Consulting'],
    description: 'My own digital agency focused on AI integration and digital transformation for businesses.',
    logo: AxiomDigitalLogo,
    links: [{ label: 'axiomdigital.nl', href: 'https://axiomdigital.nl' }],
  },
  {
    title: 'Study Books',
    category: 'business',
    techStack: ['JavaScript', 'Markdown', 'KaTeX', 'CSS'],
    description:
      'A free library of the study books I write for my International Business courses, from finance and macroeconomics to statistics and law. Read them one chapter at a time or download the PDFs.',
    logo: StudyBooksLogo,
    links: [
      { label: 'books.danelrahmani.com', href: 'https://books.danelrahmani.com' },
      ...DanelExplains.map(({ name, link, icon }) => ({ label: name, href: link, icon })),
    ],
  },
  {
    title: 'EconoSift',
    category: 'finance',
    techStack: ['Python', 'FastAPI', 'Next.js', 'Tauri', 'Docker'],
    description:
      'An open-source, self-hosted research workbench for macroeconomics and financial markets: global macro data, quant research, and portfolio and risk tools, with optional AI summaries.',
    logo: EconoSiftLogo,
    links: [{ label: 'GitHub Repository', href: 'https://github.com/DanelRahmani/econosift' }],
  },
  {
    title: 'EconoSim',
    category: 'finance',
    techStack: ['Next.js', 'React', 'TypeScript', 'Recharts', 'KaTeX'],
    description:
      'A browser-based economics simulator: 21 textbook models, from Solow and IS-LM to Mundell-Fleming and game theory, with shocks, time paths and the exact step-by-step working behind every figure.',
    logo: EconoSimLogo,
    links: [
      { label: 'econosim.danelrahmani.com', href: 'https://econosim.danelrahmani.com' },
      { label: 'GitHub Repository', href: 'https://github.com/DanelRahmani/EconoSim' },
    ],
  },
  {
    title: 'Valuation Models',
    category: 'finance',
    techStack: ['Next.js', 'React', 'TypeScript', 'SEC EDGAR', 'Excel'],
    description:
      'Eight valuation models for every S&P 500 company, built from SEC filings: DCF, APV, residual income, dividend models, multiples and a reverse DCF. Every formula is visible and the whole model exports to Excel.',
    logo: ValuationModelsLogo,
    links: [
      { label: 'valuation.danelrahmani.com', href: 'https://valuation.danelrahmani.com' },
      { label: 'GitHub Repository', href: 'https://github.com/DanelRahmani/valuation-models' },
    ],
  },
  {
    title: 'Alefbe',
    category: 'languages',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    description:
      'An example-first course in Iranian Persian, explained in English: structured lessons plus a script trainer with spaced repetition.',
    logo: AlefbeLogo,
    links: [
      { label: 'alefbe.study', href: 'https://alefbe.study' },
      { label: 'GitHub Repository', href: 'https://github.com/DanelRahmani/alefbe' },
    ],
  },
  {
    title: 'Nihongo Path',
    category: 'languages',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    description:
      'A Japanese study app: hiragana and katakana with a spaced-repetition drill, plus 62 lessons on particles, grammar, conjugation and conversation.',
    logo: NihongoPathLogo,
    links: [
      { label: 'japanese.danelrahmani.com', href: 'https://japanese.danelrahmani.com' },
      { label: 'GitHub Repository', href: 'https://github.com/DanelRahmani/nihongo-path' },
    ],
  },
  {
    title: 'Runway',
    category: 'finance',
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'IndexedDB'],
    description:
      'A private, browser-local cash-flow forecaster for freelancers, students and small businesses: a day-by-day balance projection that shows when the cash runs out and what changes if one assumption does.',
    logo: RunwayLogo,
    links: [
      { label: 'runway.danelrahmani.com', href: 'https://runway.danelrahmani.com' },
      { label: 'GitHub Repository', href: 'https://github.com/DanelRahmani/runway' },
    ],
  },
  {
    title: 'DeskSeek',
    category: 'tools',
    techStack: ['Tauri', 'Rust', 'React', 'TypeScript'],
    description:
      'A lightweight desktop client for DeepSeek and any OpenAI- or Anthropic-compatible endpoint: streaming chat with a persistent memory profile, plus a coding agent that works inside a folder you trust. API keys stay in the OS keychain.',
    logo: DeskSeekLogo,
    links: [{ label: 'GitHub Repository', href: 'https://github.com/DanelRahmani/deskseek' }],
  },
  {
    title: 'CraftyOS',
    category: 'tools',
    techStack: ['Go', 'Svelte', 'TypeScript', 'Linux'],
    description:
      'Turns any spare PC into a Minecraft hosting appliance: a self-hosted server manager with a web panel, automatic Java, backups to the cloud and remote access.',
    logo: CraftyOSLogo,
    links: [{ label: 'GitHub Repository', href: 'https://github.com/DanelRahmani/craftyos' }],
  },
  {
    title: 'My personal website',
    category: 'tools',
    techStack: ['NodeJS', 'React', 'TypeScript','Notion','DNS management'],
    description: 'My personal website on the internet.',
    logo: MyWebsite,
    links: [{ label: 'GitHub Repository', href: 'https://github.com/DanelRahmani/danelrahmani.com' }],
  },
];

export const MyPastProjects: Project[] = [
  {
    title: 'Personal Minecraft Server',
    category: 'tools',
    techStack: ['Docker', 'Bash', 'Network Administration', 'Linux'],
    description: 'Past Project',
    logo: ServerLogo,
//    link: {
//      label: 'No Longer Available',
//      href: '-',
//    },
  },
];

export const SocialMedia = [
  { name: 'Twitter', link: 'https://twitter.com/DanelRahmani', icon: XIcon },
  { name: 'Instagram', link: 'https://www.instagram.com/danelrahmani/', icon: InstagramIcon },
  { name: 'Threads', link: 'https://www.threads.net/@danelrahmani', icon: ThreadsIcon },
  { name: 'Github', link: 'https://github.com/danelrahmani', icon: GitHubIcon },
  { name: 'LinkedIn', link: 'https://www.linkedin.com/in/danelrahmani', icon: LinkedInIcon },
] as const;

// The start-page ledger cards are derived from the résumé data so the two
// can never disagree. Logos live here because resume.ts stays image-free.
const WorkLogos: Record<string, any> = {
  'axiom-digital': AxiomDigitalLogo,
  atelier: RahmaniLogo,
};

export const Work = experience.map((role) => ({
  company: role.title,
  title: role.subtitle,
  logo: WorkLogos[role.id],
  start: role.start,
  end: role.end,
}));

type EducationEntry = {
  school: string;
  degree: string;
  start: string;
  end: string;
  distinction?: string;
};

export const Education: readonly EducationEntry[] = education.map((entry) => ({
  school: entry.title,
  degree: entry.subtitle,
  start: entry.start,
  end: entry.end,
  distinction: entry.note,
}));

export const CompaniesLinks = [
  {
    name: 'Axiom Digital',
    link: 'https://axiomdigital.nl',
  },
  {
    name: "Rahmani's Gordijn Kledingatelier",
    link: 'https://top-atelier.com/',
  },
] as const;

export const Books = [
    {
    name: 'Les Miserables',
    link: 'https://www.goodreads.com/book/show/24280.Les_Mis_rables/',
  },
    {
    name: '1984',
    link: 'https://www.goodreads.com/book/show/40961427-1984/',
  },
  {
    name: 'The Kite Runner',
    link: 'https://www.goodreads.com/book/show/17165596-the-kite-runner/',
  },
  {
    name: 'The Hunger Games',
    link: 'https://www.goodreads.com/book/show/2767052-the-hunger-games/',
  },
  {
    name: 'The Maze Runner',
    link: 'https://www.goodreads.com/book/show/6186357-the-maze-runner/',
  },
] as const;

export const Music = [
  {
    name: 'Your Lie in April',
    link: 'https://www.imdb.com/title/tt3895150/',
  },
] as const;


export const Series = [
  {
    name: 'Your Lie in April',
    link: 'https://www.imdb.com/title/tt3895150/',
  },
  {
    name: 'Neon Genesis Evangelion',
    link: 'https://www.imdb.com/title/tt0112159/',
  },
  {
    name: 'Steins;Gate',
    link: 'https://www.imdb.com/title/tt1910272/',
  },
  {
    name: 'A Silent Voice',
    link: 'https://www.imdb.com/title/tt5323662/',
  },
  {
    name: 'Death Note',
    link: 'https://www.imdb.com/title/tt0877057/',
  },
] as const;
