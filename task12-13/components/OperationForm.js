'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import * as api from '@/lib/api';

const EMPTY = { amount: '', type: 'expense', category_id: '', date: '', comment: '' };

export default function OperationForm({ id, categories }) {
  const router = useRouter();
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) api.getTransaction(id).then(setForm).catch((e) => setError(e.message));
    else setForm((f) => ({ ...f, date: new Date().toLocaleDateString('en-CA') }));
  }, [id]);

  const options = categories.filter((c) => c.type === form.type);
  const selected = options.find((c) => c.id === Number(form.category_id)) ?? options[0];
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(event) {
    event.preventDefault();
    const item = {
      amount: Number(form.amount), category_id: selected?.id, date: form.date, comment: form.comment,
    };
    if (!(item.amount > 0) || !item.category_id || !item.date) {
      return setError('Заполните сумму (больше 0), категорию и дату');
    }
    try {
      if (id) await api.updateTransaction(id, item);
      else await api.createTransaction(item);
      router.push('/');
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <form id="op-form" onSubmit={submit}>
      <h2>{id ? 'Изменение операции' : 'Новая операция'}</h2>
      <p id="message" role="alert">{error}</p>
      <label>Сумма <input name="amount" type="number" min="0.01" step="0.01" required value={form.amount} onChange={change} /></label>
      <label>Тип
        <select name="type" value={form.type} onChange={change}>
          <option value="expense">Расход</option>
          <option value="income">Доход</option>
        </select>
      </label>
      <label>Категория
        <select name="category_id" required value={selected?.id ?? ''} onChange={change}>
          {options.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </label>
      <label>Дата <input name="date" type="date" required value={form.date} onChange={change} /></label>
      <label>Комментарий <input name="comment" maxLength={100} value={form.comment ?? ''} onChange={change} /></label>
      <button>{id ? 'Сохранить' : 'Добавить'}</button>
      {id && <Link href="/">Отменить</Link>}
    </form>
  );
}
