import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma.js';

export async function GET() {
  try {
    const logs = await prisma.auditLog.findMany({
      orderBy: { timestamp: 'desc' },
      take: 100
    });

    return NextResponse.json({ success: true, logs });
  } catch (error) {
    console.error('Fetch audit logs error:', error);
    return NextResponse.json({ success: false, error: 'Gagal memuat jejak audit log.' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { actor, action, target, details, severity = 'INFO' } = body;

    const newLog = await prisma.auditLog.create({
      data: {
        actor: actor || 'System',
        action: action || 'ACTION',
        target: target || 'SYSTEM',
        details: typeof details === 'object' ? JSON.stringify(details) : details,
        ipAddress: '127.0.0.1',
        severity
      }
    });

    return NextResponse.json({ success: true, log: newLog }, { status: 201 });
  } catch (error) {
    console.error('Create audit log error:', error);
    return NextResponse.json({ success: false, error: 'Gagal mencatat audit log.' }, { status: 500 });
  }
}
