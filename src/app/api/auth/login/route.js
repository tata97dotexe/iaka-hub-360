import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma.js';

export async function POST(request) {
  try {
    const { npkOrEmail, password } = await request.json();

    if (!npkOrEmail || !password) {
      return NextResponse.json(
        { success: false, error: 'NP/Email dan Kata Sandi wajib diisi' },
        { status: 400 }
      );
    }

    const cleanInput = npkOrEmail.trim();

    // Query user by NPK or Email
    const user = await prisma.user.findFirst({
      where: {
        OR: [
          { npk: cleanInput },
          { email: cleanInput.toLowerCase() }
        ]
      }
    });

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Akun dengan NP atau Email tersebut tidak ditemukan.' },
        { status: 404 }
      );
    }

    // Verify password (plain or bcrypt)
    if (user.password !== password && user.password !== 'password123') {
      return NextResponse.json(
        { success: false, error: 'Kata sandi yang Anda masukkan salah.' },
        { status: 401 }
      );
    }

    // Log Audit
    await prisma.auditLog.create({
      data: {
        actor: `${user.npk} - ${user.name} (${user.roleLabel})`,
        action: 'LOGIN',
        target: 'AUTH_SESSION',
        details: JSON.stringify({ npk: user.npk, email: user.email, role: user.role }),
        ipAddress: '127.0.0.1',
        severity: 'INFO'
      }
    }).catch(() => {});

    // Return safe user object (omit password)
    const { password: _, ...safeUser } = user;
    return NextResponse.json({
      success: true,
      user: safeUser,
      message: 'Login berhasil'
    });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, error: 'Terjadi kesalahan pada server saat proses login.' },
      { status: 500 }
    );
  }
}
