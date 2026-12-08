// одна задача. Своего состояния нет - всё приходит через props:
// todo - объект {id,text,completed}, onToggle(id) и onDelete(id) - функции из App
function TodoItem({ todo, onToggle, onDelete }) {

    console.log('render '+todo.text)   // смотрим когда перерисовывается (пригодится во 2 части)
  return (
    <li className={'todo-item' + (todo.completed ? ' done' : '')}>   {/* done - для зачёркивания */}
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />

      <span className="todo-text">
        {todo.text}
      </span>

      <button onClick={() => onDelete(todo.id)} className="del-btn">
        Удалить
      </button>
    </li>
  );
}

export default TodoItem
