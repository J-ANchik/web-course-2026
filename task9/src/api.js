// загрузка задач с jsonplaceholder (https://jsonplaceholder.typicode.com/todos)
const URL = 'https://jsonplaceholder.typicode.com/todos?_limit=10'   // 10 штук, а не все 200

// возвращает массив задач уже в формате нашего приложения {id,text,completed,createdAt}
export async function fetchTodosFromApi() {
  const res = await fetch(URL)
  if (!res.ok) throw new Error('ошибка сервера ' + res.status)
  const data = await res.json()

  const now = Date.now()
  return data.map((t, i) => ({
    id: 'jp-' + t.id,        // префикс, чтобы id не совпали с нашими (у API они 1, 2, 3...)
    text: t.title,
    completed: t.completed,
    createdAt: now - i,      // у API нет даты, поэтому порядок из API сохраняем через i
  }))
}
