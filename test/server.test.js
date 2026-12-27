import test from 'node:test';
import assert from 'node:assert/strict';
import { createAppServer } from '../src/server.js';

async function withServer(run) {
  const server = createAppServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  try {
    await run(`http://127.0.0.1:${address.port}`);
  } finally {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
}

test('serves architecture guide with safe response headers', async () => {
  await withServer(async (base) => {
    const response = await fetch(base);
    const page = await response.text();
    assert.equal(response.status, 200);
    assert.match(page, /Data sovereignty is an explicit boundary/);
    assert.match(response.headers.get('content-security-policy'), /default-src 'self'/);
    assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
  });
});

test('health check reports local service health and integration status stays unavailable', async () => {
  await withServer(async (base) => {
    const health = await fetch(`${base}/healthz`);
    assert.deepEqual(await health.json(), { status: 'ok' });
    const integration = await fetch(`${base}/integration-status`);
    const result = await integration.json();
    assert.equal(integration.status, 200);
    assert.equal(result.state, 'unavailable');
    assert.equal(result.connected, false);
  });
});

test('unknown paths and unsupported methods are explicit errors', async () => {
  await withServer(async (base) => {
    const missing = await fetch(`${base}/not-a-route`);
    assert.equal(missing.status, 404);
    assert.equal(await missing.text(), 'Not found');
    const post = await fetch(base, { method: 'POST' });
    assert.equal(post.status, 405);
    assert.equal(post.headers.get('allow'), 'GET, HEAD');
  });
});
