import { IrnotiApiError } from './errors.js';

export interface ClientOptions {
  /** `irn_live_…` or `irn_test_…`. */
  apiKey: string;
  /** Default `https://api.irnoti.com` (the client appends `/v1`). */
  baseUrl?: string;
  /** Per-request timeout in ms. Default 15000. */
  timeoutMs?: number;
  /** Extra attempts for network errors / 5xx on calls that are safe to repeat (GET, or calls with an `idempotencyKey`). Default 1. */
  retries?: number;
  fetch?: typeof fetch;
}

type Bin = Blob | Uint8Array | ArrayBuffer | string;
/** A file for multipart endpoints: bytes/text/Blob, or `{ name, data, type? }` to choose the filename. */
export type FileInput = Bin | { name: string; data: Bin; type?: string };

export type Query = Record<string, unknown>;

/** Static description of one endpoint; produced by the generator. */
export interface Op {
  /** HTTP method. */
  m: string;
  /** Path with `{placeholders}`. */
  p: string;
  /** Names that travel in the query string. */
  q?: string[];
  /** Names that are uploaded as files (multipart). */
  f?: string[];
}

const toBlob = (d: Bin, type?: string): Blob => (d instanceof Blob ? d : new Blob([d as BlobPart], type ? { type } : undefined));
const wire = (v: unknown): unknown => (v instanceof Date ? v.toISOString() : v);

/** the only POST endpoints where the server deduplicates on Idempotency-Key. */
const IDEMPOTENT_PATHS = /^\/(sms\/(send|pattern|sos)|project-sms\/(send|pattern)|email\/send|botbuilder\/bots\/[^\/]+\/(send|otp)|number-banks\/send|video\/jobs)$/;

/** A 429 asking for a longer wait than this (seconds) is returned to the caller instead. */
const MAX_RETRY_AFTER = 10;

/** Low-level transport; use the typed resources on {@link Irnoti} instead (or `irnoti.request` for a raw call). */
export class Transport {
  private readonly base: string;
  private readonly f: typeof fetch;
  constructor(private readonly o: ClientOptions) {
    if (!o.apiKey) throw new Error('irnoti: apiKey is required');
    this.base = (o.baseUrl ?? 'https://api.irnoti.com').replace(/\/+$/, '') + '/v1';
    this.f = o.fetch ?? fetch;
  }

  /** Calls a generated operation: fills the path, then sorts `params` into query / headers / files / JSON body. */
  call<T = any>(op: Op, pathArgs: Array<string | number>, params: object = {}): Promise<T> {
    let i = 0;
    const path = op.p.replace(/\{\w+\}/g, () => encodeURIComponent(String(pathArgs[i++])));
    const query: Query = {};
    const body: Record<string, unknown> = {};
    const files: Record<string, FileInput> = {};
    const headers: Record<string, string> = {};
    const readOnly = op.m === 'GET' || op.m === 'HEAD';
    for (const [k, raw] of Object.entries(params as Record<string, unknown>)) {
      if (raw === undefined || raw === null) continue;
      if (k === 'idempotencyKey') headers['Idempotency-Key'] = String(raw);
      else if (op.f?.includes(k)) files[k] = raw as FileInput;
      else if (op.q?.includes(k) || readOnly) query[k] = wire(raw);
      else body[k] = wire(raw);
    }
    if (Object.keys(files).length) {
      const form = new FormData();
      for (const [k, v] of Object.entries(body)) form.append(k, typeof v === 'object' ? JSON.stringify(v) : String(v));
      for (const [k, v] of Object.entries(files)) {
        const named = typeof v === 'object' && v !== null && 'name' in v && 'data' in v;
        const file = named ? (v as { name: string; data: Bin; type?: string }) : { name: k, data: v as Bin };
        form.append(k, toBlob(file.data, (file as { type?: string }).type), file.name);
      }
      return this.request<T>(op.m, path, { query, headers, form });
    }
    // POST/PUT/PATCH always carry a JSON body (possibly `{}`); DELETE only when there is something to send.
    const sendBody = op.m === 'POST' || op.m === 'PUT' || op.m === 'PATCH' || Object.keys(body).length > 0;
    return this.request<T>(op.m, path, { query, headers, body: sendBody ? body : undefined });
  }

  async request<T = any>(method: string, path: string, opts: { query?: Query; body?: unknown; headers?: Record<string, string>; form?: FormData } = {}): Promise<T> {
    const url = new URL(this.base + path);
    for (const [k, v] of Object.entries(opts.query ?? {})) {
      if (v === undefined || v === null) continue;
      if (Array.isArray(v)) for (const x of v) url.searchParams.append(k, String(wire(x)));
      else url.searchParams.set(k, typeof v === 'object' ? JSON.stringify(v) : String(wire(v)));
    }
    const headers: Record<string, string> = { Authorization: `Bearer ${this.o.apiKey}`, Accept: 'application/json', ...opts.headers };
    let body: BodyInit | undefined;
    if (opts.form) body = opts.form;
    else if (opts.body !== undefined) { headers['Content-Type'] = 'application/json'; body = JSON.stringify(opts.body); }

    // A network error or 5xx leaves the outcome unknown: only calls safe to repeat are sent again.
    const repeatable = method === 'GET' || method === 'HEAD' || ('Idempotency-Key' in headers && IDEMPOTENT_PATHS.test(path));
    const attempts = 1 + (this.o.retries ?? 1);
    let last: unknown;
    for (let i = 0; i < attempts; i++) {
      try {
        const res = await this.f(url, { method, headers, body, signal: AbortSignal.timeout(this.o.timeoutMs ?? 15_000) });
        // A rate-limited request never ran, so any method may be sent again.
        const after = res.headers.get('retry-after') ?? '';
        if (res.status === 429 && i < attempts - 1 && /^\d+$/.test(after) && Number(after) <= MAX_RETRY_AFTER) {
          await new Promise((done) => setTimeout(done, Number(after) * 1000));
          continue;
        }
        if (res.status >= 500 && repeatable && i < attempts - 1) { last = new IrnotiApiError(`HTTP ${res.status}`, res.status, ''); continue; }
        return await this.unwrap<T>(res);
      } catch (e) {
        if (e instanceof IrnotiApiError || !repeatable) throw e;
        last = e;
      }
    }
    throw last;
  }

  private async unwrap<T>(res: Response): Promise<T> {
    const type = res.headers.get('content-type') ?? '';
    if (res.ok && !type.includes('json') && type !== '') {
      if (type.startsWith('text/')) return (await res.text()) as T;
      return new Uint8Array(await res.arrayBuffer()) as T;
    }
    const text = await res.text();
    let json: any;
    try { json = text ? JSON.parse(text) : undefined; } catch { json = undefined; }
    if (!res.ok) {
      const m = json?.message;
      const message = Array.isArray(m) ? m.join(' ') : typeof m === 'string' && m ? m : `irnoti API error (HTTP ${res.status})`;
      throw new IrnotiApiError(message, res.status, String(json?.code ?? ''), json?.details);
    }
    return json as T;
  }
}
