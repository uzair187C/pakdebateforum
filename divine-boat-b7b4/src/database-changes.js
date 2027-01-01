/**
 * One-time database changes. Each runs once, by itself, the first time the site
 * is used after a deploy, and is then written down in the `applied_changes` table.
 * To change the database, add an entry at the end. Never edit one that has run.
 */
const NEW_EVENT_COLUMNS = {
  fee_note: 'TEXT',
  registration_url: 'TEXT',
  image_url: 'TEXT',
  details: 'TEXT',
  featured: 'INTEGER NOT NULL DEFAULT 0',
};

const RAMADAN_2027_DETAILS = `## Tournament details
Format: British Parliamentary (BP)
Team cap: 80 teams
Break categories: Open, Novice and Schools
Judge rule: N–1
Chief Adjudication Panel (CAP): To be announced
Equity: To be announced
## Registration fees
### Early bird, until 15 January
Pakistani teams: PKR 2,500 per team
International teams: USD 20 per team + transaction fee
### Regular, 16 January – 7 February
Pakistani teams: PKR 3,500 per team
International teams: USD 30 per team + transaction fee
## Schedule
All times are Pakistan time (GMT+5). Rounds that run past midnight are listed under the evening they start.
### Day 1: Friday, 12 February
Check-ins: 07:30 PM – 08:00 PM
Briefings: 08:00 PM – 08:30 PM
Round 1: 08:30 PM – 10:30 PM
Round 2: 11:00 PM – 01:00 AM
### Day 2: Saturday, 13 February
Check-ins: 07:30 PM – 08:00 PM
Round 3: 08:15 PM – 10:15 PM
Round 4 (silent): 10:45 PM – 12:45 AM
Break announcement: 01:30 AM – 02:00 AM
### Day 3: Sunday, 14 February
Check-ins: 07:30 PM – 08:00 PM
Open Quarterfinals & Schools Final: 08:15 PM – 10:15 PM
Open Semifinals & Novice Final: 10:45 PM – 12:45 AM
Open Grand Final: 01:00 AM – 03:00 AM
Closing ceremony: 03:15 AM – 03:30 AM
## Please note
- Break rounds may change depending on the number of registrations.
- Registration fees are non-refundable.
- We keep fees affordable so teams from all backgrounds can take part, while maintaining a high-quality competition.`;

/**
 * A change that adds one event, for events made in the code rather than the admin page:
 *   newEvent('0005_spring_open', { slug: 'spring', title: 'Spring Open', type: 'tournament', date_start: '2027-04-10', … }),
 * AGENTS.md lists the fields. It does nothing if an event already has that address.
 */
export const newEvent = (name, event) => ({
  name,
  async statements(db) {
    const columns = Object.keys(event);
    return [db.prepare(`INSERT OR IGNORE INTO events (${columns.join(', ')}) VALUES (${columns.map(() => '?').join(', ')})`)
      .bind(...Object.values(event))];
  },
});

const CHANGES = [
  {
    name: '0001_event_details',
    async statements(db) {
      const { results } = await db.prepare('PRAGMA table_info(events)').all();
      const present = results.map((c) => c.name);
      return Object.entries(NEW_EVENT_COLUMNS)
        .filter(([column]) => !present.includes(column))
        .map(([column, type]) => db.prepare(`ALTER TABLE events ADD COLUMN ${column} ${type}`));
    },
  },
  {
    // Only the starting point: from here on the event is edited in the admin page
    name: '0002_ramadan_debate_open_2027',
    async statements(db) {
      return [db.prepare(`
        INSERT OR IGNORE INTO events (slug, title, type, description, venue, city, date_start, date_end,
          registration_deadline, fee, fee_note, status, registration_url, image_url, featured, details)
        VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
      `).bind(
        'ramadan-debate-open-2027', 'Ramadan Debate Open 2027', 'tournament',
        "Online debating in Ramadan after iftaar? Let's go! Join us for the 5th edition of the Ramadan Debate Open: three nights of British Parliamentary debate, with Open, Novice and Schools breaks.",
        'Discord and Zoom', 'Online', '2027-02-12', '2027-02-14', '2027-02-07',
        2500, 'PKR 2,500–3,500 per team (international USD 20–30)', 'open',
        'https://forms.gle/ioWWrR8aqXHWoKQ46', '/assets/events/ramadan-debate-open-2027.webp', 1, RAMADAN_2027_DETAILS
      )];
    },
  },
  {
    // A short web address, and artwork without a background so it sits on the page
    name: '0003_ramadan_short_address',
    async statements(db) {
      return [
        db.prepare("UPDATE events SET image_url = '/assets/events/ramadan-debate-open-art.webp' WHERE slug = 'ramadan-debate-open-2027' AND image_url = '/assets/events/ramadan-debate-open-2027.webp'"),
        db.prepare("UPDATE OR IGNORE events SET slug = 'rdo' WHERE slug = 'ramadan-debate-open-2027'"),
      ];
    },
  },
  {
    // Tournaments register teams on this site, and the Ramadan event stops using Google Forms
    name: '0004_team_registration',
    async statements(db) {
      const { results } = await db.prepare('PRAGMA table_info(registrations)').all();
      const present = results.map((c) => c.name);
      return [
        ...['team_slots', 'judge_slots'].filter((c) => !present.includes(c))
          .map((c) => db.prepare(`ALTER TABLE registrations ADD COLUMN ${c} INTEGER`)),
        db.prepare("UPDATE events SET registration_url = NULL WHERE slug = 'rdo' AND registration_url = 'https://forms.gle/ioWWrR8aqXHWoKQ46'"),
      ];
    },
  },
];

export async function applyChanges(db) {
  await db.prepare("CREATE TABLE IF NOT EXISTS applied_changes (name TEXT PRIMARY KEY, applied_at TEXT DEFAULT (datetime('now')))").run();
  const isDone = async (name) => !!(await db.prepare('SELECT name FROM applied_changes WHERE name = ?').bind(name).first());
  for (const change of CHANGES) {
    if (await isDone(change.name)) continue;
    try {
      // A batch succeeds or fails as a whole, and the name can be written only once
      await db.batch([
        db.prepare('INSERT INTO applied_changes (name) VALUES (?)').bind(change.name),
        ...(await change.statements(db)),
      ]);
    } catch (e) {
      if (!(await isDone(change.name))) throw e; // otherwise another visitor's request got there first
    }
  }
}

let ready = null;

/** Runs the changes once per running copy of the site. The site keeps working if they fail. */
export function databaseReady(db) {
  ready ??= applyChanges(db).catch((e) => {
    console.error('Database change failed:', e);
    ready = null;
  });
  return ready;
}
