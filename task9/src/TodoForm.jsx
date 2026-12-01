import { memo, useState } from 'react';

// форма добавления: поле ввода + выбор типа задачи + кнопка
// props: onAdd(text, completed) - функция из App
// memo: ввод текста меняет только состояние самой формы, остальные компоненты не затрагиваются
export const TodoForm = memo(function TodoForm({ onAdd }) {
  console.log('render TodoForm')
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
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <div style={{ display: 'flex', gap: '8px' }}>
        <input
          type="text"
          value={text}
          onChange={(e) => {setText(e.target.value); setError('')}}
          placeholder="Новая задача..."
          style={{ flex: 1, padding: '6px' }}
        />
        <select value={type} onChange={(e)=>setType(e.target.value)}>
            <option value="active">Невыполненная</option>
            <option value="done">Выполненная</option>
        </select>
        <button type="submit">Добавить</button>
      </div>
      {error!=='' && <p style={{color:'red', margin:'6px 0 0'}}>{error}</p>}
    </form>
  );
});
