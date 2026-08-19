import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma.js';

export async function GET(request, { params }) {
  try {
    const { id } = params;
    const proposal = await prisma.proposal.findFirst({
      where: {
        OR: [{ id }, { kode: id }]
      },
      include: {
        files: true,
        events: {
          orderBy: { tanggal: 'desc' }
        },
        scores: true,
        implementationPlan: true
      }
    });

    if (!proposal) {
      return NextResponse.json(
        { success: false, error: 'Proposal tidak ditemukan.' },
        { status: 404 }
      );
    }

    // Increment view count asynchronously
    await prisma.proposal.update({
      where: { id: proposal.id },
      data: { viewCount: { increment: 1 } }
    }).catch(() => {});

    return NextResponse.json({ success: true, proposal });
  } catch (error) {
    console.error('Get proposal detail error:', error);
    return NextResponse.json(
      { success: false, error: 'Gagal mengambil data proposal.' },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = params;
    const updates = await request.json();

    const existing = await prisma.proposal.findFirst({
      where: { OR: [{ id }, { kode: id }] }
    });

    if (!existing) {
      return NextResponse.json(
        { success: false, error: 'Proposal tidak ditemukan.' },
        { status: 404 }
      );
    }

    const updatedProposal = await prisma.proposal.update({
      where: { id: existing.id },
      data: {
        judul: updates.judul !== undefined ? updates.judul : existing.judul,
        tema: updates.tema !== undefined ? updates.tema : existing.tema,
        kategori: updates.kategori !== undefined ? updates.kategori : existing.kategori,
        unitPengusul: updates.unitPengusul !== undefined ? updates.unitPengusul : existing.unitPengusul,
        unitPenerap: updates.unitPenerap !== undefined ? updates.unitPenerap : existing.unitPenerap,
        statusLomba: updates.statusLomba !== undefined ? updates.statusLomba : existing.statusLomba,
        statusImplementasi: updates.statusImplementasi !== undefined ? updates.statusImplementasi : existing.statusImplementasi,
        visibility: updates.visibility !== undefined ? updates.visibility : existing.visibility,
        ringkasan: updates.ringkasan !== undefined ? updates.ringkasan : existing.ringkasan,
        costBenefit: updates.costBenefit !== undefined ? updates.costBenefit : existing.costBenefit
      },
      include: {
        files: true,
        events: true,
        scores: true,
        implementationPlan: true
      }
    });

    // Audit Log
    await prisma.auditLog.create({
      data: {
        actor: updates.actor || 'Admin IAKA',
        action: 'UPDATE_PROPOSAL_METADATA',
        target: existing.kode,
        details: JSON.stringify(updates),
        ipAddress: '127.0.0.1'
      }
    }).catch(() => {});

    return NextResponse.json({
      success: true,
      proposal: updatedProposal,
      message: `Metadata ${existing.kode} berhasil diperbarui.`
    });
  } catch (error) {
    console.error('Update proposal error:', error);
    return NextResponse.json(
      { success: false, error: 'Gagal memperbarui metadata proposal.' },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = params;
    const existing = await prisma.proposal.findFirst({
      where: { OR: [{ id }, { kode: id }] }
    });

    if (!existing) {
      return NextResponse.json(
        { success: false, error: 'Proposal tidak ditemukan.' },
        { status: 404 }
      );
    }

    await prisma.proposal.delete({
      where: { id: existing.id }
    });

    // Audit Log
    await prisma.auditLog.create({
      data: {
        actor: 'Admin IAKA',
        action: 'DELETE_PROPOSAL',
        target: existing.kode,
        details: JSON.stringify({ judul: existing.judul, unit: existing.unitPengusul }),
        ipAddress: '127.0.0.1'
      }
    }).catch(() => {});

    return NextResponse.json({
      success: true,
      message: `Proposal ${existing.kode} berhasil dihapus.`
    });
  } catch (error) {
    console.error('Delete proposal error:', error);
    return NextResponse.json(
      { success: false, error: 'Gagal menghapus proposal.' },
      { status: 500 }
    );
  }
}
