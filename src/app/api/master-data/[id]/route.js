import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma.js';

export async function PUT(request, { params }) {
  try {
    const { id } = params;
    const body = await request.json();
    const { code, name, label, description, sortOrder, active, isActive } = body;

    const updateData = {};
    if (name || label) updateData.name = name || label;
    if (description !== undefined) updateData.description = description;
    if (sortOrder !== undefined) updateData.sortOrder = parseInt(sortOrder, 10);
    if (active !== undefined) updateData.isActive = Boolean(active);
    if (isActive !== undefined) updateData.isActive = Boolean(isActive);

    const updated = await prisma.masterData.updateMany({
      where: {
        OR: [
          { id },
          { code: id }
        ]
      },
      data: updateData
    });

    return NextResponse.json({ success: true, message: 'Data master berhasil diperbarui.' });
  } catch (error) {
    console.error('Update master data item error:', error);
    return NextResponse.json({ success: false, error: 'Gagal memperbarui data master.' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = params;

    await prisma.masterData.deleteMany({
      where: {
        OR: [
          { id },
          { code: id }
        ]
      }
    });

    return NextResponse.json({ success: true, message: 'Data master berhasil dihapus.' });
  } catch (error) {
    console.error('Delete master data item error:', error);
    return NextResponse.json({ success: false, error: 'Gagal menghapus data master.' }, { status: 500 });
  }
}
