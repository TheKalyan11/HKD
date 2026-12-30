import axios from '@/lib/axios';

/**
 * Lead Submission Interface
 */
export interface LeadData {
  name: string;
  email: string;
  phone: string;
  interestType?: string;
  targetId?: string;
  message?: string;
  service?: string;
}

/**
 * Payment Order Interface
 */
export interface PaymentOrderData {
  amount: number;
  currency?: string;
  receipt: string;
  donorName: string;
  email: string;
  phone: string;
  panNumber?: string;
  sevaCategory?: string;
  receivePrasadam?: boolean;
  deliveryAddress?: any;
}

/**
 * Payment Verification Interface
 */
export interface PaymentVerificationData {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
  donorData: any;
}

async function requestSameOriginOrBackend<T>(
  path: string,
  method: 'GET' | 'POST',
  body?: unknown
): Promise<T> {
  if (typeof window !== 'undefined') {
    try {
      const res = await fetch(path, {
        method,
        headers: body ? { 'Content-Type': 'application/json' } : undefined,
        ...(body ? { body: JSON.stringify(body) } : {}),
      });

      if (res.ok) {
        return (await res.json()) as T;
      }

      // 503/404 means local Next.js API doesn't have server credentials configured; fall back to backend URL
      if (res.status !== 503 && res.status !== 404) {
        const errData = await res.json().catch(() => ({}));
        const err: any = new Error(errData?.error || `Request failed (${res.status})`);
        err.response = { status: res.status, data: errData };
        throw err;
      }
    } catch (err: any) {
      if (err?.response) {
        throw err;
      }
    }
  }

  if (method === 'GET') {
    const response = await axios.get<T>(path);
    return response.data;
  }
  const response = await axios.post<T>(path, body);
  return response.data;
}

export const apiService = {
  // CMS Leads
  submitLead: async (data: LeadData) => {
    const response = await axios.post('/api/cms/leads', data);
    return response.data;
  },

  // Payments (uses same-origin Next.js API when configured, falls back to external backend)
  createPaymentOrder: async (data: PaymentOrderData) => {
    return requestSameOriginOrBackend<any>('/api/payments/create-order', 'POST', data);
  },

  verifyPayment: async (data: PaymentVerificationData) => {
    return requestSameOriginOrBackend<any>('/api/payments/verify-payment', 'POST', data);
  },

  // CMS Content
  fetchCmsPage: async (pageId: string) => {
    const response = await axios.get(`/api/cms/pages/${pageId}`);
    return response.data;
  },

  // Thank You Page
  getDonationDetails: async (orderId: string) => {
    return requestSameOriginOrBackend<any>(
      `/api/payments/donation/${encodeURIComponent(orderId)}`,
      'GET'
    );
  },

  getReceiptUrl: (orderId: string) => {
    return `/api/payments/receipt/${encodeURIComponent(orderId)}`;
  },
};
