// ⚠️ PLACEHOLDER CONTENT — replace everything in this file with your real details.
export const profile = {
  name: 'Your Name',
  role: 'Software Developer',
  location: 'Bangkok, Thailand',
  tagline: 'PLACEHOLDER: one sentence about what you do and what you care about.',
  about: [
    'PLACEHOLDER: a short paragraph introducing yourself, your background and what you are working on now.',
    'PLACEHOLDER: a second paragraph about your interests, values, or what kind of work you are looking for.',
  ],
  email: 'you@example.com',
  socials: [
    { label: 'GitHub', href: 'https://github.com/wasitme' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-handle' },
  ],
};

export type Experience = {
  company: string;
  role: string;
  start: string;
  end: string;
  summary: string;
  highlights: string[];
};

// ⚠️ PLACEHOLDER CONTENT
export const experience: Experience[] = [
  {
    company: 'Example Company',
    role: 'Senior Developer',
    start: '2023',
    end: 'Present',
    summary: 'PLACEHOLDER: what the team does and your role in it.',
    highlights: ['PLACEHOLDER achievement with a measurable result', 'PLACEHOLDER achievement'],
  },
  {
    company: 'Another Company',
    role: 'Developer',
    start: '2020',
    end: '2023',
    summary: 'PLACEHOLDER: what you built here.',
    highlights: ['PLACEHOLDER achievement', 'PLACEHOLDER achievement'],
  },
];
