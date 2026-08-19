import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma.js';

export async function GET() {
  try {
    const settingsList = await prisma.systemSetting.findMany();
    
    // Transform to key-value map
    const settings = settingsList.reduce((acc, curr) => {
      try {
        acc[curr.key] = JSON.parse(curr.value);
      } catch {
        acc[curr.key] = curr.value;
      }
      return acc;
    }, {});

    return NextResponse.json({ success: true, settings, raw: settingsList });
  } catch (error) {
    console.error('Fetch settings error:', error);
    return NextResponse.json({ success: false, error: 'Gagal memuat konfigurasi sistem.' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { section, updates, actor = 'Admin IT' } = body;

    if (!updates || typeof updates !== 'object') {
      return NextResponse.json({ success: false, error: 'Data konfigurasi tidak valid.' }, { status: 400 });
    }

    for (const [key, val] of Object.entries(updates)) {
      const stringValue = typeof val === 'object' ? JSON.stringify(val) : String(val);
      await prisma.systemSetting.upsert({
        where: { key },
        update: {
          value: stringValue,
          section: section || 'General'
        },
        create: {
          key,
          value: stringValue,
          section: section || 'General'
        }
      });
    }

    // Audit Log
    await prisma.auditLog.create({
      data: {
        actor,
        action: 'UPDATE_SYSTEM_SETTINGS',
        target: section || 'ALL_SECTIONS',
        details: JSON.stringify(updates),
        ipAddress: '127.0.0.1'
      }
    }).catch(() => {});

    return NextResponse.json({
      success: true,
      message: `Konfigurasi bagian ${section || 'Sistem'} berhasil disimpan ke database.`
    });
  } catch (error) {
    console.error('Save settings error:', error);
    return NextResponse.json({ success: false, error: 'Gagal menyimpan konfigurasi sistem.' }, { status: 500 });
  }
}
