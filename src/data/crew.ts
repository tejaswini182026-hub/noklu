export type CrewCardTheme =
  | 'cream-magenta'
  | 'blush-burgundy'
  | 'cream-marigold'
  | 'blush-magenta';

export type CrewDoodleType = 'lotus' | 'crown' | 'bolt' | 'plane';

export interface CrewMember {
  id: string;
  name: string;
  role: string;
  /** Replace null with a real supplied photograph path (e.g. '/assets/crew/dyumna.jpg') */
  photo: string | null;
  photoAlt: string;
  /** Replace with each member's short funny personality description */
  bio: string;
  initials: string;
  theme: CrewCardTheme;
  accentDoodle: CrewDoodleType;
  tiltClass: string;
}

/**
 * Editable crew roster. Add more objects here to automatically render new cards.
 */
export const CREW_MEMBERS: CrewMember[] = [
  {
    id: 'dyumna',
    name: 'DYUMNA',
    role: 'The Founder',
    photo: '/assets/aistudio/image_9263a63c.png',
    photoAlt: 'Photograph of Dyumna',
    bio: '[Short funny bio here]',
    initials: 'D',
    theme: 'cream-magenta',
    accentDoodle: 'lotus',
    tiltClass: 'lg:-rotate-[1.2deg]',
  },
  {
    id: 'atharva',
    name: 'ATHARVA',
    role: 'The Supreme Leader',
    photo: '/assets/aistudio/image_0b188992.png',
    photoAlt: 'Photograph of Atharva',
    bio: '[Short funny bio here]',
    initials: 'A',
    theme: 'blush-burgundy',
    accentDoodle: 'crown',
    tiltClass: 'lg:rotate-[1.2deg]',
  },
  {
    id: 'aryan',
    name: 'ARYAN',
    role: 'To be added',
    photo: '/assets/aistudio/image_a4a17801.png',
    photoAlt: 'Photograph of Aryan',
    bio: '[Short funny bio here]',
    initials: 'A',
    theme: 'cream-marigold',
    accentDoodle: 'bolt',
    tiltClass: 'lg:-rotate-[0.9deg]',
  },
  {
    id: 'madhav',
    name: 'MADHAV',
    role: 'To be added',
    photo: '/assets/aistudio/image_d3aa1ff8.png',
    photoAlt: 'Photograph of Madhav',
    bio: '[Short funny bio here]',
    initials: 'M',
    theme: 'blush-magenta',
    accentDoodle: 'plane',
    tiltClass: 'lg:rotate-[1deg]',
  },
];
