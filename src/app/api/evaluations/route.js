import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma.js';

export async function GET() {
  try {
    const scores = await prisma.evaluationScore.findMany({
      include: {
        proposal: {
          select: {
            id: true,
            kode: true,
            judul: true,
            unitPengusul: true,
            kategori: true,
            statusLomba: true,
            tahun: true
          }
        },
        judge: {
          select: {
            id: true,
            name: true,
            unit: true
          }
        }
      },
      orderBy: { nilaiAgregat: 'desc' }
    });

    return NextResponse.json({ success: true, scores });
  } catch (error) {
    console.error('Fetch evaluations error:', error);
    return NextResponse.json({ success: false, error: 'Gagal memuat data penilaian dan leaderboard.' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      proposalId,
      judgeId,
      judgeName,
      kebaruanGagasan = 0,
      dampakNilaiTambah = 0,
      metodologiSolusi = 0,
      efisiensiBiaya = 0,
      kualitasPresentasi = 0,
      catatanFeedback = '',
      statusPenilaian = 'Submitted'
    } = body;

    if (!proposalId) {
      return NextResponse.json({ success: false, error: 'Proposal ID wajib diisi.' }, { status: 400 });
    }

    // Calculate weighted aggregate: 25% Kebaruan, 30% Dampak, 20% Metodologi, 15% Efisiensi, 10% Presentasi
    const aggregate = (
      (kebaruanGagasan * 0.25) +
      (dampakNilaiTambah * 0.30) +
      (metodologiSolusi * 0.20) +
      (efisiensiBiaya * 0.15) +
      (kualitasPresentasi * 0.10)
    );

    const scoreId = `EVAL-${proposalId}-${judgeId || 'DEFAULT'}`;

    const scoreRecord = await prisma.evaluationScore.upsert({
      where: { id: scoreId },
      update: {
        kebaruanGagasan,
        dampakNilaiTambah,
        metodologiSolusi,
        efisiensiBiaya,
        kualitasPresentasi,
        nilaiAgregat: parseFloat(aggregate.toFixed(1)),
        catatanFeedback,
        statusPenilaian
      },
      create: {
        id: scoreId,
        proposalId,
        judgeId: judgeId || 'USR-002',
        judgeName: judgeName || 'Dewan Juri IAKA',
        kebaruanGagasan,
        dampakNilaiTambah,
        metodologiSolusi,
        efisiensiBiaya,
        kualitasPresentasi,
        nilaiAgregat: parseFloat(aggregate.toFixed(1)),
        catatanFeedback,
        statusPenilaian
      }
    });

    // Create Audit Log
    await prisma.auditLog.create({
      data: {
        actor: judgeName || 'Dewan Juri',
        action: 'SCORE_INPUT',
        target: proposalId,
        details: JSON.stringify({ aggregate, statusPenilaian }),
        ipAddress: '127.0.0.1'
      }
    }).catch(() => {});

    return NextResponse.json({
      success: true,
      score: scoreRecord,
      message: 'Penilaian rubric juri berhasil disimpan.'
    });
  } catch (error) {
    console.error('Submit evaluation score error:', error);
    return NextResponse.json({ success: false, error: 'Gagal menyimpan skor penilaian.' }, { status: 500 });
  }
}
