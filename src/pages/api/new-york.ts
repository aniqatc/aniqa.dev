// What's falling in New York right now, for the home page's picture (city-lens.ts).
//
//   GET /api/new-york  → { "falling": "rain" | "snow" | null, "amount": 1 | 2 | 3, "station": "KNYC" }
//
// amount is light, steady or heavy; station is who said so, or null if nobody could.
//
// From the National Weather Service's station in Central Park: free, and no key. Vercel keeps the answer for 15
// minutes, so however many people visit, this runs and asks the station only a few times an hour. If the station
// can't say, nothing falls.
import type { APIRoute } from 'astro';

export const prerender = false;

const STATIONS = ['KNYC', 'KLGA']; // Central Park, then LaGuardia for when its station is down
const OLDEST = 2 * 60 * 60 * 1000; // a report from before this says nothing about now
const KEEP = 'public, max-age=300, s-maxage=900';

type Falling = { falling: 'rain' | 'snow' | null; amount: number };

type Report = {
  timestamp?: string;
  rawMessage?: string; // the coded report, which is often missing
  presentWeather?: { rawString?: string | null }[];
  textDescription?: string; // in words, e.g. "Light Snow and Fog/Mist"
};

/** Reads the weather out of codes, e.g. "-RA" light rain, "+SN" heavy snow, "SHRA" showers. */
function readCodes(codes: string[]): Falling {
  for (const code of codes) {
    // nearby (VC) and blowing (BL, DR) don't count: it has to be falling here
    const found = /^([-+]?)(?:TS|SH|FZ)?((?:RA|DZ|SN|SG|PL|UP|GS|GR)+)$/.exec(code);
    if (!found) continue;
    return {
      falling: /SN|SG/.test(found[2]) ? 'snow' : 'rain',
      amount: found[1] === '-' ? 1 : found[1] === '+' ? 3 : 2,
    };
  }
  return { falling: null, amount: 0 };
}

/** The same from words. */
function readWords(words: string): Falling {
  const here = words.replace(/[^,]*\bvicinity\b|(blowing|drifting) snow/gi, '');
  const falling = /snow/i.test(here)
    ? 'snow'
    : /rain|drizzle|showers|sleet|ice pellets|hail/i.test(here)
      ? 'rain'
      : null;
  if (!falling) return { falling, amount: 0 };
  return { falling, amount: /heavy/i.test(here) ? 3 : /light/i.test(here) ? 1 : 2 };
}

/** Whichever way the station says it, or undefined when it says nothing about the sky at all. */
function read({ rawMessage, presentWeather = [], textDescription }: Report): Falling | undefined {
  // what comes after RMK is notes on the past hour
  if (rawMessage) return readCodes(rawMessage.split(' RMK')[0].split(' ').slice(2));
  const codes = readCodes(presentWeather.map(({ rawString }) => rawString ?? ''));
  if (codes.falling) return codes;
  return textDescription ? readWords(textDescription) : undefined;
}

async function ask(station: string): Promise<Falling | undefined> {
  try {
    const reply = await fetch(`https://api.weather.gov/stations/${station}/observations/latest`, {
      headers: { 'User-Agent': 'aniqa.dev (https://aniqa.dev)', Accept: 'application/geo+json' },
      signal: AbortSignal.timeout(4000),
    });
    if (!reply.ok) return;
    const { properties } = (await reply.json()) as { properties?: Report };
    if (!properties?.timestamp || Date.now() - Date.parse(properties.timestamp) > OLDEST) return;
    return read(properties);
  } catch {
    return; // too slow, or down
  }
}

export const GET: APIRoute = async () => {
  let now: Falling & { station: string | null } = { falling: null, amount: 0, station: null };
  for (const station of STATIONS) {
    const answer = await ask(station);
    if (!answer) continue;
    now = { ...answer, station };
    break;
  }
  return new Response(JSON.stringify(now), {
    headers: { 'Content-Type': 'application/json', 'Cache-Control': KEEP },
  });
};
