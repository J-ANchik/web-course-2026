import Link from 'next/link';
import { money } from '@/lib/money';

export default function TransactionList({ items, onDelete }) {
  if (!items.length) return <p>Операций нет. Добавьте первую или сбросьте фильтры.</p>;
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          <span>
            <Link href={`/transaction/${item.id}`}>{item.date}, {item.category}</Link>
            {item.comment && `: ${item.comment}`}
          </span>
          <strong className={item.type}>{item.type === 'income' ? '+' : '−'}{money(item.amount)}</strong>
          <Link href={`/add?id=${item.id}`}>Изменить</Link>
          <button type="button" onClick={() => onDelete(item.id)}>Удалить</button>
        </li>
      ))}
    </ul>
  );
}
