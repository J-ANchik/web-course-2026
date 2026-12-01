import { memo } from 'react'

// одна задача. Своего состояния нет - всё приходит через props:
// todo - объект {id,text,completed}, onToggle(id) и onDelete(id) - функции из App
function TodoItem({ todo, onToggle, onDelete }) {

    console.log('render '+todo.text)   // смотрим когда перерисовывается (пригодится во 2 части)
  return (
    <li
      style={{
        display: 'flex',  gap: '10px', padding: '8px', border: '1px solid #ddd', marginBottom:'4px'}}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />

      <span style={{ flex: 1, textDecoration: todo.completed ? 'line-through' : 'none', color: todo.completed ? '#888' : 'black' }}>
        {todo.text}
      </span>

      <button onClick={() => onDelete(todo.id)} style={{ color: 'red' }}>
        Удалить
      </button>
    </li>
  );
}

// memo: перерисовывается только если изменилась ИМЕННО ЭТА задача (todo - тот же объект,
// пока её не трогали) или функции. Функции стабильны благодаря useCallback в App
export default memo(TodoItem)
