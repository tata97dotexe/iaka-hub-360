import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma.js';

export async function GET() {
  try {
    const items = await prisma.masterData.findMany({
      orderBy: [{ category: 'asc' }, { sortOrder: 'asc' }]
    });

    // Group items by category and normalize active / label fields
    const grouped = items.reduce((acc, rawItem) => {
      const normalizedItem = {
        ...rawItem,
        active: rawItem.isActive !== undefined ? rawItem.isActive : true,
        isActive: rawItem.isActive !== undefined ? rawItem.isActive : true,
        label: rawItem.name || rawItem.label || rawItem.code,
        name: rawItem.name || rawItem.label || rawItem.code
      };

      if (!acc[rawItem.category]) acc[rawItem.category] = [];
      acc[rawItem.category].push(normalizedItem);
      return acc;
    }, {});

    return NextResponse.json({ success: true, masterData: grouped, allItems: items });
  } catch (error) {
    console.error('Fetch master data error:', error);
    return NextResponse.json({ success: false, error: 'Gagal memuat data master.' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { category, code, name, label, description, sortOrder = 1, active = true, isActive = true } = body;
    const finalName = name || label;

    if (!category || !code || !finalName) {
      return NextResponse.json({ success: false, error: 'Kategori, Kode, dan Nama wajib diisi.' }, { status: 400 });
    }

    const newItem = await prisma.masterData.create({
      data: {
        category,
        code,
        name: finalName,
        description: description || '',
        sortOrder: parseInt(sortOrder, 10) || 1,
        isActive: (active !== false && isActive !== false)
      }
    });

    // Audit Log
    await prisma.auditLog.create({
      data: {
        actor: 'Admin IT',
        action: 'CREATE_MASTER_DATA',
        target: `${category}:${code}`,
        details: JSON.stringify(body),
        ipAddress: '127.0.0.1'
      }
    }).catch(() => {});

    return NextResponse.json({ 
      success: true, 
      item: {
        ...newItem,
        active: newItem.isActive,
        label: newItem.name
      }, 
      message: 'Data master berhasil ditambahkan.' 
    }, { status: 201 });
  } catch (error) {
    console.error('Create master data error:', error);
    return NextResponse.json({ success: false, error: 'Gagal menambahkan data master.' }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const body = await request.json();
    const { id, code, category, name, label, description, sortOrder, active, isActive } = body;

    if (!id && !code) {
      return NextResponse.json({ success: false, error: 'ID atau Kode data master wajib disertakan.' }, { status: 400 });
    }

    const updateData = {};
    if (name || label) updateData.name = name || label;
    if (description !== undefined) updateData.description = description;
    if (sortOrder !== undefined) updateData.sortOrder = parseInt(sortOrder, 10);
    if (active !== undefined) updateData.isActive = Boolean(active);
    if (isActive !== undefined) updateData.isActive = Boolean(isActive);

    const updated = await prisma.masterData.updateMany({
      where: {
        OR: [
          id ? { id } : {},
          code ? { code } : {}
        ]
      },
      data: updateData
    });

    return NextResponse.json({ success: true, message: 'Data master berhasil diperbarui.' });
  } catch (error) {
    console.error('Update master data error:', error);
    return NextResponse.json({ success: false, error: 'Gagal memperbarui data master.' }, { status: 500 });
  }
}

