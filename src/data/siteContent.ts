/**
 * Static editorial content for the About page. Kept separate from
 * schoolData.ts so CMS-driven exports there stay untouched. Entries marked
 * TODO(confirm) need sign-off from the school office.
 */

export type StatItem = {
  value: string;
  label: string;
  icon: 'graduationCap' | 'users' | 'scale' | 'calendar';
};

// "34+ years" is derived from the school crest ("Estd 2049 B.S." = 1992 A.D.).
// TODO(confirm): the 500+ student count and 1:15 ratio are the rough figures
// suggested in QA — verify with the school office before treating as final.
export const SCHOOL_STATS: StatItem[] = [
  { value: '34+', label: 'Years serving Thaiba', icon: 'calendar' },
  { value: '500+', label: 'Students learning today', icon: 'users' },
  { value: '1 : 15', label: 'Student–teacher ratio', icon: 'scale' },
  { value: 'Nursery – 8', label: 'Grades offered', icon: 'graduationCap' },
];

export type AccreditationItem = {
  title: string;
  description: string;
  icon: 'bookOpen' | 'shieldCheck';
};

// TODO(confirm): PABSON / HISSAN memberships are intentionally left out until
// the school office confirms them — never publish unverified affiliations.
export const ACCREDITATION: AccreditationItem[] = [
  {
    title: 'National curriculum (NEB)',
    description:
      'Teaching follows Nepal’s National Curriculum Framework, with steady preparation toward the SEE examinations.',
    icon: 'bookOpen',
  },
  {
    title: 'Registered institution',
    description:
      'Recognised by the Ministry of Education, Nepal, and operated under Godawari Municipality, Lalitpur.',
    icon: 'shieldCheck',
  },
];

export type SuccessStory = {
  quote: string;
  author: string;
  context: string;
};

// TODO(confirm): placeholder testimonials — replace with consented, attributed
// stories from real Surachana families before launch.
export const SUCCESS_STORIES: SuccessStory[] = [
  {
    quote:
      'Our daughter walked in shy in Nursery and now volunteers to read aloud in front of her class. The teachers noticed her before we ever had to ask.',
    author: 'Parent of a Grade 4 student',
    context: 'Early Years → Primary',
  },
  {
    quote:
      'The foundation built here carried our son confidently into his next school. Teachers knew exactly where he needed stretching and where he needed patience.',
    author: 'Parent of a Class 8 graduate',
    context: 'Lower Secondary',
  },
  {
    quote:
      'It feels like a neighbourhood school in the best sense — we know the teachers, they know our child, and communication has always been direct and honest.',
    author: 'Parent of an Early Years student',
    context: 'Family partnership',
  },
];
