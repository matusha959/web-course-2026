import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET() {
  try {
    const categories = db.prepare('SELECT * FROM categories').all();
    return NextResponse.json(categories);
  } catch (e) {
    return NextResponse.json({ error: "Ошибка сервера" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { name, type } = await request.json();
    if (!name || !['income', 'expense'].includes(type)) {
      return NextResponse.json({ error: "Неверные данные категории" }, { status: 400 });
    }
    const result = db.prepare('INSERT INTO categories (name, type) VALUES (?, ?)').run(name, type);
    return NextResponse.json({ id: result.lastInsertRowid }, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: "Ошибка сервера" }, { status: 500 });
  }
}