import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma.js';

export async function GET() {
  try {
    const similarityRecords = await prisma.complianceSimilarity.findMany({
      orderBy: { checkedAt: 'desc' }
    });

    return NextResponse.json({ success: true, similarityRecords });
  } catch (error) {
    console.error('Fetch similarity records error:', error);
    return NextResponse.json({ success: false, error: 'Gagal memuat rekam jejak similarity.' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { id, statusTindakan, catatanReviewer, reviewerName = 'Dr. Pratomo (Compliance)' } = body;

    if (!id || !statusTindakan) {
      return NextResponse.json({ success: false, error: 'ID dan Status Tindakan wajib diisi.' }, { status: 400 });
    }

    const updated = await prisma.complianceSimilarity.update({
      where: { id },
      data: {
        statusTindakan,
        catatanReviewer: catatanReviewer || '',
        reviewerName,
        resolvedAt: new Date()
      }
    });

    // Create Audit Log
    await prisma.auditLog.create({
      data: {
        actor: reviewerName,
        action: 'SIMILARITY_CHECK_ACTION',
        target: `${updated.proposalAKode} vs ${updated.proposalBKode}`,
        details: JSON.stringify({ statusTindakan, score: updated.similarityScore, catatanReviewer }),
        ipAddress: '127.0.0.1'
      }
    }).catch(() => {});

    return NextResponse.json({
      success: true,
      similarity: updated,
      message: `Tindakan compliance untuk ${updated.proposalAKode} berhasil diperbarui menjadi ${statusTindakan}.`
    });
  } catch (error) {
    console.error('Update compliance action error:', error);
    return NextResponse.json({ success: false, error: 'Gagal memperbarui status compliance.' }, { status: 500 });
  }
}
