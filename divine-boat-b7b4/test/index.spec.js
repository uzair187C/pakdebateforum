import { env, createExecutionContext, waitOnExecutionContext } from 'cloudflare:test';
import { describe, it, expect } from 'vitest';
import worker from '../src';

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
	it('answers the health check', async () => {
		const response = await call('/api/ping', withKey);
		expect(response.status).toBe(200);
		expect((await response.json()).ok).toBe(true);
	});
});
