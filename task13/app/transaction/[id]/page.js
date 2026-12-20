"use client";

import { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';

export default function TransactionDetail({ params }) {
  // В Next.js 15 params — это Promise, распаковываем через use()
  const unwrappedParams = use(params); 
  const [transaction, setTransaction] = useState(null);

  useEffect(() => {
    if (unwrappedParams?.id) {
      api.getTransactionById(unwrappedParams.id)
        .then(data => setTransaction(data))
        .catch(err => alert(err.message));
    }
  }, [unwrappedParams]);

  if (!transaction) return <p style={{ padding: '20px' }}>Загрузка...</p>;

  return (
    <main>
      <Link href="/" style={{ display: 'inline-block', marginBottom: '20px', color: '#007bff', textDecoration: 'none' }}>
        &larr; Назад
      </Link>
      <h1>Детали операции</h1>
      <div className={`transaction-card ${transaction.category_type}`} style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '10px' }}>
        <h2>{transaction.amount} BYN</h2>
        <p><strong>Категория:</strong> {transaction.category_name} ({transaction.category_type === 'income' ? 'Доход' : 'Расход'})</p>
        <p><strong>Дата:</strong> {transaction.date}</p>
        <p><strong>Комментарий:</strong> {transaction.comment || 'Нет комментария'}</p>
        <p><strong>ID транзакции:</strong> {transaction.id}</p>
      </div>
    </main>
  );
}