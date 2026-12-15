'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import * as api from '@/lib/api';
import { money } from '@/lib/money';

export default function TransactionPage() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.getTransaction(id).then(setItem).catch((e) => setError(e.message));
  }, [id]);

  return (
    <section id="card">
      <h2>Операция №{id}</h2>
      <p id="message" role="alert">{error}</p>
      {!item && !error && <p>Загрузка…</p>}
      {item && (
        <>
          <p>Сумма: <strong className={item.type}>{money(item.amount)}</strong></p>
          <p>Тип: {item.type === 'income' ? 'доход' : 'расход'}</p>
          <p>Категория: {item.category}</p>
          <p>Дата: {item.date}</p>
          <p>Комментарий: {item.comment || 'нет'}</p>
          <p><Link href={`/add?id=${item.id}`}>Изменить</Link></p>
        </>
      )}
      <Link href="/">К списку</Link>
    </section>
  );
}
