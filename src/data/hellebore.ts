// Hellebore v0.3: the class grid and the five races.
// Races follow the Core Book v0.3 as the website redesign canvas prints them (Races.dc.html).

export const ATTRIBUTES = ['Might', 'Agility', 'Mind', 'Will'] as const;
export type Attribute = (typeof ATTRIBUTES)[number];

/** The twenty classes by primary attribute, in role order: tank, damage, control, support, summoner. */
export const CLASS_GRID: Record<Attribute, string[]> = {
  Might: ['knight', 'warrior', 'brawler', 'warcaller', 'druid'],
  Agility: ['duelist', 'rogue', 'trickster', 'scout', 'puppeteer'],
  Mind: ['guardian', 'engineer', 'hunter', 'alchemist', 'conjurer'],
  Will: ['paladin', 'warlock', 'witch', 'bard', 'invoker'],
};

export const CLASS_NAMES: Record<string, string> = {
  knight: 'Knight',
  warrior: 'Warrior',
  brawler: 'Brawler',
  warcaller: 'Warcaller',
  druid: 'Druid',
  duelist: 'Duelist',
  rogue: 'Rogue',
  trickster: 'Trickster',
  scout: 'Scout',
  puppeteer: 'Puppeteer',
  guardian: 'Guardian',
  engineer: 'Engineer',
  hunter: 'Hunter',
  alchemist: 'Alchemist',
  conjurer: 'Conjurer',
  paladin: 'Paladin',
  warlock: 'Warlock',
  witch: 'Witch',
  bard: 'Bard',
  invoker: 'Invoker',
};

/** Each class's icon: an SVG path on a 20 × 20 grid, as the classes page draws it. */
export const CLASS_ICONS: Record<string, string> = {
  knight: 'M4.5 4.5 C6 3 14 3 15.5 4.5 V15 L13 17.5 H7 L4.5 15 Z M6 9 H9 M11 9 H14 M10 3.5 V17.5 M12.5 12 H13.5 M12.5 14.5 H13.5',
  warrior: 'M10 2.5 V18 M10 4 C12.5 4 14.5 3.3 17 2.5 C16.3 6.5 16.3 9.5 17 13 C14.5 11.2 12.5 10.2 10 10.2 M10 4 C7.5 4 5.5 3.3 3 2.5 C3.7 6.5 3.7 9.5 3 13 C5.5 11.2 7.5 10.2 10 10.2',
  brawler: 'M4 9 C4 6 7 6 7 9 C7 6 10 6 10 9 C10 6 13 6 13 9 C13 6 16 6 16 9 V13 C16 16.5 13.5 18 10 18 C6.5 18 4 16.5 4 13 Z M4 11.5 H10.5 C12 11.5 12.5 13 11.5 14',
  warcaller: 'M5 2.5 V18 M5 3.5 H16.5 L13.5 7.5 L16.5 11.5 H5',
  druid: 'M10 18 V11 M10 11 C7 11 5 9 5 5 M5 8 L2.5 6 M5 5 L4 2.5 M10 11 C13 11 15 9 15 5 M15 8 L17.5 6 M15 5 L16 2.5 M7.5 10.5 L6 13 M12.5 10.5 L14 13',
  duelist: 'M10 2 V12.5 M5.5 12.5 C5.5 16 14.5 16 14.5 12.5 Z M10 15.2 V18 M8 18 H12',
  rogue: 'M14.5 2.5 C9 5 6.5 9 7 12.5 L9.5 13 C10 9 12 5.5 14.5 2.5 Z M5 12 L11.5 13.5 M8.2 13.2 L7.2 16.8 M7.6 18.1 A1 1 0 1 1 6.8 16.8 A1 1 0 1 1 7.6 18.1 Z',
  trickster: 'M4 15 H16 V17.5 H4 Z M5 15 C5 7 1 5 2 10 M15 15 C15 7 19 5 18 10 M8 15 C8 9 9 5.5 10 3 C11 5.5 12 9 12 15 M3.2 11.3 A1.2 1.2 0 1 1 0.8 11.3 A1.2 1.2 0 1 1 3.2 11.3 Z M19.2 11.3 A1.2 1.2 0 1 1 16.8 11.3 A1.2 1.2 0 1 1 19.2 11.3 Z M11.2 2 A1.2 1.2 0 1 1 8.8 2 A1.2 1.2 0 1 1 11.2 2 Z',
  scout: 'M1.87 12.69 L5.50 11.00 L6.34 12.81 L2.72 14.50 Z M5.08 10.09 L9.61 7.98 L11.30 11.60 L6.77 13.71 Z M9.10 6.89 L14.54 4.35 L17.24 10.15 L11.81 12.69 Z M14.20 3.63 L15.56 2.99 L18.94 10.24 L17.58 10.88 Z',
  puppeteer: 'M4.5 3 H15.5 M10 1.5 V5.5 M4.5 3 V9 M15.5 3 V9 M10 5.5 V7.7 M11.3 9 A1.3 1.3 0 1 1 8.7 9 A1.3 1.3 0 1 1 11.3 9 Z M4.5 9 L10 11.5 L15.5 9 M10 10.3 V14 M10 14 L7.5 18 M10 14 L12.5 18',
  guardian: 'M4 18 V7 H6 V4 H8.5 V7 H11.5 V4 H14 V7 H16 V18 Z M8.5 18 V14 C8.5 12.3 11.5 12.3 11.5 14 V18',
  engineer: 'M17.64 8.45 L17.64 11.55 L15.51 11.82 L14.47 13.69 L16.50 14.31 L14.31 16.50 L12.60 15.18 L10.55 15.77 L11.55 17.64 L8.45 17.64 L8.18 15.51 L6.31 14.47 L5.69 16.50 L3.50 14.31 L4.82 12.60 L4.23 10.55 L2.36 11.55 L2.36 8.45 L4.49 8.18 L5.53 6.31 L3.50 5.69 L5.69 3.50 L7.40 4.82 L9.45 4.23 L8.45 2.36 L11.55 2.36 L11.82 4.49 L13.69 5.53 L14.31 3.50 L16.50 5.69 L15.18 7.40 L15.77 9.45 Z M12.5 10 A2.5 2.5 0 1 1 7.5 10 A2.5 2.5 0 1 1 12.5 10 Z',
  hunter: 'M5.5 2.5 C12.5 5 12.5 15 5.5 17.5 M5.5 2.5 V17.5 M2.5 10 H17.5 M15 7.5 L17.5 10 L15 12.5',
  alchemist: 'M7.5 2.5 H12.5 M8.5 2.5 V7 C5.5 8 4 10.5 4 13 C4 16 6.5 18 10 18 C13.5 18 16 16 16 13 C16 10.5 14.5 8 11.5 7 V2.5 M4.5 12 H15.5',
  conjurer: 'M17.5 10 A7.5 7.5 0 1 1 2.5 10 A7.5 7.5 0 1 1 17.5 10 Z M10 3.5 L15.6 13.2 H4.4 Z',
  paladin: 'M13.5 10 A3.5 3.5 0 1 1 6.5 10 A3.5 3.5 0 1 1 13.5 10 Z M15.50 10.00 L18.00 10.00 M13.89 13.89 L14.95 14.95 M10.00 15.50 L10.00 18.00 M6.11 13.89 L5.05 14.95 M4.50 10.00 L2.00 10.00 M6.11 6.11 L5.05 5.05 M10.00 4.50 L10.00 2.00 M13.89 6.11 L14.95 5.05',
  warlock: 'M2 10 C5 5 15 5 18 10 C15 15 5 15 2 10 Z M10 6.5 C11.6 8.5 11.6 11.5 10 13.5 C8.4 11.5 8.4 8.5 10 6.5 Z',
  witch: 'M2.5 16.5 H17.5 M5 16.5 C6.5 11 8 6 14 2.5 C12.5 6 13 11 15 16.5 M6 13.5 H14',
  bard: 'M7 17 C3 15 2.5 9 5 6 C6 4.8 5.6 3.2 4 2.5 M13 17 C17 15 17.5 9 15 6 C14 4.8 14.4 3.2 16 2.5 M7 17 C8.5 18.3 11.5 18.3 13 17 M4.6 5.5 H15.4 M8.5 5.5 L9.2 15.5 M10 5.5 V15.5 M11.5 5.5 L10.8 15.5 M8.5 15.5 H11.5',
  invoker: 'M12.5 4.5 A2.5 2.5 0 1 1 7.5 4.5 A2.5 2.5 0 1 1 12.5 4.5 Z M3.5 18 V12 C3.5 9 6.5 8 10 8 C13.5 8 16.5 9 16.5 12 V18 M11.3 12 A1.3 1.3 0 1 1 8.7 12 A1.3 1.3 0 1 1 11.3 12 Z M7.5 18 C7.5 15.3 8.5 14 10 14 C11.5 14 12.5 15.3 12.5 18',
};

export interface Race {
  slug: string;
  name: string;
  description: string;
  /** Attribute modifiers. Human has none: they add +1 to any one score. */
  mods: Record<Attribute, number>;
  anyOne?: boolean;
  hp: number;
  trainings: number;
  traits: { name: string; text: string }[];
  /** The attributes this race raises: it suits classes with those primary attributes. Empty for any class. */
  suits: Attribute[];
}

export const RACES: Race[] = [
  {
    slug: 'human',
    name: 'Human',
    description: 'The most common people of Hellebore, and the baseline: they change very little, so a human fits any class.',
    mods: { Might: 0, Agility: 0, Mind: 0, Will: 0 },
    anyOne: true,
    hp: 10,
    trainings: 3,
    traits: [{ name: 'Versatile', text: '+1 to any one score of your choice, so a human fits any class.' }],
    suits: [],
  },
  {
    slug: 'treeling',
    name: 'Treeling',
    description: 'Tall, broad and slow to anger, Treelings look human but are built like old oak. They never die of old age: they come of age at 50, and the eldest are over a thousand years old. Their society works for the greater good of their people and of the wild.',
    mods: { Might: 1, Agility: -1, Mind: 1, Will: 0 },
    hp: 12,
    trainings: 4,
    traits: [{ name: 'Bark', text: '+1 armor bonus.' }],
    suits: ['Might', 'Mind'],
  },
  {
    slug: 'ooze',
    name: 'Ooze',
    description: 'A living blob of gelatin-like substance. Among other peoples an Ooze imitates their shape as well as it can, though it keeps much of its blob. Oozes who live among other races tend to wear clothes, though they feel no shame without them. They have no gender: once they come of age they can reproduce at will, but most wait until they have a stable home, because baby oozes are mischievous. Their bodies are slightly acidic. They can wear armor, but most prefer not to.',
    mods: { Might: 1, Agility: 0, Mind: -1, Will: 1 },
    hp: 11,
    trainings: 3,
    traits: [{ name: 'Gelatinous', text: 'Block 1 against every physical hit. The GM decides what counts as magic.' }],
    suits: ['Might', 'Will'],
  },
  {
    slug: 'goblin',
    name: 'Goblin',
    description: 'Small folk, quick and hard to pin down, and far tougher in armor than their size suggests.',
    mods: { Might: 0, Agility: 2, Mind: -1, Will: 0 },
    hp: 8,
    trainings: 4,
    traits: [{ name: 'Armored frame', text: 'You wear armor as if your Might were 1 higher. With Might 0 you can wear armor that needs Might +1, with Might +1 armor that needs +2, and so on.' }],
    suits: ['Agility'],
  },
  {
    slug: 'marid',
    name: 'Marid',
    description: 'Human in shape, but for their skin, which can be green, blue, red, purple or yellow, and their fangs. Marids have a deep affinity with the esoteric.',
    mods: { Might: -1, Agility: 0, Mind: 0, Will: 2 },
    hp: 10,
    trainings: 5,
    traits: [{ name: 'Charged', text: 'Once per full rest, make one spent ability ready again. It can’t be an ultimate.' }],
    suits: ['Will'],
  },
];

export const DEFAULT_RACE = 'treeling';

/** "+1", "0", "−1" (with a true minus sign). */
export const signed = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0');

/** A race's modifiers in one line, raised scores first: "Might +1, Mind +1, Agility −1". */
export const modLine = (r: Race) =>
  r.anyOne
    ? '+1 to any one'
    : [...ATTRIBUTES.filter((a) => r.mods[a] > 0), ...ATTRIBUTES.filter((a) => r.mods[a] < 0)].map((a) => `${a} ${signed(r.mods[a])}`).join(', ');

/** "Might and Mind", "Agility". */
export const suitsLine = (r: Race) => r.suits.join(' and ');
