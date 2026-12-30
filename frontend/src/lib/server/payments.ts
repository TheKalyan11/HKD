import crypto from 'crypto';

export interface RazorpayCredentials {
  keyId: string;
  keySecret: string;
}

interface ServiceAccount {
  project_id: string;
  client_email: string;
  private_key: string;
}

export interface DonationRecord {
  orderId: string;
  paymentId?: string;
  donorName: string;
  email: string;
  phone: string;
  panNumber?: string;
  sevaCategory: string;
  amount: number;
  currency: string;
  status: string;
  createdAt: string;
  completedAt?: string;
  receivePrasadam?: boolean;
  deliveryAddress?: Record<string, unknown> | null;
}

let cachedToken: { token: string; expiresAt: number } | null = null;

export function getRazorpayCredentials(): RazorpayCredentials | null {
  const keyId = process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || '';
  const keySecret = process.env.RAZORPAY_KEY_SECRET || '';
  if (!keyId || !keySecret) return null;
  return { keyId, keySecret };
}

export function getExternalBackendUrl(): string | null {
  const url = process.env.NEXT_PUBLIC_API_URL?.trim();
  if (!url) return null;
  return url.replace(/\/+$/, '');
}

export async function razorpayRequest<T = any>(
  path: string,
  method: 'GET' | 'POST',
  body?: Record<string, unknown>,
  creds?: RazorpayCredentials
): Promise<T> {
  const auth = creds || getRazorpayCredentials();
  if (!auth) {
    throw new Error('MISSING_RAZORPAY_CREDENTIALS');
  }

  const basicAuth = Buffer.from(`${auth.keyId}:${auth.keySecret}`).toString('base64');
  const res = await fetch(`https://api.razorpay.com/v1${path}`, {
    method,
    headers: {
      Authorization: `Basic ${basicAuth}`,
      'Content-Type': 'application/json',
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
    cache: 'no-store',
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = data?.error?.description || data?.error?.reason || `Razorpay API error (${res.status})`;
    throw new Error(msg);
  }
  return data as T;
}

export function verifyRazorpaySignature(
  orderId: string,
  paymentId: string,
  signature: string,
  secret: string
): boolean {
  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');

  const expectedBuf = Buffer.from(expected, 'utf8');
  const actualBuf = Buffer.from(signature, 'utf8');
  if (expectedBuf.length !== actualBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, actualBuf);
}

function parseServiceAccount(): ServiceAccount | null {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (!parsed.project_id || !parsed.client_email || !parsed.private_key) return null;
    return parsed as ServiceAccount;
  } catch {
    return null;
  }
}

async function getGoogleAccessToken(sa: ServiceAccount): Promise<string | null> {
  const now = Math.floor(Date.now() / 1000);
  if (cachedToken && cachedToken.expiresAt > now + 60) {
    return cachedToken.token;
  }

  try {
    const header = Buffer.from(JSON.stringify({ alg: 'RS256', typ: 'JWT' })).toString('base64url');
    const claimSet = Buffer.from(
      JSON.stringify({
        iss: sa.client_email,
        scope: 'https://www.googleapis.com/auth/datastore',
        aud: 'https://oauth2.googleapis.com/token',
        exp: now + 3600,
        iat: now,
      })
    ).toString('base64url');

    const unsignedJwt = `${header}.${claimSet}`;
    const signer = crypto.createSign('RSA-SHA256');
    signer.update(unsignedJwt);
    const signature = signer.sign(sa.private_key, 'base64url');
    const assertion = `${unsignedJwt}.${signature}`;

    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
        assertion,
      }),
      cache: 'no-store',
    });

    if (!tokenRes.ok) return null;
    const tokenData = await tokenRes.json();
    if (!tokenData.access_token) return null;

    cachedToken = {
      token: tokenData.access_token,
      expiresAt: now + (tokenData.expires_in || 3600),
    };
    return cachedToken.token;
  } catch {
    return null;
  }
}

function toFirestoreValue(val: unknown): Record<string, unknown> {
  if (val === null || val === undefined) return { nullValue: null };
  if (typeof val === 'boolean') return { booleanValue: val };
  if (typeof val === 'number') {
    return Number.isInteger(val) ? { integerValue: String(val) } : { doubleValue: val };
  }
  if (val instanceof Date) return { timestampValue: val.toISOString() };
  if (typeof val === 'object') {
    const fields: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
      if (v !== undefined) fields[k] = toFirestoreValue(v);
    }
    return { mapValue: { fields } };
  }
  return { stringValue: String(val) };
}

function fromFirestoreValue(val: Record<string, any> | undefined): unknown {
  if (!val) return undefined;
  if ('stringValue' in val) return val.stringValue;
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return Number(val.doubleValue);
  if ('booleanValue' in val) return val.booleanValue;
  if ('timestampValue' in val) return val.timestampValue;
  if ('nullValue' in val) return null;
  if ('mapValue' in val) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(val.mapValue?.fields || {})) {
      out[k] = fromFirestoreValue(v as Record<string, any>);
    }
    return out;
  }
  return undefined;
}

export async function saveDonationRecord(orderId: string, data: Record<string, unknown>): Promise<void> {
  const sa = parseServiceAccount();
  if (!sa) return;
  const token = await getGoogleAccessToken(sa);
  if (!token) return;

  try {
    const fields: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(data)) {
      if (v !== undefined) fields[k] = toFirestoreValue(v);
    }
    const url = `https://firestore.googleapis.com/v1/projects/${sa.project_id}/databases/(default)/documents/donations/${encodeURIComponent(orderId)}`;
    await fetch(url, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ fields }),
      cache: 'no-store',
    });
  } catch (err) {
    console.warn('[Firestore] Non-fatal save skipped:', err instanceof Error ? err.message : err);
  }
}

export async function updateDonationRecord(orderId: string, data: Record<string, unknown>): Promise<void> {
  const sa = parseServiceAccount();
  if (!sa) return;
  const token = await getGoogleAccessToken(sa);
  if (!token) return;

  try {
    const fields: Record<string, unknown> = {};
    const updateMask: string[] = [];
    for (const [k, v] of Object.entries(data)) {
      if (v !== undefined) {
        fields[k] = toFirestoreValue(v);
        updateMask.push(`updateMask.fieldPaths=${encodeURIComponent(k)}`);
      }
    }
    const url = `https://firestore.googleapis.com/v1/projects/${sa.project_id}/databases/(default)/documents/donations/${encodeURIComponent(orderId)}?${updateMask.join('&')}`;
    await fetch(url, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ fields }),
      cache: 'no-store',
    });
  } catch (err) {
    console.warn('[Firestore] Non-fatal update skipped:', err instanceof Error ? err.message : err);
  }
}

export async function fetchDonationRecord(orderId: string): Promise<DonationRecord | null> {
  const sa = parseServiceAccount();
  if (sa) {
    const token = await getGoogleAccessToken(sa);
    if (token) {
      try {
        const url = `https://firestore.googleapis.com/v1/projects/${sa.project_id}/databases/(default)/documents/donations/${encodeURIComponent(orderId)}`;
        const res = await fetch(url, {
          headers: { Authorization: `Bearer ${token}` },
          cache: 'no-store',
        });
        if (res.ok) {
          const doc = await res.json();
          const fields = doc.fields || {};
          return {
            orderId,
            paymentId: (fromFirestoreValue(fields.razorpayPaymentId) as string) || '',
            donorName: (fromFirestoreValue(fields.donorName) as string) || 'Generous Donor',
            email: (fromFirestoreValue(fields.email) as string) || '',
            phone: (fromFirestoreValue(fields.phone) as string) || '',
            panNumber: (fromFirestoreValue(fields.panNumber) as string) || '',
            sevaCategory: (fromFirestoreValue(fields.sevaCategory) as string) || 'Temple Seva',
            amount: Number(fromFirestoreValue(fields.amount) || 0),
            currency: (fromFirestoreValue(fields.currency) as string) || 'INR',
            status: (fromFirestoreValue(fields.status) as string) || 'created',
            createdAt: String(fromFirestoreValue(fields.createdAt) || new Date().toISOString()),
            completedAt: fromFirestoreValue(fields.completedAt)
              ? String(fromFirestoreValue(fields.completedAt))
              : undefined,
          };
        }
      } catch (err) {
        console.warn('[Firestore] Non-fatal read error:', err instanceof Error ? err.message : err);
      }
    }
  }

  // Fallback: fetch order record directly from Razorpay API if Firestore is unavailable
  const creds = getRazorpayCredentials();
  if (!creds) return null;

  try {
    const order = await razorpayRequest<any>(`/orders/${encodeURIComponent(orderId)}`, 'GET', undefined, creds);
    const notes = order.notes || {};
    let paymentId = '';
    if (order.status === 'paid') {
      const payments = await razorpayRequest<any>(
        `/orders/${encodeURIComponent(orderId)}/payments`,
        'GET',
        undefined,
        creds
      ).catch(() => null);
      const captured = payments?.items?.find((p: any) => p.status === 'captured') || payments?.items?.[0];
      if (captured?.id) paymentId = captured.id;
    }

    return {
      orderId: order.id,
      paymentId,
      donorName: notes.donorName || 'Generous Donor',
      email: notes.email || '',
      phone: notes.phone || '',
      panNumber: notes.panNumber || '',
      sevaCategory: notes.sevaCategory || 'Temple Seva',
      amount: Math.round((order.amount || 0) / 100),
      currency: order.currency || 'INR',
      status: order.status === 'paid' ? 'paid' : order.status || 'created',
      createdAt: order.created_at ? new Date(order.created_at * 1000).toISOString() : new Date().toISOString(),
      completedAt: order.status === 'paid' ? new Date().toISOString() : undefined,
    };
  } catch {
    return null;
  }
}
