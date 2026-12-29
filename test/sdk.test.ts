import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { Irnoti, IrnotiApiError, parseWebhook, verifyWebhook } from '../src/index.js';

interface Seen { url: URL; init: RequestInit }
function fake(replies: Array<Response | Error>) {
  const calls: Seen[] = [];
  const f = (async (url: URL, init: RequestInit) => {
    calls.push({ url, init });
    const r = replies.shift() ?? new Response('{}', { headers: { 'content-type': 'application/json' } });
    if (r instanceof Error) throw r;
    return r;
  }) as unknown as typeof fetch;
  return { calls, f };
}
const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { 'content-type': 'application/json' } });
const make = (replies: Array<Response | Error> = [], o: object = {}) => {
  const { calls, f } = fake(replies);
  return { calls, irnoti: new Irnoti({ apiKey: 'irn_test_k', fetch: f, ...o }) };
};

test('sends the bearer key to /v1 and splits params into JSON body', async () => {
  const { calls, irnoti } = make([json({ batchId: '1', count: 1, totalPrice: '1960', replayed: false })]);
  const r = await irnoti.sms.send({ lineId: 'sandbox', to: '09121234567', text: 'Hi', scheduledAt: new Date('2030-01-01T00:00:00Z') });
  assert.equal(r.batchId, '1');
  const { url, init } = calls[0];
  assert.equal(url.href, 'https://api.irnoti.com/v1/sms/send');
  assert.equal((init.headers as Record<string, string>).Authorization, 'Bearer irn_test_k');
  assert.deepEqual(JSON.parse(String(init.body)), { lineId: 'sandbox', to: '09121234567', text: 'Hi', scheduledAt: '2030-01-01T00:00:00.000Z' });
});

test('path params are url-encoded and GET params go to the query string', async () => {
  const { calls, irnoti } = make([json([])]);
  await irnoti.sms.listMessages({ take: 5, before: 'a b' });
  assert.equal(calls[0].url.search, '?take=5&before=a+b');
  const again = make([json({})]);
  await again.irnoti.sms.getMessage('x/y');
  assert.equal(again.calls[0].url.pathname, '/v1/sms/messages/x%2Fy');
});

test('idempotencyKey becomes a header and makes a send retryable', async () => {
  const { calls, irnoti } = make([json({ message: 'boom' }, 503), json({ batchId: '9' })], { retries: 1 });
  const r = await irnoti.sms.send({ to: '0912', text: 'x', idempotencyKey: 'k1' });
  assert.equal(r.batchId, '9');
  assert.equal(calls.length, 2);
  assert.equal((calls[0].init.headers as Record<string, string>)['Idempotency-Key'], 'k1');
  assert.ok(!('idempotencyKey' in JSON.parse(String(calls[0].init.body))));
});

test('sends without a key are never retried', async () => {
  const { calls, irnoti } = make([json({ message: 'boom' }, 503), json({})]);
  await assert.rejects(irnoti.sms.send({ to: '0912', text: 'x' }), (e: unknown) => e instanceof IrnotiApiError && e.isServerError);
  assert.equal(calls.length, 1);
});

test('GET retries on network errors', async () => {
  const { calls, irnoti } = make([new Error('socket'), json({ balance: '5' })]);
  assert.deepEqual(await irnoti.wallet.get(), { balance: '5' });
  assert.equal(calls.length, 2);
});

test('error mapping keeps status, code and details', async () => {
  const { irnoti } = make([json({ code: 'invalid_recipients', message: ['bad number'], details: ['0912'] }, 422)]);
  try {
    await irnoti.sms.send({ to: '0912', text: 'x' });
    assert.fail('should throw');
  } catch (e) {
    assert.ok(e instanceof IrnotiApiError);
    assert.equal(e.status, 422);
    assert.equal(e.code, 'invalid_recipients');
    assert.equal(e.message, 'bad number');
    assert.deepEqual(e.details, ['0912']);
    assert.ok(e.isValidationError && e.isInvalidRecipients);
  }
  const bal = make([json({}, 402)]);
  await assert.rejects(bal.irnoti.sms.send({ to: '1', text: 'x' }), (e: unknown) => e instanceof IrnotiApiError && e.isInsufficientBalance);
});

test('multipart upload sends the file and the other fields', async () => {
  const { calls, irnoti } = make([json({ added: 1 })]);
  await irnoti.phonebook.importContacts('12', { file: { name: 'c.csv', data: '0912,Ali' } });
  const form = calls[0].init.body as FormData;
  assert.ok(form instanceof FormData);
  assert.equal((form.get('file') as File).name, 'c.csv');
  assert.equal(await (form.get('file') as File).text(), '0912,Ali');
});

test('non-JSON answers come back as text or bytes', async () => {
  const csv = make([new Response('a,b\n1,2', { headers: { 'content-type': 'text/csv' } })]);
  assert.equal(await csv.irnoti.email.outboundCsv(), 'a,b\n1,2');
  const bin = make([new Response(new Uint8Array([1, 2, 3]), { headers: { 'content-type': 'audio/mpeg' } })]);
  assert.deepEqual([...(await bin.irnoti.tts.sayPost({ text: 'hi' }) as Uint8Array)], [1, 2, 3]);
});

test('withApiKey returns an independent client', async () => {
  const { calls, irnoti } = make([json({}), json({})]);
  const other = irnoti.withApiKey('irn_live_other');
  await other.wallet.get();
  assert.equal((calls[0].init.headers as Record<string, string>).Authorization, 'Bearer irn_live_other');
});

test('raw request escape hatch', async () => {
  const { calls, irnoti } = make([json({ ok: true })]);
  assert.deepEqual(await irnoti.request('post', '/future/thing', { body: { a: 1 } }), { ok: true });
  assert.equal(calls[0].url.pathname, '/v1/future/thing');
});

test('apiKey is required', () => {
  assert.throws(() => new Irnoti({ apiKey: '' }), /apiKey is required/);
});

const secret = 'whsec_test';
const sign = (body: string, t = Math.floor(Date.now() / 1000)) => `t=${t},v1=${createHmac('sha256', secret).update(`${t}.${body}`).digest('hex')}`;

test('webhook verification', () => {
  const body = JSON.stringify({ id: 'e1', event: 'message.delivered', createdAt: 'now', data: {} });
  assert.ok(verifyWebhook(body, sign(body), secret));
  assert.ok(!verifyWebhook(body + ' ', sign(body), secret));
  assert.ok(!verifyWebhook(body, sign(body, 1), secret));
  assert.ok(!verifyWebhook(body, 'garbage', secret));
  assert.equal(parseWebhook(body, sign(body), secret).event, 'message.delivered');
  assert.throws(() => parseWebhook(body, 'garbage', secret), /Invalid irnoti webhook signature/);
});

const limited = (after: string) => new Response('{}', { status: 429, headers: { 'content-type': 'application/json', 'retry-after': after } });

test('a short 429 is waited out, even for a send without a key', async () => {
  const { calls, irnoti } = make([limited('0'), json({ batchId: '9' })]);
  assert.equal((await irnoti.sms.send({ to: '0912', text: 'x' })).batchId, '9');
  assert.equal(calls.length, 2);
});

test('a 429 asking for a long wait is returned at once', async () => {
  const { calls, irnoti } = make([limited('3600'), json({})]);
  await assert.rejects(irnoti.wallet.get(), (e: unknown) => e instanceof IrnotiApiError && e.status === 429);
  assert.equal(calls.length, 1);
});

test('a key does not make an endpoint that ignores it retryable', async () => {
  const { calls, irnoti } = make([json({ message: 'boom' }, 503), json({})]);
  await assert.rejects(irnoti.request('POST', '/phonebook/groups', { headers: { 'Idempotency-Key': 'k1' } }));
  assert.equal(calls.length, 1);
});
