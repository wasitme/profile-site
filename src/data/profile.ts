export const profile = {
  name: 'Wasinee Sreepradid',
  shortName: 'Wasinee',
  role: 'Senior Frontend Engineer',
  location: 'Bangkok, Thailand',
  tagline:
    'Frontend engineer with 8+ years of experience building and shipping React, Next.js and TypeScript products for e-commerce and content platforms.',
  about: [
    'I work closely with designers, backend engineers and product owners to turn business requirements into clear technical plans, and I own features from scoping through release.',
    "I'm comfortable extending into Node.js and backend work, and I'm growing into a full-stack role, using an AI-assisted workflow (Claude Code, Kiro CLI) to bridge the gap and speed up delivery on both ends of the stack.",
    'I care about raising the team’s quality bar through code review, reusable component systems and mentoring, without cutting corners on code quality.',
  ],
  email: 'wasinee.s.wad@gmail.com',
  socials: [{ label: 'GitHub', href: 'https://github.com/wasitme' }],
};

export const skills: { group: string; items: string[] }[] = [
  {
    group: 'Frontend',
    items: [
      'React', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS',
      'Redux / Redux Toolkit', 'Redux-Saga', 'GraphQL', 'Apollo Client', 'TanStack Query', 'Core Web Vitals',
    ],
  },
  { group: 'Testing', items: ['Jest', 'React Testing Library', 'MSW', 'Detox'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'Docker', 'CI/CD', 'Figma', 'Claude Code', 'Kiro CLI', 'Agile'] },
  { group: 'Collaboration', items: ['Code review', 'Mentoring', 'Requirement analysis', 'Cross-functional work'] },
];

export type Experience = {
  company: string;
  role: string;
  start: string;
  end: string;
  summary: string;
  highlights: string[];
};

export const experience: Experience[] = [
  {
    company: 'The Able by Kingpower',
    role: 'Senior Frontend Engineer',
    start: 'Dec 2019',
    end: 'Present',
    summary:
      'Architect and maintain scalable e-commerce and content-driven web applications with React, Next.js, TypeScript, Redux and GraphQL.',
    highlights: [
      'Improved Core Web Vitals by optimizing rendering, image delivery and bundle size: LCP from 4.6s to 2.3s and Lighthouse score from 52 to 91.',
      'Integrated features with GraphQL APIs via Apollo Client, covering data fetching, caching, loading states and error handling.',
      'Refactored legacy components and introduced shared, reusable logic.',
      'Built Roundtable, an internal platform for employees to send ideas and feedback to HR (Next.js 16, React 19, GraphQL, NextAuth).',
      'Built the frontend of an event registration system with multi-step flows, validation and QR check-in.',
      'Brought AI-assisted coding (Claude Code, Kiro CLI) into the daily workflow while keeping code quality high.',
    ],
  },
  {
    company: 'Scale360',
    role: 'Frontend Developer',
    start: 'Jan 2018',
    end: 'Dec 2019',
    summary: 'Developed features for React Native marketplace mobile apps, using Redux for state management.',
    highlights: [
      'Designed test scenarios with senior engineers and implemented automated end-to-end tests with Detox, improving release confidence and reducing regressions.',
    ],
  },
  {
    company: 'e-Synergy Thailand',
    role: 'System Developer',
    start: 'Jun 2016',
    end: 'Dec 2017',
    summary: 'Developed and maintained web and Windows desktop applications for clients using .NET C# and SQL Server.',
    highlights: [],
  },
];

export const education = {
  school: 'Thammasat University',
  degree: "Bachelor's Degree in Computer Engineering",
  years: '2012 – 2016',
};
