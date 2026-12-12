// только отрисовка
const money = (value) => `${value.toLocaleString('ru-RU', { maximumFractionDigits: 2 })} ₽`;

export function renderOptions(select, categories, emptyText) {
  const options = categories.map((category) => new Option(category.name, category.id));
  if (emptyText) options.unshift(new Option(emptyText, ''));
  select.replaceChildren(...options);
}

function createButton(text, onClick) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = text;
  button.addEventListener('click', onClick);
  return button;
}

export function renderList(list, items, { onEdit, onDelete }) {
  const rows = items.map((item) => {
    const row = document.createElement('li');
    const info = document.createElement('span');
    // textContent, а не innerHTML: комментарий пользователя не выполнится как HTML
    info.textContent = `${item.date}, ${item.category}${item.comment ? `: ${item.comment}` : ''}`;
    const amount = document.createElement('strong');
    amount.className = item.type;
    amount.textContent = `${item.type === 'income' ? '+' : '−'}${money(item.amount)}`;
    row.append(info, amount, createButton('Изменить', () => onEdit(item)), createButton('Удалить', () => onDelete(item.id)));
    return row;
  });
  if (!rows.length) {
    const empty = document.createElement('li');
    empty.textContent = 'Операций нет. Добавьте первую или сбросьте фильтры.';
    rows.push(empty);
  }
  list.replaceChildren(...rows);
}

export function renderSummary(items) {
  const sum = (type) => items
    .filter((item) => item.type === type)
    .reduce((total, item) => total + item.amount, 0);
  document.querySelector('#income').textContent = money(sum('income'));
  document.querySelector('#expense').textContent = money(sum('expense'));
  document.querySelector('#balance').textContent = money(sum('income') - sum('expense'));
}
