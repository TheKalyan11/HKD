import { NextRequest, NextResponse } from 'next/server';
import {
  getRazorpayCredentials,
  saveDonationRecord,
  updateDonationRecord,
  verifyRazorpaySignature,
} from '@/lib/server/payments';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      donorData,
    } = body || {};

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        { error: 'Invalid payment payload.' },
        { status: 400 }
      );
    }

    const creds = getRazorpayCredentials();
    if (!creds) {
      return NextResponse.json(
        {
          error: 'Payment gateway secret is not configured on the frontend API.',
          code: 'MISSING_RAZORPAY_SECRET',
        },
        { status: 503 }
      );
    }

    const valid = verifyRazorpaySignature(
      String(razorpay_order_id),
      String(razorpay_payment_id),
      String(razorpay_signature),
      creds.keySecret
    );

    if (!valid) {
      return NextResponse.json(
        { error: 'Payment verification failed: Invalid signature.' },
        { status: 400 }
      );
    }

    const completedAt = new Date();
    await updateDonationRecord(String(razorpay_order_id), {
      status: 'paid',
      razorpayPaymentId: String(razorpay_payment_id),
      completedAt,
    });

    if (donorData?.name) {
      await saveDonationRecord(String(razorpay_order_id), {
        donorName: String(donorData.name),
        email: String(donorData.email || ''),
        phone: String(donorData.phone || ''),
        panNumber: String(donorData.pan || '').toUpperCase(),
        sevaCategory: String(donorData.sevaCategory || 'Temple Seva'),
        amount: Number(donorData.amount || 0),
        currency: 'INR',
        razorpayOrderId: String(razorpay_order_id),
        razorpayPaymentId: String(razorpay_payment_id),
        status: 'paid',
        createdAt: completedAt,
        completedAt,
      });
    }

    return NextResponse.json({
      success: true,
      status: 'paid',
      orderId: razorpay_order_id,
    });
  } catch (error) {
    console.error('Payment verification error:', error);
    return NextResponse.json(
      { error: 'Failed to verify transaction.' },
      { status: 500 }
    );
  }
}
