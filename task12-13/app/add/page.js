'use client';
import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import CategoryForm from '@/components/CategoryForm';
import OperationForm from '@/components/OperationForm';
import * as api from '@/lib/api';

function AddContent() {
  const id = useSearchParams().get('id'); // /add?id=5 — редактирование
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState('');
  const load = () => api.getCategories().then(setCategories).catch((e) => setError(e.message));

  useEffect(() => { load(); }, []);

  return (
    <>
      <p id="message" role="alert">{error}</p>
      {/* key: при смене id форма создаётся заново */}
      <OperationForm key={id ?? 'new'} id={id} categories={categories} />
      <CategoryForm onCreated={load} />
    </>
  );
}

// useSearchParams требует Suspense, иначе next build падает
export default function AddPage() {
  return <Suspense><AddContent /></Suspense>;
}
