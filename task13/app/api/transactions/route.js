import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET(request) {
  try {
    // Чтение searchParams из URL
    const { searchParams } = new URL(request.url);
    const category_id = searchParams.get('category_id');
    const type = searchParams.get('type');
    const from = searchParams.get('from');
    const to = searchParams.get('to');

    let query = `
      SELECT t.id, t.amount, t.category_id, t.date, t.comment, c.name as category_name, c.type as category_type 
      FROM transactions t
      JOIN categories c ON t.category_id = c.id
      WHERE 1=1
    `;
    const params = [];

    if (category_id) { query += ' AND t.category_id = ?'; params.push(category_id); }
    if (type) { query += ' AND c.type = ?'; params.push(type); }
    if (from) { query += ' AND t.date >= ?'; params.push(from); }
    if (to) { query += ' AND t.date <= ?'; params.push(to); }

    query += ' ORDER BY t.date DESC';
    
    const transactions = db.prepare(query).all(params);
    return NextResponse.json(transactions);
  } catch (error) {
    return NextResponse.json({ error: "Ошибка при получении транзакций" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { amount, category_id, date, comment } = await request.json();

    if (!amount || amount <= 0) {
      return NextResponse.json({ error: "Сумма должна быть больше 0" }, { status: 400 });
    }
    
    const category = db.prepare('SELECT id FROM categories WHERE id = ?').get(category_id);
    if (!category) {
      return NextResponse.json({ error: "Указанная категория не существует" }, { status: 400 });
    }

    const result = db.prepare('INSERT INTO transactions (amount, category_id, date, comment) VALUES (?, ?, ?, ?)')
      .run(amount, category_id, date, comment);
      
    return NextResponse.json({ id: result.lastInsertRowid, message: "Создано" }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Внутренняя ошибка сервера" }, { status: 500 });
  }
}