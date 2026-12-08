// счётчики, считаем по ВСЕМ задачам (не по отфильтрованным)
function Stats({ todos }) {
  let total=todos.length
  let done=todos.filter(t=>t.completed).length   // выполненные
  let left=total-done                            // оставшиеся

  return (
    <p className="stats">Всего: {total}, Осталось: {left}, Выполнено: {done}</p>
  )
}

export default Stats
