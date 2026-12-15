import { money } from '@/lib/money';

export default function Summary({ items }) {
  const sum = (type) => items.filter((i) => i.type === type).reduce((total, i) => total + i.amount, 0);
  return (
    <section id="summary" aria-label="Сводка по показанным операциям">
      <p>Доходы <strong className="income">{money(sum('income'))}</strong></p>
      <p>Расходы <strong className="expense">{money(sum('expense'))}</strong></p>
      <p>Баланс <strong>{money(sum('income') - sum('expense'))}</strong></p>
    </section>
  );
}
