export interface CourseLink {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  type: 'telegram' | 'chat' | 'bale' | 'quera';
}

export const courseLinks: CourseLink[] = [
  {
    id: 'telegram-channel',
    title: 'Telegram Channel',
    subtitle: '@DM4051',
    url: 'https://t.me/DM4051',
    type: 'telegram',
  },
  {
    id: 'telegram-discussion',
    title: 'Discussion Group',
    subtitle: '@DiscreteMath4051',
    url: 'https://t.me/DiscreteMath4051',
    type: 'chat',
  },
  {
    id: 'bale-channel',
    title: 'Bale Channel',
    subtitle: '@Dm4051',
    url: 'https://web.bale.ai/chat?uid=4697832809',
    type: 'bale',
  },
  {
    id: 'quera-course',
    title: 'Quera Platform',
    subtitle: 'Homework Submissions',
    url: 'https://quera.org/course/add_to_course/course/29129',
    type: 'quera',
  },
];
