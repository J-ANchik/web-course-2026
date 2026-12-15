'use client';
import { useState } from 'react';
import * as api from '@/lib/api';

export default function CategoryForm({ onCreated }) {
  const [error, setError] = useState('');

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const category = Object.fromEntries(new FormData(form));
    if (!category.name.trim()) return setError('Введите название категории');
    try {
      await api.createCategory(category);
      form.reset();
      setError('');
      await onCreated();
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <form id="category-form" onSubmit={submit}>
      <h2>Своя категория</h2>
      <p id="message" role="alert">{error}</p>
      <label>Название <input name="name" maxLength={30} required /></label>
      <label>Тип
        <select name="type">
          <option value="expense">Расход</option>
          <option value="income">Доход</option>
        </select>
      </label>
      <button>Создать</button>
    </form>
  );
}
