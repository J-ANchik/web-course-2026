import { memo } from 'react';
import TodoItem from './TodoItem';

// список задач, сам ничего не хранит - просто рисует то что пришло в todos
export const TodoList = memo(function TodoList({ todos, onToggle, onDelete }) {
  console.log('render TodoList')
  if (todos.length === 0) {
    return <p style={{ color: '#888' }}>Список задач пуст</p>;
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}   // key обязательно, берём id
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
});
