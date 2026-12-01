import { memo } from 'react'

// счётчики, считаем по ВСЕМ задачам (не по отфильтрованным)
function Stats({ todos }) {
  console.log('render Stats')
  let total=todos.length
  let done=todos.filter(t=>t.completed).length   // выполненные
  let left=total-done                            // оставшиеся

  return (
    <p>Всего: {total}, Осталось: {left}, Выполнено: {done}</p>
  )
}

// memo: при смене фильтра/сортировки todos не меняется - счётчики не пересчитываются
export default memo(Stats)
