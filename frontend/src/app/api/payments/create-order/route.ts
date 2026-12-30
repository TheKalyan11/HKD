import { NextRequest, NextResponse } from 'next/server';
import {
  getRazorpayCredentials,
  razorpayRequest,
  saveDonationRecord,
} from '@/lib/server/payments';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      amount,
      donorName,
      email,
      phone,
      sevaCategory,
      panNumber,
      receivePrasadam,
      deliveryAddress,
      receipt,
    } = body || {};

    if (!amount || !donorName || !email || !phone || !sevaCategory) {
      return NextResponse.json(
        { error: 'Required donor fields are missing.' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(String(email).trim())) {
      return NextResponse.json(
        { error: 'Invalid email address.' },
        { status: 400 }
      );
    }

    const numericAmount = Number(amount);
    if (!Number.isFinite(numericAmount) || numericAmount < 1 || numericAmount > 500000) {
      return NextResponse.json(
        { error: 'Invalid donation amount. Allowed range is ₹1 to ₹5,00,000.' },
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

    const amountInPaise = Math.round(numericAmount * 100);
    const cleanName = String(donorName).trim();
    const cleanEmail = String(email).trim();
    const cleanPhone = String(phone).trim();
    const cleanPan = panNumber ? String(panNumber).trim().toUpperCase() : '';
    const cleanSeva = String(sevaCategory).trim();

    const order = await razorpayRequest<{ id: string; amount: number; currency: string }>(
      '/orders',
      'POST',
      {
        amount: amountInPaise,
        currency: 'INR',
        receipt: String(receipt || `receipt_${Date.now()}`).slice(0, 40),
        notes: {
          donorName: cleanName.slice(0, 120),
          email: cleanEmail.slice(0, 120),
          phone: cleanPhone.slice(0, 40),
          sevaCategory: cleanSeva.slice(0, 120),
          panNumber: cleanPan.slice(0, 20),
        },
      },
      creds
    );

    const now = new Date();
    await saveDonationRecord(order.id, {
      donorName: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      panNumber: cleanPan,
      sevaCategory: cleanSeva,
      amount: numericAmount,
      currency: 'INR',
      razorpayOrderId: order.id,
      status: 'created',
      createdAt: now,
      isSimulated: false,
      ...(receivePrasadam
        ? {
            receivePrasadam: true,
            deliveryAddress: deliveryAddress || null,
            deliveryStatus: 'Pending',
          }
        : {}),
    });

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount || amountInPaise,
      currency: order.currency || 'INR',
      keyId: creds.keyId,
      donorName: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      sevaCategory: cleanSeva,
      isSimulated: false,
    });
  } catch (error) {
    console.error('Error creating checkout order:', error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : 'Failed to initialize payment checkout.',
      },
      { status: 500 }
    );
  }
}
