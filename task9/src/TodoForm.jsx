import { useState } from 'react';

// форма добавления: поле ввода + выбор типа задачи + кнопка
// props: onAdd(text, completed) - функция из App
export function TodoForm({ onAdd }) {
  const [text, setText] = useState('');
  const [type, setType] = useState('active');   // 'active' - невыполненная, 'done' - выполненная
  const [error, setError] = useState('');       // текст ошибки валидации

  const handleSubmit = (e) => {
    e.preventDefault();     // чтобы страница не перезагружалась
    let clean=text.trim()

    // проверки текста
    if (clean==='') {
      setError('Введите текст задачи')
      return
    }
    if(clean.length>100){
      setError('Слишком длинная задача, максимум 100 символов');
      return;
    }

    onAdd(clean, type==='done');   // вызываем функцию из App
    setText('');
    setError('')
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <div className="todo-form-row">
        <input
          type="text"
          className="todo-input"
          value={text}
          onChange={(e) => {setText(e.target.value); setError('')}}
          placeholder="Новая задача..."
        />
        <select value={type} onChange={(e)=>setType(e.target.value)}>
            <option value="active">Невыполненная</option>
            <option value="done">Выполненная</option>
        </select>
        <button type="submit" className="add-btn">Добавить</button>
      </div>
      {error!=='' && <p className="error">{error}</p>}
    </form>
  );
}
