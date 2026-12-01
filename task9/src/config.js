// Всё, что можно расширять "одной строчкой", лежит здесь.
// Эти массивы объявлены ВНЕ компонентов: у них одна и та же ссылка между рендерами,
// поэтому React.memo/useMemo не считают их "новыми" на каждый рендер.

// ===== фильтры =====
// check(todo) -> true, если задачу надо показать
// чтобы добавить новый фильтр - допиши ещё одну строчку, больше нигде менять не надо
export const filters = [
  { id: 'all', title: 'Все', check: () => true },
  { id: 'active', title: 'Активные', check: (t) => !t.completed },
  { id: 'done', title: 'Завершённые', check: (t) => t.completed },
  //{ id:'long', title:'Длинные', check:(t)=>t.text.length>20 },
]

// ===== сортировки =====
// compare(a, b) - обычная функция сравнения для Array.sort
// чтобы добавить новую сортировку - допиши строчку, Sorting и App менять не надо
export const sorts = [
  { id: 'new', title: 'Сначала новые', compare: (a, b) => b.createdAt - a.createdAt },
  { id: 'old', title: 'Сначала старые', compare: (a, b) => a.createdAt - b.createdAt },
  { id: 'az', title: 'По алфавиту (А→Я)', compare: (a, b) => a.text.localeCompare(b.text, 'ru') },
  { id: 'za', title: 'По алфавиту (Я→А)', compare: (a, b) => b.text.localeCompare(a.text, 'ru') },
  //{ id:'len', title:'По длине', compare:(a,b)=>a.text.length-b.text.length },
]

// ===== стартовые задачи (показываются, пока в localStorage ничего нет) =====
// createdAt - время добавления в мс, по нему работает сортировка по дате
// (id для этого не годится: у задач из API id не являются временем)
export function createInitialTodos() {
  const now = Date.now()
  return [
    { id: 1, text: 'Разобраться с useState', completed: false, createdAt: now - 1000 },
    { id: 2, text: 'Понять что такое props', completed: true, createdAt: now - 2000 },
    { id: 3, text: 'Сделать лабу по реакту', completed: false, createdAt: now - 3000 },
  ]
}
