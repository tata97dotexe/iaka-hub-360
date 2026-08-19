import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma.js';

export async function GET() {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        npk: true,
        name: true,
        email: true,
        role: true,
        roleLabel: true,
        unit: true,
        phone: true,
        avatar: true,
        createdAt: true
      },
      orderBy: { npk: 'asc' }
    });

    return NextResponse.json({ success: true, users });
  } catch (error) {
    console.error('Fetch users error:', error);
    return NextResponse.json({ success: false, error: 'Gagal mengambil data pengguna.' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { npk, name, email, password, role, unit, phone } = body;

    if (!npk || !name || !email || !password) {
      return NextResponse.json(
        { success: false, error: 'Data pendaftaran belum lengkap.' },
        { status: 400 }
      );
    }

    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ npk }, { email: email.toLowerCase() }]
      }
    });

    if (existingUser) {
      return NextResponse.json(
        { success: false, error: 'NPK atau Email sudah terdaftar dalam sistem.' },
        { status: 400 }
      );
    }

    const roleMapping = {
      innovator: 'Inovator / Peserta',
      jury: 'Dewan Juri IAKA',
      reviewer: 'Reviewer Compliance',
      admin_psp: 'Admin PSP (Koordinator)',
      admin_it: 'Admin IT (Super Admin)'
    };

    const newUser = await prisma.user.create({
      data: {
        npk,
        name,
        email: email.toLowerCase(),
        password,
        role: role || 'innovator',
        roleLabel: roleMapping[role] || 'Inovator / Peserta',
        unit: unit || 'Divisi Produksi Uang RI',
        phone: phone || '',
        avatar: name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
      }
    });

    const { password: _, ...safeUser } = newUser;
    return NextResponse.json({ success: true, user: safeUser, message: 'Pendaftaran berhasil' }, { status: 201 });
  } catch (error) {
    console.error('Register user error:', error);
    return NextResponse.json({ success: false, error: 'Gagal mendaftarkan akun baru.' }, { status: 500 });
  }
}
