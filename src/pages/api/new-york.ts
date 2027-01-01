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

/** Reads the weather out of a station's report, e.g. "-RA" light rain, "+SN" heavy snow, "SHRA" showers. */
function read(report: string): Falling {
  const now = report.split(' RMK')[0]; // what comes after is notes on the past hour
  for (const code of now.split(' ').slice(2)) {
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

async function ask(station: string): Promise<Falling | undefined> {
  try {
    const reply = await fetch(`https://api.weather.gov/stations/${station}/observations/latest`, {
      headers: { 'User-Agent': 'aniqa.dev (https://aniqa.dev)', Accept: 'application/geo+json' },
      signal: AbortSignal.timeout(4000),
    });
    if (!reply.ok) return;
    const { properties } = (await reply.json()) as {
      properties?: { timestamp?: string; rawMessage?: string };
    };
    if (!properties?.rawMessage || !properties.timestamp) return;
    if (Date.now() - Date.parse(properties.timestamp) > OLDEST) return;
    return read(properties.rawMessage);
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
