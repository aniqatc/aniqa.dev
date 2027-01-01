// Short lists for the portfolio intro and the lab

/** The small pictures a home page row can start with, each one the project's own, listed in NowIcon.astro. */
export type NowIconName = 'little-doors' | 'rflect' | 'for-zayn';

/** One in-progress item. `href` is optional: a full URL opens in a new tab with ↗, a site path (/lab/…) opens in place.
 * `status` is optional: a short word in an accent pill after the title, and it colours the title in the accent
 * so the item stands out from the rest of the list. `icon` is optional: one of the small pictures in NowIcon.astro. */
export type NowItem = { title: string; blurb: string; href?: string; status?: string; icon?: NowIconName };

/** "Currently tinkering with" chips. Not shown on the home page for now; kept for when the row comes back. */
export const TINKERING = ['TypeScript', 'Three.js', 'CSS art', 'Agentic coding'];

/** "Shipped" in the portfolio intro: finished products, newest first. */
export const SHIPPED: NowItem[] = [
  {
    title: 'littledoors.app',
    blurb: 'A festive advent calendar that lives in your Mac’s menu bar.',
    href: 'https://littledoors.app',
    status: 'Launched',
    icon: 'little-doors',
  },
  {
    title: 'Rflect',
    blurb: 'A daily guided journal that lives in your terminal.',
    // its write-up stays at /work/rflect (src/content/projects/rflect/), to move to the lab when Rflect is retired from here
    href: 'https://rflect.aniqa.dev',
    icon: 'rflect',
  },
];

/** "Now building" in the portfolio intro */
export const BUILDING: NowItem[] = [
  {
    title: 'For Zayn',
    blurb: 'A little hub for everything I make for my son.',
    href: 'https://zayn.aniqa.dev',
    icon: 'for-zayn',
  },
  // next up:
  // {
  //   title: 'unsent.day',
  //   blurb: 'An anonymous, text-only board where strangers can read your unsent words.',
  // },
];
