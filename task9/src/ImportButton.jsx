import { memo, useState } from 'react'
import { fetchTodosFromApi } from './api'

// кнопка "загрузить задачи с jsonplaceholder"
// props: onImport(todos) - функция из App, получает массив загруженных задач
// loading и error - локальное состояние кнопки, остальному приложению оно не нужно
function ImportButton({ onImport }) {
  console.log('render ImportButton')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // запрос идёт в обработчике клика, а не в useEffect: он нужен по действию пользователя,
  // а не "при каждом рендере"
  async function handleClick() {
    setLoading(true)
    setError('')
    try {
      const loaded = await fetchTodosFromApi()
      onImport(loaded)
    } catch (e) {
      setError('Не удалось загрузить задачи: ' + e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ marginBottom: '10px' }}>
      <button onClick={handleClick} disabled={loading}>
        {loading ? 'Загрузка...' : 'Загрузить задачи с jsonplaceholder'}
      </button>
      {error !== '' && <p style={{ color: 'red', margin: '6px 0 0' }}>{error}</p>}
    </div>
  )
}

export default memo(ImportButton)
