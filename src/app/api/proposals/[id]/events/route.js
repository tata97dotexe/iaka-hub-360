import { NextResponse } from 'next/server';
import { prisma } from '../../../../../lib/prisma.js';

export async function GET(request, { params }) {
  try {
    const { id } = params;
    const proposal = await prisma.proposal.findFirst({
      where: { OR: [{ id }, { kode: id }] }
    });

    if (!proposal) {
      return NextResponse.json({ success: false, error: 'Proposal tidak ditemukan.' }, { status: 404 });
    }

    const events = await prisma.proposalEvent.findMany({
      where: { proposalId: proposal.id },
      orderBy: { tanggal: 'desc' }
    });

    return NextResponse.json({ success: true, events });
  } catch (error) {
    console.error('Fetch events error:', error);
    return NextResponse.json({ success: false, error: 'Gagal mengambil event log proposal.' }, { status: 500 });
  }
}

export async function POST(request, { params }) {
  try {
    const { id } = params;
    const body = await request.json();
    const { event, user, keterangan } = body;

    const proposal = await prisma.proposal.findFirst({
      where: { OR: [{ id }, { kode: id }] }
    });

    if (!proposal) {
      return NextResponse.json({ success: false, error: 'Proposal tidak ditemukan.' }, { status: 404 });
    }

    const newEvent = await prisma.proposalEvent.create({
      data: {
        id: `EVT-${Date.now()}`,
        proposalId: proposal.id,
        tanggal: new Date(),
        event: event || 'Catatan Klarifikasi Baru',
        user: user || 'Inovator',
        keterangan: keterangan || ''
      }
    });

    return NextResponse.json({ success: true, event: newEvent, message: 'Event log berhasil dicatat.' }, { status: 201 });
  } catch (error) {
    console.error('Create event error:', error);
    return NextResponse.json({ success: false, error: 'Gagal menambahkan event log proposal.' }, { status: 500 });
  }
}
