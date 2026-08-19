import { PrismaClient } from '@prisma/client';
import {
  DEFAULT_USERS,
  INITIAL_PROPOSALS,
  INITIAL_SUBMISSION_EVENTS,
  INITIAL_EVALUATIONS,
  INITIAL_COMPLIANCE_PAIRS,
  INITIAL_IMPLEMENTATION_PLANS,
  INITIAL_MASTER_DATA,
  INITIAL_ARCHIVES,
  INITIAL_AUDIT_LOGS,
  INITIAL_SETTINGS
} from '../src/data/mockData.js';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting IAKA HUB 360° Database Seeding...');

  // 1. Seed Users
  console.log('Inserting Users...');
  for (const u of DEFAULT_USERS) {
    await prisma.user.upsert({
      where: { npk: u.npk },
      update: {
        email: u.email,
        name: u.name,
        password: u.password,
        role: u.role,
        roleLabel: u.roleLabel,
        unit: u.unit,
        phone: u.phone || '',
        avatar: u.avatar || ''
      },
      create: {
        id: u.id,
        npk: u.npk,
        email: u.email,
        name: u.name,
        password: u.password,
        role: u.role,
        roleLabel: u.roleLabel,
        unit: u.unit,
        phone: u.phone || '',
        avatar: u.avatar || ''
      }
    });
  }

  // 2. Seed Proposals & Files
  console.log('Inserting Proposals...');
  for (const p of INITIAL_PROPOSALS) {
    const createdProposal = await prisma.proposal.upsert({
      where: { kode: p.kode },
      update: {
        tahun: p.tahun,
        periodeId: p.periodeId || 'PER-2026',
        judul: p.judul,
        tema: p.tema,
        kategori: p.kategori,
        unitPengusul: p.unitPengusul,
        unitPenerap: p.unitPenerap,
        inovator: p.inovator,
        ringkasan: p.ringkasan,
        masalah: p.masalah,
        manfaat: p.manfaat,
        costBenefit: p.costBenefit,
        statusLomba: p.statusLomba,
        statusImplementasi: p.statusImplementasi,
        visibility: p.visibility || 'Public Approved'
      },
      create: {
        id: p.id,
        kode: p.kode,
        tahun: p.tahun,
        periodeId: p.periodeId || 'PER-2026',
        judul: p.judul,
        tema: p.tema,
        kategori: p.kategori,
        unitPengusul: p.unitPengusul,
        unitPenerap: p.unitPenerap,
        inovator: p.inovator,
        ringkasan: p.ringkasan,
        masalah: p.masalah,
        manfaat: p.manfaat,
        costBenefit: p.costBenefit,
        statusLomba: p.statusLomba,
        statusImplementasi: p.statusImplementasi,
        visibility: p.visibility || 'Public Approved'
      }
    });

    // Files
    if (p.files && p.files.length > 0) {
      for (const f of p.files) {
        await prisma.proposalFile.upsert({
          where: { id: f.id },
          update: {
            nama: f.nama,
            jenis: f.jenis,
            ukuran: f.ukuran,
            visibility: f.visibility || 'Public Approved',
            version: f.version || 'v1.0'
          },
          create: {
            id: f.id,
            proposalId: createdProposal.id,
            nama: f.nama,
            jenis: f.jenis,
            ukuran: f.ukuran,
            visibility: f.visibility || 'Public Approved',
            version: f.version || 'v1.0'
          }
        });
      }
    }
  }

  // 3. Seed Submission Events
  console.log('Inserting Submission Events...');
  if (Array.isArray(INITIAL_SUBMISSION_EVENTS)) {
    for (const ev of INITIAL_SUBMISSION_EVENTS) {
      const proposalExists = await prisma.proposal.findUnique({ where: { id: ev.proposalId } });
      if (proposalExists) {
        await prisma.proposalEvent.create({
          data: {
            id: ev.id,
            proposalId: ev.proposalId,
            tanggal: new Date(ev.timestamp || Date.now()),
            event: `${ev.statusTo || 'Update'} (${ev.actor || 'System'})`,
            user: ev.actor || 'System',
            keterangan: ev.noteUser || ev.noteInternal || ''
          }
        }).catch(() => {});
      }
    }
  }

  // 4. Seed Evaluations & Scores
  console.log('Inserting Evaluations...');
  const scoresList = INITIAL_EVALUATIONS?.scores || [];
  let scoreIdx = 1;
  for (const s of scoresList) {
    const judgeUser = DEFAULT_USERS.find(u => u.role === 'jury') || DEFAULT_USERS[1];
    const proposalExists = await prisma.proposal.findUnique({ where: { id: s.proposalId } });
    if (proposalExists) {
      const scoreId = `EVAL-${scoreIdx++}`;
      await prisma.evaluationScore.upsert({
        where: { id: scoreId },
        update: {
          kebaruanGagasan: s.scores?.C1 || 85,
          dampakNilaiTambah: s.scores?.C2 || 88,
          metodologiSolusi: s.scores?.C3 || 80,
          efisiensiBiaya: s.scores?.C4 || 85,
          kualitasPresentasi: 85,
          nilaiAgregat: s.totalWeighted || 88,
          catatanFeedback: s.comment || '',
          statusPenilaian: s.locked ? 'Submitted' : 'Draft'
        },
        create: {
          id: scoreId,
          proposalId: s.proposalId,
          judgeId: judgeUser.id,
          judgeName: judgeUser.name,
          kebaruanGagasan: s.scores?.C1 || 85,
          dampakNilaiTambah: s.scores?.C2 || 88,
          metodologiSolusi: s.scores?.C3 || 80,
          efisiensiBiaya: s.scores?.C4 || 85,
          kualitasPresentasi: 85,
          nilaiAgregat: s.totalWeighted || 88,
          catatanFeedback: s.comment || '',
          statusPenilaian: s.locked ? 'Submitted' : 'Draft'
        }
      }).catch(err => console.log('Score insert note:', err.message));
    }
  }

  // 5. Seed Compliance Similarity Records
  console.log('Inserting Compliance Similarity Records...');
  for (const sim of INITIAL_COMPLIANCE_PAIRS || []) {
    await prisma.complianceSimilarity.upsert({
      where: { id: sim.id },
      update: {
        similarityScore: sim.similarityScore,
        overlapKeywords: (sim.overlapKeywords || []).join(', '),
        statusTindakan: sim.statusTindakan,
        catatanReviewer: sim.catatanReviewer,
        reviewerName: sim.reviewerName
      },
      create: {
        id: sim.id,
        proposalAId: sim.proposalAId,
        proposalAKode: sim.proposalAKode,
        proposalAJudul: sim.proposalAJudul,
        proposalBId: sim.proposalBId,
        proposalBKode: sim.proposalBKode,
        proposalBJudul: sim.proposalBJudul,
        similarityScore: sim.similarityScore,
        overlapKeywords: (sim.overlapKeywords || []).join(', '),
        statusTindakan: sim.statusTindakan,
        catatanReviewer: sim.catatanReviewer,
        reviewerName: sim.reviewerName
      }
    }).catch(() => {});
  }

  // 6. Seed Implementation Plans
  console.log('Inserting Implementation Plans...');
  for (const imp of INITIAL_IMPLEMENTATION_PLANS || []) {
    const proposalExists = await prisma.proposal.findUnique({ where: { id: imp.proposalId } });
    if (proposalExists) {
      await prisma.implementationPlan.upsert({
        where: { proposalId: imp.proposalId },
        update: {
          phase: imp.phase,
          pic: imp.picAsal,
          benefitTahunan: imp.benefitTahunan || 0,
          replicationPotential: imp.replicationPotential,
          notes: imp.risiko
        },
        create: {
          id: imp.id,
          proposalId: imp.proposalId,
          phase: imp.phase,
          pic: imp.picAsal,
          benefitTahunan: imp.benefitTahunan || 0,
          replicationPotential: imp.replicationPotential,
          notes: imp.risiko
        }
      }).catch(() => {});
    }
  }

  // 7. Seed Master Data (8 Groups)
  console.log('Inserting Master Data Groups...');
  for (const [groupKey, items] of Object.entries(INITIAL_MASTER_DATA || {})) {
    if (Array.isArray(items)) {
      for (const item of items) {
        await prisma.masterData.upsert({
          where: { id: item.id },
          update: {
            category: groupKey,
            code: item.code,
            name: item.label,
            description: item.description || '',
            sortOrder: item.sortOrder || 1,
            isActive: item.active !== false
          },
          create: {
            id: item.id,
            category: groupKey,
            code: item.code,
            name: item.label,
            description: item.description || '',
            sortOrder: item.sortOrder || 1,
            isActive: item.active !== false
          }
        });
      }
    }
  }

  // 8. Seed Virtual Folders
  console.log('Inserting Virtual Folders...');
  const virtualFolders = [
    { name: "Semua Dokumen", path: "/all", description: "Seluruh berkas naskah terdaftar" },
    { name: "Proposal (PDF)", path: "/proposals", description: "Dokumen proposal inovasi & kaizen resmi" },
    { name: "Makalah (PDF)", path: "/makalah", description: "Naskah lengkap metodologi & analisa hasil" },
    { name: "Slide Deck (PPTX)", path: "/slides", description: "Bahan tayang presentasi sidang juri" },
    { name: "Data Pendukung (XLSX)", path: "/evidence", description: "Bukti uji mutu, kalkulasi cost-benefit" },
    { name: "Dokumen Final", path: "/final", description: "Berkas pemenang terverifikasi" },
    { name: "Recycle Bin / Terarsip", path: "/trash", description: "Arsip draft lama dan revisi" }
  ];
  for (const vf of virtualFolders) {
    await prisma.virtualFolder.upsert({
      where: { name: vf.name },
      update: { path: vf.path, description: vf.description },
      create: { name: vf.name, path: vf.path, description: vf.description }
    });
  }

  // 9. Seed System Settings (9 Sections)
  console.log('Inserting System Settings...');
  const settingEntries = [
    { section: 'General', key: 'systemName', value: INITIAL_SETTINGS.systemName, description: 'Nama Resmi Sistem IAKA HUB 360' },
    { section: 'General', key: 'language', value: INITIAL_SETTINGS.language, description: 'Bahasa Default' },
    { section: 'General', key: 'timezone', value: INITIAL_SETTINGS.timezone, description: 'Zona Waktu' },
    { section: 'Workflow', key: 'stages', value: JSON.stringify(INITIAL_SETTINGS.stages), description: 'Daftar 6 Tahapan Workflow Lomba' },
    { section: 'Notification', key: 'emailReminder', value: JSON.stringify({ active: INITIAL_SETTINGS.reminderActive, time: INITIAL_SETTINGS.reminderTime, days: INITIAL_SETTINGS.reminderDays, template: INITIAL_SETTINGS.reminderTemplate }), description: 'Konfigurasi Email Reminder Otomatis' },
    { section: 'Branding', key: 'colors', value: JSON.stringify({ navy: INITIAL_SETTINGS.brandNavy, blue: INITIAL_SETTINGS.brandBlue, violet: INITIAL_SETTINGS.brandViolet, magenta: INITIAL_SETTINGS.brandMagenta }), description: 'Palet Warna Resmi PERURI' },
    { section: 'Period', key: 'activePeriod', value: JSON.stringify({ year: INITIAL_SETTINGS.activeYear, start: INITIAL_SETTINGS.periodStartDate, end: INITIAL_SETTINGS.periodEndDate, deadline: INITIAL_SETTINGS.submissionDeadline }), description: 'Jadwal & Batas Akhir Periode 2026' }
  ];
  for (const s of settingEntries) {
    await prisma.systemSetting.upsert({
      where: { key: s.key },
      update: { value: s.value, section: s.section, description: s.description },
      create: { key: s.key, value: s.value, section: s.section, description: s.description }
    });
  }

  // 10. Seed Audit Logs
  console.log('Inserting Audit Logs...');
  for (const log of INITIAL_AUDIT_LOGS || []) {
    await prisma.auditLog.upsert({
      where: { id: log.id },
      update: {
        actor: `${log.actor} (${log.role})`,
        action: log.action,
        target: log.entityId || log.entity,
        details: log.afterJson || log.beforeJson,
        ipAddress: log.ipAddress
      },
      create: {
        id: log.id,
        timestamp: new Date(log.timestamp),
        actor: `${log.actor} (${log.role})`,
        action: log.action,
        target: log.entityId || log.entity,
        details: log.afterJson || log.beforeJson,
        ipAddress: log.ipAddress
      }
    });
  }

  console.log('✅ IAKA HUB 360° Database Seeding Completed Successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
