import { NextRequest, NextResponse } from 'next/server';
import { jsPDF } from 'jspdf';
import {
  fetchDonationRecord,
  getExternalBackendUrl,
  getRazorpayCredentials,
} from '@/lib/server/payments';

export async function GET(
  _req: NextRequest,
  { params }: { params: { orderId: string } }
) {
  const orderId = params.orderId;
  if (!orderId) {
    return NextResponse.json({ error: 'Order ID is required.' }, { status: 400 });
  }

  try {
    if (!getRazorpayCredentials() && !process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
      const externalUrl = getExternalBackendUrl();
      if (externalUrl) {
        return NextResponse.redirect(`${externalUrl}/api/payments/receipt/${encodeURIComponent(orderId)}`);
      }
      return NextResponse.json({ error: 'Receipt service unavailable.' }, { status: 503 });
    }

    const donation = await fetchDonationRecord(orderId);
    if (!donation) {
      return NextResponse.json({ error: 'Donation not found.' }, { status: 404 });
    }

    if (donation.status !== 'paid') {
      return NextResponse.json(
        { error: 'Receipt is only available for successful payments.' },
        { status: 400 }
      );
    }

    const doc = new jsPDF({ unit: 'pt', format: 'a4' });

    // Top saffron accent band
    doc.setFillColor(255, 153, 51);
    doc.rect(0, 0, 595.28, 16, 'F');

    // Header
    doc.setTextColor(26, 26, 26);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(20);
    doc.text('HARE KRISHNA MOVEMENT DEHRADUN', 297.64, 56, { align: 'center' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(90, 90, 90);
    doc.text('Cow Protection (Gau Seva), Annadana & Spiritual Welfare Programs', 297.64, 74, {
      align: 'center',
    });

    doc.setDrawColor(226, 232, 240);
    doc.line(48, 92, 547.28, 92);

    doc.setTextColor(230, 81, 0);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(15);
    doc.text('DONATION RECEIPT & CERTIFICATE', 297.64, 120, { align: 'center' });

    const dateStr = new Date(donation.completedAt || donation.createdAt).toLocaleDateString('en-IN');

    doc.setTextColor(45, 55, 72);
    doc.setFontSize(11);

    doc.setFont('helvetica', 'bold');
    doc.text('Receipt No:', 48, 156);
    doc.setFont('helvetica', 'normal');
    doc.text(`HKD-${orderId.slice(0, 14).toUpperCase()}`, 130, 156);

    doc.setFont('helvetica', 'bold');
    doc.text('Date:', 370, 156);
    doc.setFont('helvetica', 'normal');
    doc.text(dateStr, 415, 156);

    doc.setFont('helvetica', 'bold');
    doc.text('Donor Name:', 48, 178);
    doc.setFont('helvetica', 'normal');
    doc.text(donation.donorName || 'Generous Donor', 130, 178);

    if (donation.email) {
      doc.setFont('helvetica', 'bold');
      doc.text('Email:', 370, 178);
      doc.setFont('helvetica', 'normal');
      doc.text(donation.email, 415, 178);
    }

    if (donation.phone) {
      doc.setFont('helvetica', 'bold');
      doc.text('Contact No:', 48, 200);
      doc.setFont('helvetica', 'normal');
      doc.text(donation.phone, 130, 200);
    }

    if (donation.panNumber) {
      doc.setFont('helvetica', 'bold');
      doc.text('PAN No:', 370, 200);
      doc.setFont('helvetica', 'normal');
      doc.text(donation.panNumber.toUpperCase(), 415, 200);
    }

    // Highlight box
    doc.setFillColor(255, 251, 242);
    doc.setDrawColor(255, 153, 51);
    doc.rect(48, 226, 499.28, 74, 'FD');

    doc.setTextColor(45, 55, 72);
    doc.setFont('helvetica', 'bold');
    doc.text('Seva Category / Purpose', 68, 250);
    doc.setFont('helvetica', 'normal');
    doc.text(donation.sevaCategory || 'Temple Seva', 68, 272);

    doc.setFont('helvetica', 'bold');
    doc.text('Contribution Amount', 370, 250);
    doc.setFontSize(14);
    doc.setTextColor(230, 81, 0);
    doc.text(`INR Rs. ${Number(donation.amount || 0).toLocaleString('en-IN')}.00`, 370, 274);

    doc.setTextColor(74, 85, 104);
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(10);
    doc.text(
      'Thank you for your generous seva. Your contribution supports cow protection, sanctified Annadana prasadam, and spiritual welfare initiatives.',
      48,
      332,
      { maxWidth: 499.28 }
    );

    if (donation.paymentId) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(113, 128, 150);
      doc.text(`Transaction ID: ${donation.paymentId}   |   Order ID: ${orderId}`, 48, 376);
    }

    const pdfArrayBuffer = doc.output('arraybuffer');
    return new NextResponse(Buffer.from(pdfArrayBuffer), {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="HKD_Receipt_${orderId}.pdf"`,
        'Cache-Control': 'no-store',
      },
    });
  } catch (error) {
    console.error('Error serving receipt:', error);
    return NextResponse.json({ error: 'Failed to generate receipt.' }, { status: 500 });
  }
}
