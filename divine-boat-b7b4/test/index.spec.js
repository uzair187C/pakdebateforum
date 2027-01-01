import { env, createExecutionContext, waitOnExecutionContext } from 'cloudflare:test';
import { beforeAll, beforeEach, describe, it, expect } from 'vitest';
import worker, { effectiveStatus } from '../src';
import { applyChanges, newEvent } from '../src/database-changes.js';
import schema from '../schema.sql?raw';

const KEY = 'key-used-only-in-tests';
const OLD_PUBLIC_KEY = 'local-admin-2024';
const withKey = { ...env, ADMIN_KEY: KEY };
const withoutKey = { ...env, ADMIN_KEY: undefined };

async function call(path, bindings, init) {
	const ctx = createExecutionContext();
	const response = await worker.fetch(new Request(`http://example.com${path}`, init), bindings, ctx);
	await waitOnExecutionContext(ctx);
	return response;
}

const login = (key, bindings) =>
	call('/api/admin/login', bindings, { method: 'POST', body: JSON.stringify({ key }) });

const adminRoute = (token, bindings) =>
	call('/api/admin/not-a-route', bindings, { headers: { Authorization: `Bearer ${token}` } });

describe('admin login', () => {
	it('gives a working token for the right key', async () => {
		const response = await login(KEY, withKey);
		expect(response.status).toBe(200);
		const { token } = await response.json();
		// 404 rather than 401: the token was accepted, and the route does not exist.
		expect((await adminRoute(token, withKey)).status).toBe(404);
	});

	it('refuses a wrong key and the key that used to be in the code', async () => {
		expect((await login('wrong', withKey)).status).toBe(401);
		expect((await login(OLD_PUBLIC_KEY, withKey)).status).toBe(401);
	});

	it('stays closed when no key is set', async () => {
		expect((await login(OLD_PUBLIC_KEY, withoutKey)).status).toBe(503);
		expect((await login(undefined, withoutKey)).status).toBe(503);
	});

	it('refuses admin routes without a valid token', async () => {
		expect((await call('/api/admin/registrations', withKey)).status).toBe(401);
		expect((await adminRoute('made.up.token', withKey)).status).toBe(401);
	});

	it('refuses a token signed with another key', async () => {
		const { token } = await (await login(KEY, withKey)).json();
		expect((await adminRoute(token, { ...env, ADMIN_KEY: 'a-new-key' })).status).toBe(401);
		expect((await adminRoute(token, withoutKey)).status).toBe(401);
	});
});

describe('public routes', () => {
	it('does not let other websites read its answers', async () => {
		const response = await call('/api/ping', withKey);
		expect(response.headers.get('Access-Control-Allow-Origin')).toBeNull();
	});

	it('answers the health check', async () => {
		const response = await call('/api/ping', withKey);
		expect(response.status).toBe(200);
		expect((await response.json()).ok).toBe(true);
	});
});

describe('event status', () => {
	const event = { status: 'open', date_start: '2026-03-10', date_end: '2026-03-12', registration_deadline: '2026-03-01' };

	it('follows the dates as well as the saved status', () => {
		expect(effectiveStatus(event, '2026-03-01')).toBe('open');
		expect(effectiveStatus(event, '2026-03-02')).toBe('closed');
		expect(effectiveStatus(event, '2026-03-12')).toBe('closed');
		expect(effectiveStatus(event, '2026-03-13')).toBe('completed');
		expect(effectiveStatus({ ...event, status: 'upcoming' }, '2026-03-05')).toBe('upcoming');
		expect(effectiveStatus({ ...event, status: 'cancelled' }, '2026-03-13')).toBe('cancelled');
		expect(effectiveStatus({ status: 'open', date_start: '2026-03-10' }, '2026-03-10')).toBe('open');
	});
});

describe('with data', () => {
	const DB = env.DB;
	const post = (path, data, bindings = withKey) => call(path, bindings, { method: 'POST', body: JSON.stringify(data) });
	const person = {
		type: 'event', reference_id: 1, full_name: 'Test Person', email: 'test@example.com',
		phone: 'discord: test', institution: 'N/A', team_slots: 3, judge_slots: 2,
	};

	beforeAll(async () => {
		const statements = schema.replace(/--.*$/gm, '').split(';').map((s) => s.trim()).filter(Boolean);
		await DB.batch(statements.map((s) => DB.prepare(s)));
		await applyChanges(DB);
	});

	beforeEach(async () => {
		await DB.batch(['registrations', 'feedback', 'events', 'programs', 'coaches'].map((t) => DB.prepare(`DELETE FROM ${t}`)));
		const add = DB.prepare(
			'INSERT INTO events (id, slug, title, type, date_start, date_end, registration_deadline, status) VALUES (?,?,?,?,?,?,?,?)'
		);
		await DB.batch([
			add.bind(1, 'next', 'Next Open', 'tournament', '2999-01-10', '2999-01-12', '2999-01-01', 'open'),
			add.bind(2, 'old', 'Old Open', 'tournament', '2020-01-10', null, null, 'open'),
			add.bind(3, 'older', 'Older Open', 'tournament', '2019-01-10', null, null, 'upcoming'),
			add.bind(4, 'soon', 'Soon', 'camp', '2999-02-10', null, null, 'upcoming'),
		]);
	});

	it('lists what is next first, then past events from the latest back', async () => {
		const list = async (q) => (await (await call(`/api/events${q}`, withKey)).json()).events.map((e) => e.slug);
		expect(await list('?status=all')).toEqual(['next', 'soon', 'old', 'older']);
		expect(await list('')).toEqual(['next', 'soon']);
		expect(await list('?status=completed')).toEqual(['old', 'older']);
	});

	it('takes sign-ups for open events only, once per email', async () => {
		expect((await post('/api/registrations', person)).status).toBe(201);
		expect((await post('/api/registrations', { ...person, email: ' TEST@example.com ' })).status).toBe(409);
		expect((await post('/api/registrations', { ...person, reference_id: 2 })).status).toBe(409);
		expect((await post('/api/registrations', { ...person, reference_id: 4 })).status).toBe(409);
		expect((await post('/api/registrations', { ...person, reference_id: 99 })).status).toBe(404);
	});

	it('saves team and judge slots for a tournament, and insists on them', async () => {
		expect((await post('/api/registrations', person)).status).toBe(201);
		expect(await DB.prepare('SELECT * FROM registrations WHERE email=?').bind(person.email).first()).toMatchObject({ team_slots: 3, judge_slots: 2, phone: 'discord: test' });
		const other = { ...person, email: 'other@example.com' };
		for (const bad of [{ team_slots: 0 }, { team_slots: 1.5 }, { team_slots: undefined }, { judge_slots: -1 }, { judge_slots: null }, { phone: '' }, { institution: ' ' }]) {
			expect((await post('/api/registrations', { ...other, ...bad })).status).toBe(400);
		}
		expect((await post('/api/registrations', { ...other, team_slots: 1, judge_slots: 0 })).status).toBe(201);
	});

	it('leaves sign-ups to the event\'s own form when it has one', async () => {
		await DB.prepare("UPDATE events SET registration_url='https://forms.example/a' WHERE id=1").run();
		expect((await post('/api/registrations', person)).status).toBe(409);
		const { event } = await (await call('/api/events/next', withKey)).json();
		expect(event.registration_url).toBe('https://forms.example/a');
	});

	it('gives each event a page at its short address', async () => {
		const ASSETS = { fetch: async (r) => (new URL(r.url).pathname === '/event'
			? new Response('<head><title>Event</title></head>', { headers: { 'Content-Type': 'text/html' } })
			: new Response('missing', { status: 404 })) };
		const site = { ...withKey, ASSETS };
		await DB.prepare(`UPDATE events SET title='A "B" <c>', description='D' WHERE id=1`).run();
		const page = await call('/next', site);
		expect(page.status).toBe(200);
		const html = await page.text();
		expect(html).toContain('<title>A "B" &lt;c&gt; — Pak Debate Forum</title>');
		expect(html).toContain('<link rel="canonical" href="https://pakdebateforum.com/next" />');
		expect(html).toContain('content="A &quot;B&quot; &lt;c> — Pak Debate Forum"');
		for (const old of ['/next/', '/NEXT']) {
			const moved = await call(`${old}?lang=zh`, site, { redirect: 'manual' });
			expect(moved.status).toBe(301);
			expect(moved.headers.get('Location')).toBe('http://example.com/next?lang=zh');
		}
		await DB.prepare("UPDATE events SET slug='rdo' WHERE id=4").run();
		expect((await call('/ramadan-debate-open-2027', site, { redirect: 'manual' })).headers.get('Location')).toBe('http://example.com/rdo');
		expect((await (await call('/api/events/ramadan-debate-open-2027', site)).json()).event.slug).toBe('rdo');
		for (const path of ['/nothing', '/1', '/next/more']) expect((await call(path, site)).status).toBe(404);
	});

	it('saves every event field an admin fills in', async () => {
		const { token } = await (await login(KEY, withKey)).json();
		const extra = { fee_note: 'PKR 1 per team', registration_url: 'https://forms.example/b', image_url: '/p.webp', details: '## A\nB: C', featured: 1 };
		const response = await call('/api/admin/events', withKey, {
			method: 'POST', headers: { Authorization: `Bearer ${token}` },
			body: JSON.stringify({ slug: 'new', title: 'New', type: 'tournament', date_start: '2999-03-01', ...extra }),
		});
		expect(response.status).toBe(201);
		expect(await DB.prepare("SELECT * FROM events WHERE slug='new'").first()).toMatchObject(extra);
	});

	it('explains what is wrong with a new event', async () => {
		const { token } = await (await login(KEY, withKey)).json();
		const ASSETS = { fetch: async (r) => new Response('', { status: new URL(r.url).pathname === '/about' ? 200 : 404 }) };
		const good = { slug: 'spring', title: 'Spring', type: 'tournament', date_start: '2999-03-02' };
		const add = (data) => call('/api/admin/events', { ...withKey, ASSETS }, {
			method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify({ ...good, ...data }),
		});
		for (const bad of [{ title: '' }, { slug: 'a b' }, { slug: '2027' }, { type: 'party' }, { status: 'opne' }, { date_start: '2 March' }, { date_end: '2999-03-01' }]) {
			expect((await add(bad)).status).toBe(400);
		}
		for (const slug of ['next', 'NEXT', 'about', 'api']) expect((await add({ slug })).status).toBe(409);
		expect((await add({})).status).toBe(201);
	});

	it('adds an event from the code', async () => {
		const change = newEvent('test', { slug: 'coded', title: 'Coded', type: 'camp', date_start: '2999-05-01' });
		await DB.batch([...(await change.statements(DB)), ...(await change.statements(DB))]);
		expect((await DB.prepare("SELECT title, status FROM events WHERE slug='coded'").all()).results).toEqual([{ title: 'Coded', status: 'upcoming' }]);
	});

	it('updates an older database once, and leaves later admin edits alone', async () => {
		await DB.batch(['DROP TABLE events', 'DROP TABLE applied_changes',
			`CREATE TABLE events (id INTEGER PRIMARY KEY AUTOINCREMENT, slug TEXT UNIQUE NOT NULL, title TEXT NOT NULL, type TEXT NOT NULL,
				description TEXT, venue TEXT, city TEXT, date_start TEXT NOT NULL, date_end TEXT, registration_deadline TEXT,
				max_participants INTEGER, fee INTEGER DEFAULT 0, status TEXT NOT NULL DEFAULT 'upcoming', program_id INTEGER, created_at TEXT)`,
			"INSERT INTO events (slug, title, type, date_start) VALUES ('kept', 'Kept', 'camp', '2020-01-01')",
		].map((s) => DB.prepare(s)));
		await Promise.all([applyChanges(DB), applyChanges(DB)]);
		const slugs = async () => (await DB.prepare('SELECT slug FROM events ORDER BY id').all()).results.map((e) => e.slug);
		expect(await slugs()).toEqual(['kept', 'rdo']);
		const event = await DB.prepare("SELECT * FROM events WHERE slug='rdo'").first();
		expect(event).toMatchObject({ featured: 1, status: 'open', registration_url: null, image_url: '/assets/events/ramadan-debate-open-art.webp' });
		expect(event.details).toContain('\n### Day 1: Friday, 12 February\n');
		await DB.prepare("DELETE FROM events WHERE slug='rdo'").run();
		await applyChanges(DB);
		expect(await slugs()).toEqual(['kept']);
	});

	it('refuses bad form input and quietly drops bots', async () => {
		const count = async () => (await DB.prepare('SELECT COUNT(*) AS c FROM feedback').first()).c;
		const note = { name: 'Test', email: 'test@example.com', category: 'general', message: 'Hello' };
		expect((await post('/api/feedback', { ...note, email: 'not-an-email' })).status).toBe(400);
		expect((await post('/api/feedback', { ...note, message: '   ' })).status).toBe(400);
		expect((await post('/api/feedback', { ...note, message: 'x'.repeat(5001) })).status).toBe(400);
		expect((await post('/api/feedback', { ...note, name: { a: 1 } })).status).toBe(400);
		expect((await post('/api/feedback', { ...note, website: 'spam.example' })).status).toBe(201);
		expect(await count()).toBe(0);
		expect((await post('/api/feedback', note)).status).toBe(201);
		expect(await count()).toBe(1);
	});

	it('limits repeated attempts', async () => {
		const full = { limit: async () => ({ success: false }) };
		expect((await post('/api/feedback', {}, { ...withKey, FORM_LIMITER: full })).status).toBe(429);
		expect((await post('/api/registrations', person, { ...withKey, FORM_LIMITER: full })).status).toBe(429);
		expect((await login(KEY, { ...withKey, LOGIN_LIMITER: full })).status).toBe(429);
	});

	it('changes only the fields an admin sends', async () => {
		const { token } = await (await login(KEY, withKey)).json();
		const put = (data) => call('/api/admin/events/1', withKey, {
			method: 'PUT', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(data),
		});
		const row = () => DB.prepare('SELECT * FROM events WHERE id=1').first();
		await put({ status: 'closed' });
		expect(await row()).toMatchObject({ status: 'closed', date_end: '2999-01-12', registration_deadline: '2999-01-01' });
		await put({ registration_deadline: null, title: '' });
		expect(await row()).toMatchObject({ title: 'Next Open', date_end: '2999-01-12', registration_deadline: null });
	});
});
