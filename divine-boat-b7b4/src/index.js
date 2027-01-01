/**
 * PAK DEBATE FORUM — Academy Worker API
 * PASS 2.1 — Full CRUD + Stats
 *
 * Public:  GET /api/programs, /api/programs/:id
 *          GET /api/coaches
 *          GET /api/events, /api/events/:id
 *          GET /api/resources
 *          POST /api/registrations
 *          POST /api/feedback
 *          GET /api/ping
 *
 * Admin:   GET  /api/admin/stats
 *          GET|POST|DELETE /api/admin/events
 *          PUT|DELETE      /api/admin/events/:id
 *          GET|POST        /api/admin/programs
 *          PUT|DELETE      /api/admin/programs/:id
 *          GET             /api/admin/registrations
 *          PUT|DELETE      /api/admin/registrations/:id
 *          GET             /api/admin/feedback
 *          PUT|DELETE      /api/admin/feedback/:id
 *          GET|POST        /api/admin/resources
 *          DELETE          /api/admin/resources/:id
 *          GET|POST        /api/admin/coaches
 *          PUT|DELETE      /api/admin/coaches/:id
 *
 * Static:  everything else → ASSETS (../dist, built from ../public)
 */

import { databaseReady } from './database-changes.js';

// ─── Helpers ───────────────────────────────────────────────

// ─── JWT Helpers ───────────────────────────────────────────
const b64url = (str) => btoa(str).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
const strToU8 = (str) => new TextEncoder().encode(str);
const b64dec = (str) => {
  str = str.replace(/-/g, '+').replace(/_/g, '/');
  while (str.length % 4) str += '=';
  return atob(str);
};

async function signJWT(payload, secret) {
  const head64 = b64url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const pay64 = b64url(JSON.stringify(payload));
  const data = `${head64}.${pay64}`;
  const key = await crypto.subtle.importKey(
    'raw', strToU8(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, strToU8(data));
  const sig64 = btoa(String.fromCharCode(...new Uint8Array(sig)))
    .replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
  return `${data}.${sig64}`;
}

async function verifyJWT(token, secret) {
  try {
    const [head64, pay64, sig64] = token.split('.');
    if (!head64 || !pay64 || !sig64) return false;
    const data = `${head64}.${pay64}`;
    const key = await crypto.subtle.importKey(
      'raw', strToU8(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']
    );
    const sigU8 = new Uint8Array(b64dec(sig64).split('').map(c => c.charCodeAt(0)));
    const isValid = await crypto.subtle.verify('HMAC', key, sigU8, strToU8(data));
    if (!isValid) return false;
    const payload = JSON.parse(b64dec(pay64));
    if (payload.exp && payload.exp < Math.floor(Date.now() / 1000)) return false;
    return payload;
  } catch (e) { return false; }
}

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...headers },
  });
}

/* Public lists rarely change, so browsers may reuse them for a minute */
const publicJson = (data) =>
  json(data, 200, { 'Cache-Control': 'public, max-age=60, stale-while-revalidate=300' });

function err(message, status = 400) {
  return json({ error: message }, status);
}

async function body(req) {
  try { return await req.json(); } catch { return null; }
}

async function isAdmin(req, env) {
  const auth = req.headers.get('Authorization') || req.headers.get('X-Admin-Key'); // Fallback for transition
  const token = auth?.startsWith('Bearer ') ? auth.substring(7) : auth;
  if (!token || !env.ADMIN_KEY) return false;
  const payload = await verifyJWT(token, env.ADMIN_KEY);
  return !!payload;
}

function match(pattern, actual) {
  const pp = pattern.split('/'), ap = actual.split('/');
  if (pp.length !== ap.length) return null;
  const params = {};
  for (let i = 0; i < pp.length; i++) {
    if (pp[i].startsWith(':')) params[pp[i].slice(1)] = ap[i];
    else if (pp[i] !== ap[i]) return null;
  }
  return params;
}

/* True when this visitor has made too many requests. Limits are set in wrangler.jsonc. */
async function isLimited(limiter, req) {
  if (!limiter) return false;
  const { success } = await limiter.limit({ key: req.headers.get('CF-Connecting-IP') || 'unknown' });
  return !success;
}

/* ── Form checks ── */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_LENGTH = {
  full_name: 120, name: 120, email: 200, phone: 100, institution: 200,
  experience_level: 40, category: 40, notes: 2000, message: 5000,
};

/** Trim every text field in place and return a message when one is not acceptable. */
function checkForm(b, required) {
  for (const [key, value] of Object.entries(b)) {
    if (typeof value === 'string') b[key] = value.trim();
  }
  for (const f of required) {
    if (b[f] === undefined || b[f] === null || b[f] === '') return `Missing required field: ${f}`;
  }
  for (const [f, max] of Object.entries(MAX_LENGTH)) {
    if (b[f] === undefined || b[f] === null) continue;
    if (typeof b[f] !== 'string') return `Invalid value: ${f}`;
    if (b[f].length > max) return `${f} is too long (${max} characters at most)`;
  }
  if (!EMAIL.test(b.email)) return 'Please enter a valid email address';
  b.email = b.email.toLowerCase();
  return null;
}

/* ── Event status ──
   Derived from the dates as well as the saved status, so an event closes
   by itself when its deadline passes and completes when it is over. */
const todayInPakistan = () => new Date(Date.now() + 5 * 3600e3).toISOString().slice(0, 10);

export function effectiveStatus(event, today = todayInPakistan()) {
  if (event.status === 'cancelled' || event.status === 'completed') return event.status;
  const day = (value) => String(value || '').slice(0, 10);
  if (day(event.date_end || event.date_start) < today) return 'completed';
  const lastDay = day(event.registration_deadline || event.date_start);
  if (event.status === 'open' && lastDay < today) return 'closed';
  return event.status;
}

const withStatus = (event) => ({ ...event, status: effectiveStatus(event) });

/** Update only the columns present in the request, so the others keep their values. */
async function updateRow(env, table, id, b, columns, notEmpty) {
  const fields = columns.filter((c) => b[c] !== undefined && !(notEmpty.includes(c) && (b[c] === null || b[c] === '')));
  if (fields.length) {
    await env.DB.prepare(`UPDATE ${table} SET ${fields.map((c) => `${c}=?`).join(', ')} WHERE id=?`)
      .bind(...fields.map((c) => (b[c] === '' ? null : b[c])), id).run();
  }
  return json({ success: true });
}

// ─── Public Handlers ───────────────────────────────────────

async function listPrograms(env) {
  const { results } = await env.DB.prepare(`
    SELECT p.*, c.name AS coach_name, c.title AS coach_title
    FROM programs p
    LEFT JOIN coaches c ON p.coach_id = c.id
    WHERE p.active = 1
    ORDER BY p.category, p.level
  `).all();
  return publicJson({ programs: results });
}

async function getProgram(env, id) {
  const row = await env.DB.prepare(`
    SELECT p.*, c.name AS coach_name, c.title AS coach_title, c.bio AS coach_bio
    FROM programs p
    LEFT JOIN coaches c ON p.coach_id = c.id
    WHERE p.id = ? OR p.slug = ?
  `).bind(id, id).first();
  if (!row) return err('Program not found', 404);
  return json({ program: row });
}

async function listCoaches(env) {
  const { results } = await env.DB.prepare(
    'SELECT * FROM coaches WHERE active = 1 ORDER BY name'
  ).all();
  return publicJson({ coaches: results });
}

async function listEvents(env, url) {
  const wanted = (url.searchParams.get('status') || 'upcoming,open').split(',');
  const { results } = await env.DB.prepare(`
    SELECT e.*, p.title AS program_title
    FROM events e
    LEFT JOIN programs p ON e.program_id = p.id
    ORDER BY e.date_start ASC
  `).all();
  const events = results.map(withStatus).filter((e) => wanted.includes('all') || wanted.includes(e.status));
  // What is next comes first, then past events from the most recent back
  const past = events.filter((e) => e.status === 'completed').reverse();
  return publicJson({ events: [...events.filter((e) => e.status !== 'completed'), ...past] });
}

/* Addresses an event used to have, so links already shared keep working */
const OLD_ADDRESSES = { 'ramadan-debate-open-2027': 'rdo', 'ramadan-debate-open': 'rdo' };

/** Finds an event by id or web address. */
async function findEvent(env, id) {
  const find = (key) => env.DB.prepare(`
    SELECT e.*, p.title AS program_title
    FROM events e
    LEFT JOIN programs p ON e.program_id = p.id
    WHERE e.id = ? OR e.slug = ?
  `).bind(key, key).first();
  return (await find(id)) || (OLD_ADDRESSES[id] ? await find(OLD_ADDRESSES[id]) : null);
}

/**
 * The page at an event's short address, such as /rdo, with the
 * event's own name and picture in it for search engines and shared links.
 * Returns null when no event has that address.
 */
async function eventPage(env, url) {
  const name = url.pathname.match(/^\/([a-z0-9-]+)\/?$/i)?.[1].toLowerCase();
  if (!name || /^\d+$/.test(name)) return null;
  await databaseReady(env.DB);
  const event = await findEvent(env, name);
  if (!event) return null;
  if (url.pathname !== `/${event.slug}`) return Response.redirect(`${url.origin}/${event.slug}${url.search}`, 301);

  const page = await env.ASSETS.fetch(new Request(`${url.origin}/event`));
  const meta = (attr, key, value) => {
    const safe = String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
    return `<meta ${attr}="${key}" content="${safe}" />`;
  };
  const address = `https://pakdebateforum.com/${event.slug}`;
  const title = `${event.title} — Pak Debate Forum`;
  // The share picture needs a background, so the full poster is used where there is one
  const picture = event.slug === 'rdo' ? '/assets/events/ramadan-debate-open-2027.webp' : event.image_url;
  const tags = [
    `<link rel="canonical" href="${address}" />`,
    meta('property', 'og:type', 'website'), meta('property', 'og:url', address), meta('property', 'og:title', title),
    ...(event.description ? [meta('name', 'description', event.description), meta('property', 'og:description', event.description)] : []),
    ...(picture ? [meta('property', 'og:image', new URL(picture, address).href), meta('name', 'twitter:card', 'summary_large_image')] : []),
  ].join('');
  const response = new HTMLRewriter()
    .on('title', { element: (el) => { el.setInnerContent(title); } })
    .on('head', { element: (el) => { el.append(tags, { html: true }); } })
    .transform(page);
  const headers = new Headers(response.headers);
  headers.delete('ETag');
  return new Response(response.body, { status: response.status, headers });
}

async function getEvent(env, id) {
  const row = await findEvent(env, id);
  if (!row) return err('Event not found', 404);
  const rc = await env.DB.prepare(
    'SELECT COUNT(*) AS cnt FROM registrations WHERE type = ? AND reference_id = ?'
  ).bind('event', row.id).first();
  return json({ event: { ...withStatus(row), registration_count: rc ? rc.cnt : 0 } });
}

async function listResources(env, url) {
  const cat = url.searchParams.get('category');
  const { results } = cat
    ? await env.DB.prepare('SELECT * FROM resources WHERE active=1 AND category=? ORDER BY created_at DESC').bind(cat).all()
    : await env.DB.prepare('SELECT * FROM resources WHERE active=1 ORDER BY category, created_at DESC').all();
  return publicJson({ resources: results });
}

async function createRegistration(env, req) {
  if (await isLimited(env.FORM_LIMITER, req)) return err('Too many attempts. Please wait a minute and try again.', 429);
  const b = await body(req);
  if (!b || typeof b !== 'object') return err('Invalid JSON');
  if (b.website) return json({ success: true }, 201); // hidden field, only bots fill it in
  const problem = checkForm(b, ['type', 'reference_id', 'full_name', 'email']);
  if (problem) return err(problem);
  if (!['event', 'program'].includes(b.type)) return err('type must be event or program');
  if (b.age && !(Number(b.age) >= 5 && Number(b.age) <= 100)) return err('Please enter a valid age');

  const ref = b.type === 'event'
    ? await env.DB.prepare('SELECT * FROM events WHERE id = ?').bind(b.reference_id).first()
    : await env.DB.prepare('SELECT id FROM programs WHERE id = ? AND active = 1').bind(b.reference_id).first();
  if (!ref) return err(`${b.type} not found`, 404);
  if (b.type === 'event' && effectiveStatus(ref) !== 'open') return err('Registration for this event is not open', 409);
  if (b.type === 'event' && ref.registration_url) return err('This event has its own registration form. Please use the link on the event page.', 409);

  // Tournaments are entered by a team representative, for one or more teams
  const isTournament = b.type === 'event' && ref.type === 'tournament';
  if (isTournament) {
    if (!b.phone || !b.institution) return err(`Missing required field: ${b.phone ? 'institution' : 'phone'}`);
    const whole = (value, min) => Number.isInteger(value) && value >= min && value <= 100;
    if (!whole(b.team_slots, 1)) return err('Please enter the number of team slots');
    if (!whole(b.judge_slots, 0)) return err('Please enter the number of judge slots');
  }

  const dup = await env.DB.prepare(
    'SELECT id FROM registrations WHERE type=? AND reference_id=? AND lower(email)=?'
  ).bind(b.type, b.reference_id, b.email).first();
  if (dup) return err('This email is already registered for this item', 409);

  const r = await env.DB.prepare(`
    INSERT INTO registrations
      (type, reference_id, full_name, email, phone, institution, age, experience_level, notes, team_slots, judge_slots)
    VALUES (?,?,?,?,?,?,?,?,?,?,?)
  `).bind(
    b.type, b.reference_id, b.full_name, b.email,
    b.phone || null, b.institution || null, b.age || null,
    b.experience_level || null, b.notes || null,
    isTournament ? b.team_slots : null, isTournament ? b.judge_slots : null
  ).run();
  return json({ success: true, id: r.meta.last_row_id }, 201);
}

async function createFeedback(env, req) {
  if (await isLimited(env.FORM_LIMITER, req)) return err('Too many attempts. Please wait a minute and try again.', 429);
  const b = await body(req);
  if (!b || typeof b !== 'object') return err('Invalid JSON');
  if (b.website) return json({ success: true }, 201); // hidden field, only bots fill it in
  const problem = checkForm(b, ['name', 'email', 'category', 'message']);
  if (problem) return err(problem);
  const r = await env.DB.prepare(
    'INSERT INTO feedback (name, email, category, message) VALUES (?,?,?,?)'
  ).bind(b.name, b.email, b.category, b.message).run();
  return json({ success: true, id: r.meta.last_row_id }, 201);
}

async function globalSearch(env, url) {
  try {
    const q = (url.searchParams.get('q') || '').trim();
    if (!q || q.length < 2) {
      return json({ query: q, results: { programs: [], events: [], resources: [], coaches: [] } });
    }
    const safeQuery = q.slice(0, 100);
    const escapedQuery = safeQuery.replace(/[%_\\]/g, '\\$&');
    const term = `%${escapedQuery}%`;

    const [programs, events, resources, coaches] = await Promise.all([
      env.DB.prepare("SELECT id, slug, title, category, level, description FROM programs WHERE active=1 AND (title LIKE ? ESCAPE '\\' OR description LIKE ? ESCAPE '\\' OR category LIKE ? ESCAPE '\\') LIMIT 10").bind(term, term, term).all(),
      env.DB.prepare("SELECT id, slug, title, type, venue, city, description, date_start, date_end, registration_deadline, status FROM events WHERE (title LIKE ? ESCAPE '\\' OR description LIKE ? ESCAPE '\\' OR city LIKE ? ESCAPE '\\') LIMIT 10").bind(term, term, term).all(),
      env.DB.prepare("SELECT id, title, category, description, url, file_type FROM resources WHERE active=1 AND (title LIKE ? ESCAPE '\\' OR description LIKE ? ESCAPE '\\' OR category LIKE ? ESCAPE '\\') LIMIT 10").bind(term, term, term).all(),
      env.DB.prepare("SELECT id, name, title, expertise, bio FROM coaches WHERE active=1 AND (name LIKE ? ESCAPE '\\' OR bio LIKE ? ESCAPE '\\' OR expertise LIKE ? ESCAPE '\\') LIMIT 10").bind(term, term, term).all(),
    ]);

    return json({
      query: safeQuery,
      results: {
        programs: programs.results || [],
        events: (events.results || []).map(withStatus),
        resources: resources.results || [],
        coaches: coaches.results || []
      }
    });
  } catch (e) {
    console.error('Search query error:', e);
    return json({ query: '', results: { programs: [], events: [], resources: [], coaches: [] } }, 500);
  }
}

// ─── Admin: Stats ──────────────────────────────────────────

async function adminStats(env) {
  const [events, programs, coaches, registrations, feedback, resources,
         pendingRegs, newFeedback, openEvents] = await Promise.all([
    env.DB.prepare('SELECT COUNT(*) AS c FROM events').first(),
    env.DB.prepare('SELECT COUNT(*) AS c FROM programs WHERE active=1').first(),
    env.DB.prepare('SELECT COUNT(*) AS c FROM coaches WHERE active=1').first(),
    env.DB.prepare('SELECT COUNT(*) AS c FROM registrations').first(),
    env.DB.prepare('SELECT COUNT(*) AS c FROM feedback').first(),
    env.DB.prepare('SELECT COUNT(*) AS c FROM resources WHERE active=1').first(),
    env.DB.prepare("SELECT COUNT(*) AS c FROM registrations WHERE status='pending'").first(),
    env.DB.prepare("SELECT COUNT(*) AS c FROM feedback WHERE status='new'").first(),
    env.DB.prepare('SELECT status, date_start, date_end, registration_deadline FROM events').all(),
  ]);
  return json({
    stats: {
      events: events.c, programs: programs.c, coaches: coaches.c,
      registrations: registrations.c, feedback: feedback.c, resources: resources.c,
      pending_registrations: pendingRegs.c, new_feedback: newFeedback.c,
      open_events: openEvents.results.filter((e) => ['open', 'upcoming'].includes(effectiveStatus(e))).length,
    }
  });
}

// ─── Admin: Events ─────────────────────────────────────────

async function adminListEvents(env) {
  const { results } = await env.DB.prepare(`
    SELECT e.*, p.title AS program_title,
      (SELECT COUNT(*) FROM registrations r WHERE r.type='event' AND r.reference_id=e.id) AS reg_count
    FROM events e
    LEFT JOIN programs p ON e.program_id = p.id
    ORDER BY e.date_start DESC
  `).all();
  return json({ events: results });
}

const EVENT_TYPES = ['tournament', 'workshop', 'camp', 'seminar'];
const EVENT_STATUSES = ['upcoming', 'open', 'closed', 'completed', 'cancelled'];

/** What is wrong with the event fields that were sent, in words for the admin, or null. */
function eventProblem(b) {
  if (b.type && !EVENT_TYPES.includes(b.type)) return `Type must be one of: ${EVENT_TYPES.join(', ')}`;
  if (b.status && !EVENT_STATUSES.includes(b.status)) return `Status must be one of: ${EVENT_STATUSES.join(', ')}`;
  for (const [f, name] of [['date_start', 'Start date'], ['date_end', 'End date'], ['registration_deadline', 'Registration deadline']]) {
    if (b[f] && !/^\d{4}-\d{2}-\d{2}$/.test(b[f])) return `${name} must look like 2027-02-12`;
  }
  if (b.date_start && b.date_end && b.date_end < b.date_start) return 'The end date is before the start date';
  return null;
}

async function adminCreateEvent(env, req) {
  const b = await body(req);
  if (!b) return err('Invalid JSON');
  for (const [f, name] of [['title', 'a title'], ['slug', 'a web address'], ['type', 'a type'], ['date_start', 'a start date']]) {
    if (!b[f]) return err(`Please add ${name}`);
  }
  b.slug = String(b.slug).trim().toLowerCase();
  if (!/^[a-z0-9-]+$/.test(b.slug) || /^\d+$/.test(b.slug)) return err('The web address can use letters, numbers and hyphens only, with at least one letter');
  const problem = eventProblem(b);
  if (problem) return err(problem);
  // A page of the site, such as /about, would hide an event with the same address
  const isPage = ['api', 'static', 'assets'].includes(b.slug) ||
    (await env.ASSETS?.fetch(new Request(`${new URL(req.url).origin}/${b.slug}`)))?.ok;
  const isUsed = await env.DB.prepare('SELECT id FROM events WHERE slug = ?').bind(b.slug).first();
  if (isPage || isUsed) return err(`The web address “${b.slug}” is already in use. Please choose another.`, 409);
  const r = await env.DB.prepare(`
    INSERT INTO events (slug,title,type,description,venue,city,date_start,date_end,
      registration_deadline,max_participants,fee,status,program_id,
      fee_note,registration_url,image_url,details,featured)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
  `).bind(
    b.slug, b.title, b.type, b.description || null,
    b.venue || null, b.city || null, b.date_start, b.date_end || null,
    b.registration_deadline || null, b.max_participants || null,
    b.fee ?? 0, b.status || 'upcoming', b.program_id || null,
    b.fee_note || null, b.registration_url || null, b.image_url || null, b.details || null, b.featured ? 1 : 0
  ).run();
  return json({ success: true, id: r.meta.last_row_id }, 201);
}

async function adminUpdateEvent(env, id, req) {
  const b = await body(req);
  if (!b) return err('Invalid JSON');
  const problem = eventProblem(b);
  if (problem) return err(problem);
  return updateRow(env, 'events', id, b,
    ['title', 'type', 'description', 'venue', 'city', 'date_start', 'date_end', 'registration_deadline', 'max_participants', 'fee', 'status',
      'fee_note', 'registration_url', 'image_url', 'details', 'featured'],
    ['title', 'type', 'date_start', 'status', 'featured']);
}

async function adminDeleteEvent(env, id) {
  await env.DB.prepare('DELETE FROM events WHERE id=?').bind(id).run();
  return json({ success: true });
}

// ─── Admin: Programs ───────────────────────────────────────

async function adminListPrograms(env) {
  const { results } = await env.DB.prepare(`
    SELECT p.*, c.name AS coach_name,
      (SELECT COUNT(*) FROM registrations r WHERE r.type='program' AND r.reference_id=p.id) AS reg_count
    FROM programs p
    LEFT JOIN coaches c ON p.coach_id = c.id ORDER BY p.category
  `).all();
  return json({ programs: results });
}

async function adminCreateProgram(env, req) {
  const b = await body(req);
  if (!b) return err('Invalid JSON');
  for (const f of ['slug','title','category','level','delivery_mode','description'])
    if (!b[f]) return err(`Missing: ${f}`);
  const r = await env.DB.prepare(`
    INSERT INTO programs (slug,title,category,level,age_min,age_max,duration,
      delivery_mode,description,curriculum,schedule,price,active,coach_id)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)
  `).bind(
    b.slug, b.title, b.category, b.level,
    b.age_min||null, b.age_max||null, b.duration||null,
    b.delivery_mode, b.description, b.curriculum||null,
    b.schedule||null, b.price||null, 1, b.coach_id||null
  ).run();
  return json({ success: true, id: r.meta.last_row_id }, 201);
}

async function adminUpdateProgram(env, id, req) {
  const b = await body(req);
  if (!b) return err('Invalid JSON');
  return updateRow(env, 'programs', id, b,
    ['title', 'category', 'level', 'delivery_mode', 'description', 'price', 'schedule', 'duration', 'active', 'coach_id'],
    ['title', 'category', 'level', 'delivery_mode', 'description', 'active']);
}

async function adminDeleteProgram(env, id) {
  await env.DB.prepare('DELETE FROM programs WHERE id=?').bind(id).run();
  return json({ success: true });
}

// ─── Admin: Registrations ──────────────────────────────────

async function adminListRegistrations(env, url) {
  const type = url.searchParams.get('type');
  const ref  = url.searchParams.get('reference_id');
  const search = url.searchParams.get('search');
  let q = `
    SELECT r.*,
      CASE r.type
        WHEN 'event'   THEN (SELECT title FROM events   WHERE id=r.reference_id)
        WHEN 'program' THEN (SELECT title FROM programs WHERE id=r.reference_id)
      END AS ref_title
    FROM registrations r
  `;
  const params = [], where = [];
  if (type)   { where.push('r.type=?');         params.push(type); }
  if (ref)    { where.push('r.reference_id=?');  params.push(ref); }
  if (search) { where.push('(r.full_name LIKE ? OR r.email LIKE ? OR r.institution LIKE ?)');
                params.push(`%${search}%`, `%${search}%`, `%${search}%`); }
  if (where.length) q += ' WHERE ' + where.join(' AND ');
  q += ' ORDER BY r.created_at DESC';
  const { results } = params.length
    ? await env.DB.prepare(q).bind(...params).all()
    : await env.DB.prepare(q).all();
  return json({ registrations: results });
}

async function adminUpdateRegistration(env, id, req) {
  const b = await body(req);
  if (!b?.status) return err('Missing status');
  await env.DB.prepare('UPDATE registrations SET status=? WHERE id=?').bind(b.status, id).run();
  return json({ success: true });
}

async function adminDeleteRegistration(env, id) {
  await env.DB.prepare('DELETE FROM registrations WHERE id=?').bind(id).run();
  return json({ success: true });
}

// ─── Admin: Feedback ───────────────────────────────────────

async function adminListFeedback(env, url) {
  const cat = url.searchParams.get('category');
  const status = url.searchParams.get('status');
  let q = 'SELECT * FROM feedback', params = [], where = [];
  if (cat)    { where.push('category=?'); params.push(cat); }
  if (status) { where.push('status=?');   params.push(status); }
  if (where.length) q += ' WHERE ' + where.join(' AND ');
  q += ' ORDER BY created_at DESC';
  const { results } = params.length
    ? await env.DB.prepare(q).bind(...params).all()
    : await env.DB.prepare(q).all();
  return json({ feedback: results });
}

async function adminUpdateFeedback(env, id, req) {
  const b = await body(req);
  if (!b?.status) return err('Missing status');
  await env.DB.prepare('UPDATE feedback SET status=? WHERE id=?').bind(b.status, id).run();
  return json({ success: true });
}

async function adminDeleteFeedback(env, id) {
  await env.DB.prepare('DELETE FROM feedback WHERE id=?').bind(id).run();
  return json({ success: true });
}

// ─── Admin: Resources ──────────────────────────────────────

async function adminListResources(env) {
  const { results } = await env.DB.prepare('SELECT * FROM resources ORDER BY category, created_at DESC').all();
  return json({ resources: results });
}

async function adminCreateResource(env, req) {
  const b = await body(req);
  if (!b) return err('Invalid JSON');
  for (const f of ['title','category','url']) if (!b[f]) return err(`Missing: ${f}`);
  const r = await env.DB.prepare(
    'INSERT INTO resources (title,category,description,url,file_type) VALUES (?,?,?,?,?)'
  ).bind(b.title, b.category, b.description||null, b.url, b.file_type||'link').run();
  return json({ success: true, id: r.meta.last_row_id }, 201);
}

async function adminUpdateResource(env, id, req) {
  const b = await body(req);
  if (!b) return err('Invalid JSON');
  return updateRow(env, 'resources', id, b,
    ['title', 'category', 'description', 'url', 'file_type'],
    ['title', 'category', 'url', 'file_type']);
}

async function adminDeleteResource(env, id) {
  await env.DB.prepare('DELETE FROM resources WHERE id=?').bind(id).run();
  return json({ success: true });
}

// ─── Admin: Coaches ────────────────────────────────────────

async function adminListCoaches(env) {
  const { results } = await env.DB.prepare('SELECT * FROM coaches ORDER BY name').all();
  return json({ coaches: results });
}

async function adminCreateCoach(env, req) {
  const b = await body(req);
  if (!b) return err('Invalid JSON');
  for (const f of ['name','title']) if (!b[f]) return err(`Missing: ${f}`);
  const r = await env.DB.prepare(
    'INSERT INTO coaches (name,title,bio,expertise,image_url,active) VALUES (?,?,?,?,?,?)'
  ).bind(b.name, b.title, b.bio||null, b.expertise||null, b.image_url||null, 1).run();
  return json({ success: true, id: r.meta.last_row_id }, 201);
}

async function adminUpdateCoach(env, id, req) {
  const b = await body(req);
  if (!b) return err('Invalid JSON');
  return updateRow(env, 'coaches', id, b,
    ['name', 'title', 'bio', 'expertise', 'image_url', 'active'],
    ['name', 'title', 'active']);
}

async function adminDeleteCoach(env, id) {
  await env.DB.prepare('DELETE FROM coaches WHERE id=?').bind(id).run();
  return json({ success: true });
}

// ─── Main Router ───────────────────────────────────────────

export default {
  async fetch(request, env, ctx) {
    const url    = new URL(request.url);
    const path   = url.pathname;
    const method = request.method;


    if (!path.startsWith('/api/')) {
      // Real pages and files never get here, only addresses that match none of them
      if (method === 'GET' || method === 'HEAD') {
        const page = await eventPage(env, url).catch((e) => console.error('Event page error:', e));
        if (page) return page;
      }
      return env.ASSETS.fetch(request);
    }

    try {
      if (/^\/api\/(admin\/)?(events|search|registrations)/.test(path)) await databaseReady(env.DB);

      // ── Admin Login ──────────────────────────────────────
      if (path === '/api/admin/login' && method === 'POST') {
        if (!env.ADMIN_KEY) {
          console.error('ADMIN_KEY is not set. Run: npx wrangler secret put ADMIN_KEY');
          return err('Admin login is not configured', 503);
        }
        if (await isLimited(env.LOGIN_LIMITER, request)) return err('Too many attempts. Please wait a minute and try again.', 429);
        const b = await body(request);
        if (b?.key === env.ADMIN_KEY) {
          const token = await signJWT({ admin: true, exp: Math.floor(Date.now()/1000) + (60*60*24) }, env.ADMIN_KEY);
          return json({ token });
        }
        return err('Invalid credentials', 401);
      }

      // ── Admin routes (/api/admin/*) ──────────────────────
      if (path.startsWith('/api/admin/')) {
        if (!(await isAdmin(request, env))) return err('Unauthorized', 401);

        let p;

        // Stats
        if (path === '/api/admin/stats' && method === 'GET') return await adminStats(env);

        // Events
        if (path === '/api/admin/events') {
          if (method === 'GET')  return await adminListEvents(env);
          if (method === 'POST') return await adminCreateEvent(env, request);
        }
        if ((p = match('/api/admin/events/:id', path))) {
          if (method === 'PUT')    return await adminUpdateEvent(env, p.id, request);
          if (method === 'DELETE') return await adminDeleteEvent(env, p.id);
        }

        // Programs
        if (path === '/api/admin/programs') {
          if (method === 'GET')  return await adminListPrograms(env);
          if (method === 'POST') return await adminCreateProgram(env, request);
        }
        if ((p = match('/api/admin/programs/:id', path))) {
          if (method === 'PUT')    return await adminUpdateProgram(env, p.id, request);
          if (method === 'DELETE') return await adminDeleteProgram(env, p.id);
        }

        // Registrations
        if (path === '/api/admin/registrations') {
          if (method === 'GET') return await adminListRegistrations(env, url);
        }
        if ((p = match('/api/admin/registrations/:id', path))) {
          if (method === 'PUT')    return await adminUpdateRegistration(env, p.id, request);
          if (method === 'DELETE') return await adminDeleteRegistration(env, p.id);
        }

        // Feedback
        if (path === '/api/admin/feedback') {
          if (method === 'GET') return await adminListFeedback(env, url);
        }
        if ((p = match('/api/admin/feedback/:id', path))) {
          if (method === 'PUT')    return await adminUpdateFeedback(env, p.id, request);
          if (method === 'DELETE') return await adminDeleteFeedback(env, p.id);
        }

        // Resources
        if (path === '/api/admin/resources') {
          if (method === 'GET')  return await adminListResources(env);
          if (method === 'POST') return await adminCreateResource(env, request);
        }
        if ((p = match('/api/admin/resources/:id', path))) {
          if (method === 'PUT')    return await adminUpdateResource(env, p.id, request);
          if (method === 'DELETE') return await adminDeleteResource(env, p.id);
        }

        // Coaches
        if (path === '/api/admin/coaches') {
          if (method === 'GET')  return await adminListCoaches(env);
          if (method === 'POST') return await adminCreateCoach(env, request);
        }
        if ((p = match('/api/admin/coaches/:id', path))) {
          if (method === 'PUT')    return await adminUpdateCoach(env, p.id, request);
          if (method === 'DELETE') return await adminDeleteCoach(env, p.id);
        }

        return err('Admin route not found', 404);
      }

      // ── Public routes (/api/*) ───────────────────────────

      if (path === '/api/search' && method === 'GET') return await globalSearch(env, url);

      if (path === '/api/programs' && method === 'GET') return await listPrograms(env);
      let p;
      if ((p = match('/api/programs/:id', path)) && method === 'GET') return await getProgram(env, p.id);

      if (path === '/api/coaches' && method === 'GET') return await listCoaches(env);

      if (path === '/api/events' && method === 'GET') return await listEvents(env, url);
      if ((p = match('/api/events/:id', path)) && method === 'GET') return await getEvent(env, p.id);

      if (path === '/api/resources' && method === 'GET') return await listResources(env, url);

      if (path === '/api/registrations' && method === 'POST') return await createRegistration(env, request);
      if (path === '/api/feedback'      && method === 'POST') return await createFeedback(env, request);

      if (path === '/api/geo' && method === 'GET') {
        const country = request.cf?.country || request.headers.get('cf-ipcountry') || 'US';
        const countryCode = String(country).toUpperCase();
        const isChina = ['CN', 'HK', 'MO', 'TW'].includes(countryCode);
        return json({ country: countryCode, isChina, defaultLang: isChina ? 'zh' : 'en' });
      }

      if (path === '/api/ping') return json({ ok: true, ts: Date.now() });

      return err('Not found', 404);

    } catch (e) {
      console.error('Worker error:', e);
      return err('Internal server error', 500);
    }
  },
};
