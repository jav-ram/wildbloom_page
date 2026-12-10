/** Prefix a site path with the configured base (e.g. /wildbloom_page). */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

export const PATREON = 'https://www.patreon.com/cw/wildbloomstudio';
export const INSTAGRAM = 'https://www.instagram.com/studio_wildbloom/';
export const KOFI = 'https://ko-fi.com/wildbloomstudio';
export const REDDIT = 'https://www.reddit.com/';
// TODO: point to the v0.3 PDFs when they are exported
/** The Hellebore v0.2 rulebook (the free playtest Player's Handbook). */
export const HANDBOOK_PDF = '/hellebore-tts/CoreRuleBook_version_0_2.pdf';
export const QUICK_RULES_PDF = '/hellebore-tts/hellebore-quick-rules-v0.2.pdf';
