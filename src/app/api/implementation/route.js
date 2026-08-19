import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma.js';

export async function GET() {
  try {
    const plans = await prisma.implementationPlan.findMany({
      include: {
        proposal: {
          select: {
            id: true,
            kode: true,
            judul: true,
            unitPengusul: true,
            unitPenerap: true,
            kategori: true,
            statusLomba: true,
            statusImplementasi: true
          }
        }
      },
      orderBy: { updatedAt: 'desc' }
    });

    const defaultEvidences = [
      { id: "E1", item: "Berita Acara Serah Terima Modifikasi / Proyek", status: "Verified", date: "2026-01-15" },
      { id: "E2", item: "Hasil Uji Mutu & Evaluasi Keberhasilan Operasional", status: "Verified", date: "2026-02-01" },
      { id: "E3", item: "Laporan Reduksi Biaya & Efisiensi dari Tim Terkait", status: "In Progress", date: null },
      { id: "E4", item: "Sertifikat Replikasi Lintas Divisi PERURI", status: "Pending", date: null }
    ];

    const formattedPlans = plans.map(p => ({
      id: p.id,
      proposalId: p.proposalId,
      kodeProposal: p.proposal?.kode || p.proposalId,
      judul: p.proposal?.judul || 'Inovasi Terdaftar',
      unitAsal: p.proposal?.unitPengusul || 'Divisi Produksi Uang RI',
      unitPenerapList: [p.proposal?.unitPenerap || 'Divisi Percetakan Dokumen Sekuriti'],
      kategori: p.proposal?.kategori || 'Inovasi Proses',
      phase: p.phase || 'Planned',
      status: p.phase === 'Closed' ? 'Completed' : 'In Progress',
      priority: 'Tinggi',
      picAsal: p.pic || 'PIC Inovator',
      picPenerap: 'PIC Unit Penerap',
      benefitTahunan: p.benefitTahunan || 0,
      costImplementasi: 45000000,
      replicationPotential: p.replicationPotential || 'Tinggi (Dapat diterapkan pada lini terkait)',
      risiko: p.notes || 'Perlu pemantauan berkala pada fase rollout.',
      evidenceChecklist: defaultEvidences,
      proposal: p.proposal
    }));

    return NextResponse.json({ success: true, plans: formattedPlans });
  } catch (error) {
    console.error('Fetch implementation plans error:', error);
    return NextResponse.json({ success: false, error: 'Gagal memuat pipeline implementasi.' }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const body = await request.json();
    const { proposalId, phase, pic, benefitTahunan, replicationPotential, notes, progress } = body;

    if (!proposalId) {
      return NextResponse.json({ success: false, error: 'Proposal ID wajib diisi.' }, { status: 400 });
    }

    const updated = await prisma.implementationPlan.upsert({
      where: { proposalId },
      update: {
        phase: phase || 'Planned',
        pic: pic || '',
        benefitTahunan: benefitTahunan !== undefined ? parseFloat(benefitTahunan) : 0,
        replicationPotential: replicationPotential || '',
        notes: notes || '',
        currentProgress: progress !== undefined ? parseInt(progress, 10) : 0
      },
      create: {
        proposalId,
        phase: phase || 'Planned',
        pic: pic || '',
        benefitTahunan: benefitTahunan !== undefined ? parseFloat(benefitTahunan) : 0,
        replicationPotential: replicationPotential || '',
        notes: notes || '',
        currentProgress: progress !== undefined ? parseInt(progress, 10) : 0
      }
    });

    // Also update proposal statusImplementasi
    if (phase) {
      await prisma.proposal.update({
        where: { id: proposalId },
        data: { statusImplementasi: phase }
      }).catch(() => {});
    }

    // Audit Log
    await prisma.auditLog.create({
      data: {
        actor: 'Admin PSP / IT',
        action: 'UPDATE_IMPLEMENTATION_PHASE',
        target: proposalId,
        details: JSON.stringify({ phase, benefitTahunan }),
        ipAddress: '127.0.0.1'
      }
    }).catch(() => {});

    return NextResponse.json({
      success: true,
      plan: updated,
      message: 'Pipeline implementasi berhasil diperbarui.'
    });
  } catch (error) {
    console.error('Update implementation plan error:', error);
    return NextResponse.json({ success: false, error: 'Gagal memperbarui status implementasi.' }, { status: 500 });
  }
}
