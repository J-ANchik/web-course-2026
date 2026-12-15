export default function Filters({ filter, categories, onChange }) {
  // пустые значения в запрос не попадают
  function update(event) {
    const next = { ...filter, [event.target.name]: event.target.value };
    if (!event.target.value) delete next[event.target.name];
    onChange(next);
  }

  return (
    <form id="filters" onChange={update} onSubmit={(e) => e.preventDefault()}>
      <label>Тип
        <select name="type" value={filter.type ?? ''} onChange={() => {}}>
          <option value="">Все</option>
          <option value="expense">Расходы</option>
          <option value="income">Доходы</option>
        </select>
      </label>
      <label>Категория
        <select name="category_id" value={filter.category_id ?? ''} onChange={() => {}}>
          <option value="">Все</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </label>
      <label>С <input name="from" type="date" value={filter.from ?? ''} onChange={() => {}} /></label>
      <label>По <input name="to" type="date" value={filter.to ?? ''} onChange={() => {}} /></label>
      <button type="button" onClick={() => onChange({})}>Сбросить</button>
    </form>
  );
}
