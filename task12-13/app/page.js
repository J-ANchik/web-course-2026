'use client';
import { useEffect, useState } from 'react';
import Filters from '@/components/Filters';
import Summary from '@/components/Summary';
import TransactionList from '@/components/TransactionList';
import * as api from '@/lib/api';
import { readSettings, saveSettings } from '@/lib/settings';

export default function HomePage() {
  const [filter, setFilter] = useState(null); // null, пока не прочитали localStorage
  const [categories, setCategories] = useState([]);
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    setFilter(readSettings().filter ?? {});
    api.getCategories().then(setCategories).catch((e) => setError(e.message));
  }, []);

  useEffect(() => {
    if (!filter) return;
    let ignore = false; // ответ на старый фильтр не должен перетереть новый
    api.getTransactions(filter)
      .then((data) => { if (!ignore) { setItems(data); setError(''); } })
      .catch((e) => { if (!ignore) setError(e.message); });
    return () => { ignore = true; };
  }, [filter]);

  function changeFilter(next) {
    saveSettings({ filter: next });
    setFilter(next);
  }

  async function remove(id) {
    try {
      await api.deleteTransaction(id);
      setFilter({ ...filter }); // новый объект → список загрузится заново
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <>
      <p id="message" role="alert">{error}</p>
      <Summary items={items} />
      <Filters filter={filter ?? {}} categories={categories} onChange={changeFilter} />
      <TransactionList items={items} onDelete={remove} />
    </>
  );
}
