import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Irnoti } from '../src/index.js';
import { operations } from './operations.generated.js';

// Contract test: every operation of the API reference must reach the right HTTP method and path.
test('every operation hits its documented route', async () => {
  assert.ok(operations.length > 100);
  for (const op of operations) {
    let seen = { method: '', path: '' };
    const client = new Irnoti({
      apiKey: 'irn_test_x',
      fetch: (async (url: URL, init: RequestInit) => {
        seen = { method: String(init.method), path: url.pathname };
        return new Response('{}', { status: 200, headers: { 'content-type': 'application/json' } });
      }) as unknown as typeof fetch,
    });
    const args = op.pathParams.map((_, i) => `id${i}`);
    await (client as any)[op.prop][op.name](...args, {});
    let n = 0;
    const expected = '/v1' + op.path.replace(/\{\w+\}/g, () => `id${n++}`);
    assert.deepEqual(seen, { method: op.method, path: expected }, `${op.prop}.${op.name}`);
  }
});

test('operation names are unique per resource', () => {
  const seen = new Set<string>();
  for (const op of operations) {
    const k = `${op.prop}.${op.name}`;
    assert.ok(!seen.has(k), k);
    seen.add(k);
  }
});
