import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET(request, { params }) {
  try {
    
    const { id } = await params;

    const category = db
      .prepare('SELECT * FROM categories WHERE id = ?')
      .get(id);

    if (!category) {
      return NextResponse.json(
        { error: 'Категория не найдена' },
        { status: 404 }
      );
    }

    return NextResponse.json(category);
  } catch (error) {
    return NextResponse.json(
      { error: 'Ошибка при получении категории' },
      { status: 500 }
    );
  }
}