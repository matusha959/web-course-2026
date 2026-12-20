import { NextResponse } from 'next/server';
import db from '@/lib/db';

// Для страницы детального просмотра (Часть 2)
export async function GET(request, { params }) {
  try {
    const { id } = await params; // В Next.js 15 params нужно ждать (или просто params.id)
    const transaction = db.prepare(`
      SELECT t.id, t.amount, t.category_id, t.date, t.comment, c.name as category_name, c.type as category_type 
      FROM transactions t
      JOIN categories c ON t.category_id = c.id
      WHERE t.id = ?
    `).get(id);

    if (!transaction) {
      return NextResponse.json({ error: "Транзакция не найдена" }, { status: 404 });
    }
    return NextResponse.json(transaction);
  } catch (error) {
    return NextResponse.json({ error: "Ошибка сервера" }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const { amount, category_id, date, comment } = await request.json();

    if (!amount || amount <= 0) {
      return NextResponse.json({ error: "Сумма должна быть больше 0" }, { status: 400 });
    }

    const result = db.prepare('UPDATE transactions SET amount = ?, category_id = ?, date = ?, comment = ? WHERE id = ?')
      .run(amount, category_id, date, comment, id);
      
    if (result.changes === 0) {
      return NextResponse.json({ error: "Транзакция не найдена" }, { status: 404 });
    }
    return NextResponse.json({ message: "Обновлено" });
  } catch (error) {
    return NextResponse.json({ error: "Внутренняя ошибка сервера" }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    const result = db.prepare('DELETE FROM transactions WHERE id = ?').run(id);
    if (result.changes === 0) {
      return NextResponse.json({ error: "Транзакция не найдена" }, { status: 404 });
    }
    return NextResponse.json({ message: "Удалено" });
  } catch (error) {
    return NextResponse.json({ error: "Внутренняя ошибка сервера" }, { status: 500 });
  }
}