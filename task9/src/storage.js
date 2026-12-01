// работа с localStorage. Всё в try/catch: хранилище может быть недоступно
// (приватный режим, переполнение) или в нём может лежать мусор - приложение не должно падать
const KEY = 'todo-react:todos'

// возвращает массив задач или null, если сохранённого списка нет / он повреждён
export function loadTodos() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw === null) return null
    const data = JSON.parse(raw)
    return Array.isArray(data) ? data : null
  } catch {
    return null
  }
}

export function saveTodos(todos) {
  try {
    localStorage.setItem(KEY, JSON.stringify(todos))
  } catch {
    // не получилось сохранить - ничего страшного, просто не переживёт перезагрузку
  }
}
