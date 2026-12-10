// Hellebore keywords: set in bold and underlined, with a tooltip that explains the rule.
// Definitions follow the Player's Handbook v0.3 (keywords, conditions, ready rules and ability types).
// On ability cards the text stays as the design wrote it; this script wraps the keywords it finds when the page loads.
// Elsewhere, a page can print its own trigger (see Term.astro): a <button class="kw"> whose aria-describedby names
// its own role="tooltip" element. The same handlers show, place and hide both kinds.

type Tip = (value: string, m: RegExpExecArray) => string;
interface Rule { re: RegExp; tip: Tip }

/** A keyword's value: "3", "1d6", "1d6 + Will", "your Might + 1d4", "your armor bonus", "half the damage dealt". */
const TERM = String.raw`(?:your\s+)?(?:\d*d\d+|\d+|armor bonus|Might|Agility|Mind|Will|level)`;
const VALUE = String.raw`(?:${TERM}(?:\s*\+\s*${TERM})*|half the damage dealt)`;

const ATTRS = new Set(['Might', 'Agility', 'Mind', 'Will']);
const val = (v: string) => v.trim() || 'X';
const word = (s: string, flags = '') => new RegExp(String.raw`\b(?:${s})\b`, 'g' + flags);
const valued = (s: string) => new RegExp(String.raw`\b(?:${s})(?:\s+(${VALUE}))?`, 'g');

/** "5" → "on a 5 or 6"; "6" → "on a 6". */
const faces = (n: number) => (n >= 6 ? 'on a 6' : n === 5 ? 'on a 5 or 6' : `on a ${n}–6`);

// Card text: keywords, conditions and rule words. Longer phrases come first so they win.
const TEXT: Rule[] = [
  { re: valued('Heal(?:s)?'), tip: (v) => (v.trim() === 'half the damage dealt' ? 'Heal half the damage dealt: you recover HP equal to half the damage this ability dealt, up to your maximum.' : v ? `Heal ${val(v)}: the creature recovers ${val(v)} HP, up to its maximum.` : 'Heal: the creature recovers HP, up to its maximum.') },
  { re: valued('Block'), tip: (v) => `Block ${val(v)}: reduce the damage of one hit by ${val(v)}, to a minimum of 0.` },
  { re: valued('Exposed'), tip: (v) => `Exposed ${val(v)}: attacks against the creature deal +${val(v)} damage, for a round unless the ability says otherwise.` },
  { re: valued('Weaken'), tip: (v) => (v ? `Weaken ${val(v)}: the creature’s hits deal ${val(v)} less damage (minimum 1), for a round unless the ability says otherwise.` : 'Weaken: the creature’s hits deal less damage (minimum 1). The Witch’s Weaken is a curse.') },
  { re: valued('Empower(?:s|ed)?'), tip: (v) => `Empower ${val(v)}: the creature adds ${val(v)} to its next attack roll within a round.` },
  { re: valued('Provoke'), tip: (v) => `Provoke ${val(v)}: for a round, the creature’s attacks against anyone other than you cost +${val(v)} AP. Copies add up.` },
  { re: valued('Fatigue'), tip: (v) => (v ? `Fatigue ${val(v)}: ${val(v)} AP less on the creature’s next turn. It works on you or on an enemy, and it always stacks.` : 'Fatigue: 1 AP less on the creature’s next turn for each Fatigue. It always stacks, and it is removed when combat ends.') },
  { re: valued('Bind'), tip: (v) => (v ? `Bind ${val(v)}: the creature gains ${val(v)} Bind${v.trim() === '1' ? '' : 's'} and is Bound. It loses 1 Bind at the end of each of its turns.` : 'Bind: while a creature has a Bind, it is Bound. Binds add up, and it loses 1 at the end of each of its turns.') },
  { re: word('Taunted'), tip: () => 'Taunted: when it attacks, it must attack the creature that taunted it, if it can. Ends at the start of the taunter’s next turn.' },
  { re: word('Taunts?'), tip: () => 'Taunt: for a round, the creature must attack you if it attacks and can.' },
  { re: word('Sure'), tip: () => 'Sure: no roll. It always lands.' },
  { re: word('[Ff]or a round'), tip: () => 'For a round: until the start of your next turn.' },
  { re: word('any lane'), tip: () => 'Any lane: it can reach an enemy in the Front or the Back lane. Without it, melee reaches only the enemy Front lane.' },
  { re: word('disadvantage'), tip: () => 'Disadvantage: roll two d20 and keep the lower.' },
  { re: word('advantage'), tip: () => 'Advantage: roll two d20 and keep the higher.' },
  { re: word('Bound'), tip: () => 'Bound: attacks against it roll with advantage, its own attacks roll with disadvantage, and it can’t change lanes. Each Bind counts as a curse copy. It loses 1 Bind at the end of each of its turns.' },
  { re: word('Blinded'), tip: () => 'Blinded: its attacks roll with disadvantage. Ends at the end of its next turn.' },
  { re: word('[Bb]urned'), tip: () => 'Burned: 1d4 damage at the start of each of its turns. Spend 1 AP to put it out, or it ends after 2 turns.' },
  { re: word('[Cc]onfused'), tip: () => 'Confused: every attack it makes targets a random creature in range, allies included. Ends at the end of its next turn.' },
  { re: word('[Ss]tunned'), tip: () => 'Stunned: its next turn has only 1 AP, and it can’t use Instants until then.' },
  { re: word('Hexed|Hex'), tip: () => 'Hexed: takes +1d4 damage from the Warlock’s attacks until the end of combat. A Hexed enemy that dies gives the Warlock a soul shard.' },
  { re: word('Sapped'), tip: () => 'Sapped: the first ability or action it uses each turn costs +1 AP. A curse: it lasts until the end of combat.' },
  { re: word('Sickened'), tip: () => 'Sickened: at the start of each of its turns, it takes 1 damage per curse copy on it. A curse: it lasts until the end of combat.' },
  { re: word('Marked'), tip: () => 'Marked: the Rogue’s attacks against it are critical hits when they beat its Defense by 5 or more.' },
  { re: word('[Cc]urses?'), tip: () => 'Curse: lasts until the end of combat and can’t be removed by spending AP. Each Bind and each Weaken cast counts as a curse copy.' },
  { re: word('stagger'), tip: () => 'Stagger (Brawler): each of the Brawler’s hits adds 1 stagger. When it reaches the enemy’s threshold (max HP ÷ 5, rounded up), the enemy is stunned for 1 turn and its stagger resets.' },
];

// The type line under an ability's name ("Attack, instant", "Control, trap, ultimate").
const TYPES: Rule[] = [
  { re: word('Spell attack', 'i'), tip: () => 'Spell attack: an attack made with magic. d20 + the class’s attribute against the target’s Defense.' },
  { re: word('Attack', 'i'), tip: () => 'Attack: d20 + an attribute against the target’s Defense. On a hit, it deals damage.' },
  { re: word('Spell', 'i'), tip: () => 'Spell: a magical effect that is not an attack.' },
  { re: word('Control', 'i'), tip: () => 'Control: puts a condition or effect on the target. d20 + your attribute against 10 + its resisting attribute.' },
  { re: word('Trick', 'i'), tip: () => 'Trick: sets up a target or an attack without rolling.' },
  { re: word('Support', 'i'), tip: () => 'Support: heals, protects or strengthens an ally.' },
  { re: word('Defensive', 'i'), tip: () => 'Defensive: avoids or reduces damage.' },
  { re: word('Boost', 'i'), tip: () => 'Boost (Engineer): improves your next basic attack this turn.' },
  { re: word('Summon', 'i'), tip: () => 'Summon: creates a creature you control.' },
  { re: word('Trap', 'i'), tip: () => 'Trap: can be set as a Ruse (Trickster). Pay for it now, place it face up, and spring it later when its trigger happens.' },
  { re: word('Instant', 'i'), tip: () => 'Instant: use it on any turn, even in response to another ability, paid with AP you kept unspent. Each Instant once per round.' },
  { re: word('Ultimate', 'i'), tip: () => 'Ultimate: starts each fight uncharged. At the start of each of your turns, roll a d6: on a 5 or 6 it charges. Once used, it recharges only on a 6.' },
  { re: word('curse', 'i'), tip: () => 'Curse: lasts until the end of combat and can’t be removed by spending AP.' },
];

// The ready rule in the card's footer.
const READY: Rule[] = [
  { re: /\bRecharge (\d)\+?/g, tip: (_v, m) => `Recharge ${m[1]}${m[1] === '6' ? '' : '+'}: once you use it, it is spent. At the start of each of your turns, roll a d6 for it: ${faces(Number(m[1]))}, it is ready again.` },
  { re: word('At will'), tip: () => 'At will: always ready. Use it every turn if you like, once per turn.' },
  { re: word('Ultimate'), tip: () => 'Ultimate: starts each fight uncharged. At the start of each of your turns, roll a d6: on a 5 or 6 it charges. Once used, it recharges only on a 6.' },
];

interface Hit { start: number; end: number; tip: string }

function find(text: string, rules: Rule[]): Hit[] {
  const hits: Hit[] = [];
  for (const { re, tip } of rules) {
    re.lastIndex = 0;
    for (let m = re.exec(text); m; m = re.exec(text)) {
      let end = m.index + m[0].length;
      let v = m[1] ?? '';
      // "Block your Might against it": keep the value, never a bare attribute name that starts a new clause.
      if (v && ATTRS.has(v.trim()) && !/your\s/.test(m[0])) { end = m.index + m[0].length - m[1].length - 1; v = ''; }
      const overlaps = hits.some((h) => m!.index < h.end && end > h.start);
      if (!overlaps) hits.push({ start: m.index, end, tip: tip(v, m) });
    }
  }
  return hits.sort((a, b) => a.start - b.start);
}

let tipEl: HTMLDivElement;
let current: HTMLElement | null = null;

function wrap(el: Element, rules: Rule[]) {
  const text = el.textContent ?? '';
  const hits = find(text, rules);
  if (!hits.length) return;
  const frag = document.createDocumentFragment();
  let at = 0;
  for (const h of hits) {
    if (h.start > at) frag.append(text.slice(at, h.start));
    const kw = document.createElement('span');
    kw.className = 'kw';
    kw.tabIndex = 0;
    kw.dataset.tip = h.tip;
    kw.textContent = text.slice(h.start, h.end);
    frag.append(kw);
    at = h.end;
  }
  if (at < text.length) frag.append(text.slice(at));
  // The type line is a flex row: keep its text as one item so the words don't spread apart.
  if (getComputedStyle(el).display.includes('flex')) {
    const line = document.createElement('span');
    line.append(frag);
    el.replaceChildren(line);
  } else el.replaceChildren(frag);
}

/** The tooltip element for a keyword: its own, if the page printed one, else the shared one. */
function tipFor(kw: HTMLElement): HTMLElement {
  if (kw.dataset.tip === undefined) {
    const own = document.getElementById(kw.getAttribute('aria-describedby') ?? '');
    if (own) return own;
  }
  return tipEl;
}

function place(kw: HTMLElement, tip: HTMLElement) {
  const r = kw.getBoundingClientRect();
  const t = tip.getBoundingClientRect();
  const gap = 8;
  const left = Math.min(Math.max(gap, r.left + r.width / 2 - t.width / 2), innerWidth - t.width - gap);
  const above = r.top - t.height - gap;
  const top = above >= gap ? above : r.bottom + gap;
  tip.style.left = `${left}px`;
  tip.style.top = `${top}px`;
}

function show(kw: HTMLElement) {
  if (current && current !== kw) hide();
  current = kw;
  const tip = tipFor(kw);
  if (tip === tipEl) {
    tipEl.textContent = kw.dataset.tip ?? '';
    kw.setAttribute('aria-describedby', tipEl.id);
  }
  tip.hidden = false;
  place(kw, tip);
}

function hide() {
  if (!current) return;
  const tip = tipFor(current);
  if (tip === tipEl) current.removeAttribute('aria-describedby');
  tip.hidden = true;
  current = null;
}

export function initKeywords(root: ParentNode = document) {
  root.querySelectorAll('.card .cx').forEach((el) => wrap(el, TEXT));
  root.querySelectorAll('.card .ct').forEach((el) => wrap(el, TYPES));
  root.querySelectorAll('.card .rd').forEach((el) => wrap(el, READY));
  if (!root.querySelector('.kw')) return;

  tipEl = document.createElement('div');
  tipEl.id = 'kw-tip';
  tipEl.className = 'kw-tip';
  tipEl.setAttribute('role', 'tooltip');
  tipEl.hidden = true;
  document.body.append(tipEl);

  const kwOf = (e: Event) => (e.target as Element | null)?.closest?.<HTMLElement>('.kw') ?? null;
  // Mouse: hover shows it. Keyboard: focus shows it. Touch or pen: a tap toggles it, a tap elsewhere closes it.
  let pointer: string | null = null;
  let openBeforeTap = false;
  document.addEventListener('pointerdown', (e) => { pointer = e.pointerType; openBeforeTap = !!current && kwOf(e) === current; }, true);
  document.addEventListener('pointerover', (e) => { const kw = kwOf(e); if (kw && e.pointerType === 'mouse') show(kw); });
  document.addEventListener('pointerout', (e) => { const kw = kwOf(e); if (kw && kw === current && e.pointerType === 'mouse') hide(); });
  document.addEventListener('focusin', (e) => { const kw = kwOf(e); if (kw && !pointer) show(kw); });
  document.addEventListener('focusout', (e) => { if (!pointer && kwOf(e) === current) hide(); });
  document.addEventListener('click', (e) => {
    const kw = kwOf(e);
    if (kw && pointer && pointer !== 'mouse') openBeforeTap ? hide() : show(kw);
    else if (!kw && current) hide();
    pointer = null;
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && current) hide(); });
  addEventListener('scroll', () => current && place(current, tipFor(current)), { passive: true });
  addEventListener('resize', () => current && place(current, tipFor(current)));
}
