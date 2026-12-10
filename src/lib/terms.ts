// Rules terms explained by a tooltip outside the ability cards (Core Book v0.3). Used by components/Term.astro.
export const TERMS = {
  trainings: 'A training adds +1 to one skill. Skill checks roll d20 + attribute + training. At creation, each training goes in a different skill.',
} as const;
export type TermName = keyof typeof TERMS;
