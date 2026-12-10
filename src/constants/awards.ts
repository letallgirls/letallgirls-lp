import ifLogo from '../assets/images/awards/if.png'
import fetchLogo from '../assets/images/awards/fetch.svg'
import efestLogo from '../assets/images/awards/efest.png'
import babsonLogo from '../assets/images/awards/babson.png'

/** The iF winner page for DIDI, linked from the featured prize card. */
export const IF_WINNER_URL =
  'https://ifdesign.com/en/winner-ranking/project/didi-offline-ai-tutor-for-schools/812961'

/**
 * The organizations behind the awards, once each, for the logo rows.
 * `recognition` is the one sentence shown when a logo is hovered: what that organization gave LetAllGirls.
 */
export const awardOrgs = {
  if: {
    name: 'iF International Forum Design',
    logo: ifLogo,
    recognition: 'Winner of the iF Social Impact Prize 2026, for quality education.',
  },
  // GSEA has no public logo of its own, so it shows as a text wordmark.
  gsea: {
    name: "Global Student Entrepreneur Awards, by the Entrepreneurs' Organization",
    wordmark: 'GSEA',
    recognition: 'Top 6 in the world at the GSEA Global Finals 2026, after winning GSEA North America.',
  },
  fetch: {
    name: 'Fetch',
    logo: fetchLogo,
    recognition: '1st place at Fetch Defeat the Odds 2026, at the Boston Globe Tech Innovation Summit.',
  },
  efest: {
    name: 'e-Fest, University of St. Thomas',
    logo: efestLogo,
    recognition: 'Potential for Impact and Ready for Market awards at e-Fest 2025.',
  },
  babson: {
    name: 'Babson College',
    logo: babsonLogo,
    recognition: 'Selected for the Babson Butler Fast Track.',
  },
} as const

export type AwardOrgKey = keyof typeof awardOrgs

/** A headline award, shown as a card with one big number. */
export interface HeadlineAward {
  org: AwardOrgKey
  /** The big number or phrase on the card. */
  stat: string
  title: string
  meta: string
  blurb: string
  /** A public page that backs the claim, opened in a new tab. */
  source?: { label: string; url: string }
}

/** A supporting award, shown as one compact line. */
export interface Award {
  org: AwardOrgKey
  title: string
  result: string
  /** Where and when, only what Sean confirmed. */
  meta: string
}

/** The two awards shown next to the iF prize, newest first (Sean, 2 Dec 2026). */
export const headlineAwards: HeadlineAward[] = [
  {
    org: 'gsea',
    stat: 'Top 6',
    title: 'in the world at the GSEA Global Finals',
    meta: 'Cape Town · July 2026',
    blurb: 'As North American champion, LetAllGirls competed with student founders from more than 50 countries.',
  },
  {
    org: 'fetch',
    stat: '1st place',
    title: 'at Fetch Defeat the Odds',
    meta: 'Boston Globe Tech Innovation Summit · June 2026',
    blurb: "First place in the pitch finals, plus mentorship from Fetch's leadership team.",
    source: {
      label: 'Fetch finalist announcement',
      url: 'https://business.fetch.com/newsroom/meet-the-third-annual-defeat-the-odds-pitch-competition-finalists-2',
    },
  },
]

/** The rest, newest first. */
export const moreAwards: Award[] = [
  { org: 'gsea', title: 'GSEA North America', result: '1st place', meta: '2026' },
  { org: 'gsea', title: 'GSEA Boston', result: 'Winner', meta: 'Boston' },
  {
    org: 'efest',
    title: 'e-Fest 2025',
    result: 'Potential for Impact · Ready for Market',
    meta: 'Minneapolis · April 2025',
  },
  { org: 'babson', title: 'Babson Butler Fast Track', result: 'Selected', meta: 'Babson College' },
]
