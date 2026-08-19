import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma.js';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const year = searchParams.get('year') || 'ALL';
    const tema = searchParams.get('tema') || 'ALL';
    const unit = searchParams.get('unit') || 'ALL';
    const status = searchParams.get('status') || 'ALL';
    const visibility = searchParams.get('visibility') || 'ALL';
    const sortBy = searchParams.get('sortBy') || 'latest';

    // Build filter condition
    const where = {};

    if (search.trim()) {
      const q = search.trim();
      where.OR = [
        { kode: { contains: q } },
        { judul: { contains: q } },
        { inovator: { contains: q } },
        { unitPengusul: { contains: q } },
        { ringkasan: { contains: q } }
      ];
    }

    if (year !== 'ALL') {
      where.tahun = parseInt(year, 10);
    }

    if (tema !== 'ALL') {
      where.tema = { contains: tema };
    }

    if (unit !== 'ALL') {
      where.unitPengusul = { contains: unit };
    }

    if (status !== 'ALL') {
      where.OR = [
        { statusLomba: { contains: status } },
        { statusImplementasi: { contains: status } }
      ];
    }

    if (visibility !== 'ALL') {
      where.visibility = visibility;
    }

    // Build sort order
    let orderBy = { createdAt: 'desc' };
    if (sortBy === 'oldest') orderBy = { createdAt: 'asc' };
    else if (sortBy === 'title') orderBy = { judul: 'asc' };
    else if (sortBy === 'year_desc') orderBy = { tahun: 'desc' };
    else if (sortBy === 'year_asc') orderBy = { tahun: 'asc' };

    const proposals = await prisma.proposal.findMany({
      where,
      include: {
        files: true,
        events: {
          orderBy: { tanggal: 'desc' }
        },
        scores: true,
        implementationPlan: true
      },
      orderBy
    });

    return NextResponse.json({
      success: true,
      total: proposals.length,
      proposals
    });
  } catch (error) {
    console.error('Fetch proposals error:', error);
    return NextResponse.json(
      { success: false, error: 'Gagal memuat repositori proposal.' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      judul,
      tahun = 2026,
      periodeId = 'PER-2026',
      tema,
      kategori,
      unitPengusul,
      unitPenerap,
      inovator,
      ringkasan,
      masalah,
      manfaat,
      costBenefit,
      files = [],
      actor = 'Inovator'
    } = body;

    if (!judul || !tema || !kategori || !unitPengusul) {
      return NextResponse.json(
        { success: false, error: 'Judul, Tema, Kategori, dan Unit Pengusul wajib diisi.' },
        { status: 400 }
      );
    }

    // Generate unique proposal code
    const countCurrentYear = await prisma.proposal.count({
      where: { tahun: parseInt(tahun, 10) }
    });
    const nextNum = String(countCurrentYear + 1).padStart(3, '0');
    const kode = `IAKA-${tahun}-${nextNum}`;

    const newProposal = await prisma.proposal.create({
      data: {
        kode,
        tahun: parseInt(tahun, 10),
        periodeId,
        judul,
        tema,
        kategori,
        unitPengusul,
        unitPenerap: unitPenerap || unitPengusul,
        inovator: inovator || 'Tim Inovator PERURI',
        ringkasan: ringkasan || '',
        masalah: masalah || '',
        manfaat: manfaat || '',
        costBenefit: costBenefit || '',
        statusLomba: 'Submitted',
        statusImplementasi: 'Planned',
        visibility: 'Public Approved',
        files: {
          create: files.map((f, idx) => ({
            id: `F-${kode}-${idx + 1}`,
            nama: f.nama || 'Dokumen_Naskah.pdf',
            jenis: f.jenis || 'Proposal (PDF)',
            ukuran: f.ukuran || '2.5 MB',
            visibility: 'Public Approved',
            version: 'v1.0'
          }))
        },
        events: {
          create: [
            {
              id: `EVT-${Date.now()}`,
              tanggal: new Date(),
              event: 'Proposal Berhasil Disubmit',
              user: actor,
              keterangan: 'Proposal dan dokumen lampiran lengkap terdaftar dalam sistem IAKA HUB 360.'
            }
          ]
        }
      },
      include: {
        files: true,
        events: true
      }
    });

    // Create Audit Log
    await prisma.auditLog.create({
      data: {
        actor,
        action: 'SUBMIT_PROPOSAL',
        target: kode,
        details: JSON.stringify({ judul, tema, unitPengusul }),
        ipAddress: '127.0.0.1'
      }
    }).catch(() => {});

    return NextResponse.json({
      success: true,
      proposal: newProposal,
      message: `Proposal ${kode} berhasil didaftarkan.`
    }, { status: 201 });
  } catch (error) {
    console.error('Submit proposal error:', error);
    return NextResponse.json(
      { success: false, error: 'Gagal mendaftarkan proposal inovasi.' },
      { status: 500 }
    );
  }
}
