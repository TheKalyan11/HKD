import { NextRequest, NextResponse } from 'next/server';
import {
  fetchDonationRecord,
  getRazorpayCredentials,
} from '@/lib/server/payments';

export async function GET(
  _req: NextRequest,
  { params }: { params: { orderId: string } }
) {
  try {
    const orderId = params.orderId;
    if (!orderId) {
      return NextResponse.json({ error: 'Order ID is required.' }, { status: 400 });
    }

    if (!getRazorpayCredentials() && !process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
      return NextResponse.json(
        { error: 'Frontend payment lookup not configured.', code: 'MISSING_RAZORPAY_SECRET' },
        { status: 503 }
      );
    }

    const record = await fetchDonationRecord(orderId);
    if (!record) {
      return NextResponse.json({ error: 'Donation not found.' }, { status: 404 });
    }

    return NextResponse.json(record);
  } catch (error) {
    console.error('Error fetching donation details:', error);
    return NextResponse.json(
      { error: 'Failed to fetch donation details.' },
      { status: 500 }
    );
  }
}
