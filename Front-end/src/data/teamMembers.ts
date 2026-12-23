// Course staff information categorized into specialized teams for Discrete Mathematics

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image?: string;
  focus?: string;
  badge?: string;
  telegram?: string;
  email?: string;
  gender?: 'male' | 'female';
}

export type TeamCategoryId =
  | 'professor'
  | 'hta'
  | 'recitation-tas'
  | 'homework-tas'
  | 'project-tas'
  | 'quiz-tas';

export interface TeamCategory {
  id: TeamCategoryId;
  label: string;
  description: string;
  members: TeamMember[];
}

export const teamCategories: TeamCategory[] = [
  {
    id: 'professor',
    label: 'Professor',
    description: 'Course instructor and academic lead.',
    members: [
      {
        id: 'prof-01',
        name: 'Dr. Tahaei',
        role: 'Professor',
        badge: 'Professor',
        email: 'tahaei@iust.ac.ir',
        telegram: '@tahaei14',
        gender: 'male',
        image: '/images/tas/Dr Tahaei.webp',
      },
    ],
  },
  {
    id: 'hta',
    label: 'Head Teaching Assistants',
    description: 'Coordinating the teaching assistant team and overall course logistics.',
    members: [
      {
        id: 'hta-01',
        name: 'Amir Jebbeli',
        role: 'HTA',
        badge: 'HTA',
        email: 'Amirjebbeli75@outlook.com',
        telegram: '@Amir_Jebbeli',
        gender: 'male',
        image: '/images/tas/Amir Jebbeli.webp',
      },
      {
        id: 'hta-02',
        name: 'Kasra Nouri',
        role: 'HTA',
        badge: 'HTA',
        email: 'kasra.nouri85@gmail.com',
        telegram: '@UnicornKN',
        gender: 'male',
        image: '/images/tas/Kasra Nouri.webp',
      },
    ],
  },
  {
    id: 'recitation-tas',
    label: 'Recitation Class TAs',
    description: 'Conducting weekly problem-solving tutorial sessions.',
    members: [
      {
        id: 'ta-17',
        name: 'Kian Sharifan',
        role: 'TA',
        badge: 'Recitation Head',
        telegram: '@kian_sharifan',
        gender: 'male',
      },
      {
        id: 'ta-09',
        name: 'Aida Shahriari',
        role: 'TA',
        badge: 'Recitation TA',
        email: 'aidashahriari65@gmail.com',
        telegram: '@Ida3141',
        gender: 'female',
      },
      {
        id: 'ta-19',
        name: 'Mehdi Vatanzadeh',
        role: 'TA',
        badge: 'Recitation TA',
        email: 'Mahdivatanzadeh898@gmail.com',
        telegram: '@Mehdi_vatanzadehh',
        gender: 'male',
        image: '/images/tas/Mehdi Vatanzadeh.webp',
      },
    ],
  },
  {
    id: 'homework-tas',
    label: 'Homework TAs',
    description: 'Designing and grading weekly homework assignments and problem sets.',
    members: [
      {
        id: 'ta-08',
        name: 'Elmira Bekiasai',
        role: 'TA',
        badge: 'HW Head',
        email: 'elmirabekiasai220@gmail.com',
        telegram: '@elmira85b',
        gender: 'female',
        image: '/images/tas/Elmira Bekiasai.webp',
      },
      {
        id: 'ta-03',
        name: 'Arash Amiri',
        role: 'TA',
        badge: 'Homework TA',
        email: 'arash.amiri1385@gmail.com',
        telegram: '@ArashNamNam',
        gender: 'male',
        image: '/images/tas/Arash Amiri.webp',
      },
      {
        id: 'ta-04',
        name: 'Erfan Taghizadeh',
        role: 'TA',
        badge: 'Homework TA',
        email: 'a.taghizadeh84.et@gmail.com',
        telegram: '@erfantaghizadeh',
        gender: 'male',
        image: '/images/tas/Erfan Taghizadeh.webp',
      },
      {
        id: 'ta-07',
        name: 'Mahdi Alighardashi',
        role: 'TA',
        badge: 'Homework TA',
        email: 'mahdialighardashi82@gmail.com',
        telegram: '@Mahdial82',
        gender: 'male',
        image: '/images/tas/Mahdi Alighardashi.webp',
      },
      {
        id: 'ta-15',
        name: 'Ghazal Dehghananzadeh',
        role: 'TA',
        badge: 'Homework TA',
        email: 'Ghazaldehghananzadeh@gmail.com',
        telegram: '@ghazal2119',
        gender: 'female',
        image: '/images/tas/Ghazal Dehghananzadeh.webp',
      },
      {
        id: 'ta-16',
        name: 'Shamim Yadegari',
        role: 'TA',
        badge: 'Homework TA',
        email: 'shamimyd782@gmail.com',
        telegram: '@shamimyd',
        gender: 'female',
      },
      {
        id: 'ta-14',
        name: 'Aylin Asgariasl',
        role: 'TA',
        badge: 'Homework TA',
        email: 'al.asgariasl@gmail.com',
        telegram: '@AylinAsg',
        gender: 'female',
      },
      {
        id: 'ta-20',
        name: 'Narges Shadabpour',
        role: 'TA',
        badge: 'Homework TA',
        email: 'nargesshadabpoor@gmail.com',
        telegram: '@nargess_sdr',
        gender: 'female',
        image: '/images/tas/Narges Shadabpour.webp',
      },
    ],
  },
  {
    id: 'project-tas',
    label: 'Project TAs',
    description: 'Guiding and evaluating practical programming and research projects.',
    members: [
      {
        id: 'ta-13',
        name: 'Mobina Hoshiaripour',
        role: 'TA',
        badge: 'Project Head',
        email: 'ma.hoshiar@gmail.com',
        telegram: '@mobinahhh',
        gender: 'female',
        image: '/images/tas/Mobina Hoshiaripour.webp',
      },
      {
        id: 'ta-01',
        name: 'Arta Danesh',
        role: 'TA',
        badge: 'Project TA',
        email: 'artadnsh@gmail.com',
        telegram: '@ArtA_Dnsh',
        gender: 'male',
        image: '/images/tas/Arta Danesh.webp',
      },
      {
        id: 'ta-02',
        name: 'Koosha Majlesi',
        role: 'TA',
        badge: 'Project TA',
        email: 'koosha.mj@gmail.com',
        telegram: '@kmajl84',
        gender: 'male',
        image: '/images/tas/Koosha Majlesi.webp',
      },
      {
        id: 'ta-10',
        name: 'Matina ParsaeiNia',
        role: 'TA',
        badge: 'Project TA',
        email: 'matinaparsaeeniam@gmail.com',
        gender: 'female',
        image: '/images/tas/Matina ParsaeiNia.webp',
      },
      {
        id: 'ta-18',
        name: 'Sadra Bakhshi',
        role: 'TA',
        badge: 'Project TA',
        email: 'bakhshisadra24@gmail.com',
        telegram: '@sadraast',
        gender: 'male',
        image: '/images/tas/Sadra Bakhshi.webp',
      },
    ],
  },
  {
    id: 'quiz-tas',
    label: 'Quiz TAs',
    description: 'Preparing, supervising, and grading weekly quizzes.',
    members: [
      {
        id: 'ta-06',
        name: 'Iliya Ebrahimi',
        role: 'TA',
        badge: 'Quiz Head',
        email: 'iliyaebrahimiwork1000@gmail.com',
        telegram: '@Iliya_Ebrahimi',
        gender: 'male',
        image: '/images/tas/Iliya Ebrahimi.webp',
      },
      {
        id: 'ta-05',
        name: 'Erfan Moradi',
        role: 'TA',
        badge: 'Quiz TA',
        email: 'erfanmoradi922@gmail.com',
        telegram: '@Er_NotFun',
        gender: 'male',
        image: '/images/tas/Erfan Moradi.webp',
      },
      {
        id: 'ta-12',
        name: 'Amirreza Moghimi',
        role: 'TA',
        badge: 'Quiz TA',
        email: 'amir06mgh@gmail.com',
        telegram: '@amiirs2',
        gender: 'male',
        image: '/images/tas/Amirreza Moghimi.webp',
      },
      {
        id: 'ta-11',
        name: 'Ramin Buzarpur',
        role: 'TA',
        badge: 'Quiz TA',
        email: 'raminbuzarpur@gmail.com',
        telegram: '@alien_hawk',
        gender: 'male',
        image: '/images/tas/Ramin Buzarpur.webp',
      },
    ],
  },
];

// Flat list of every member, in display order.
export const teamMembers = teamCategories.flatMap((cat) => cat.members);

/** Looks a member up by id (e.g. 'ta-01'). */
export function getTeamMember(id: string): TeamMember | undefined {
  return teamMembers.find((member) => member.id === id);
}

/** Members of one category (e.g. 'professor', 'hta'). */
export function getTeamMembersByCategory(categoryId: string): TeamMember[] {
  return teamCategories.find((category) => category.id === categoryId)?.members ?? [];
}

const normalizeName = (name: unknown) =>
  String(name ?? '').trim().replace(/\s+/g, ' ').toLowerCase();

/** Case/whitespace-insensitive lookup by display name. */
export function findTeamMemberByName(name: unknown): TeamMember | undefined {
  const target = normalizeName(name);
  return teamMembers.find((member) => normalizeName(member.name) === target);
}
