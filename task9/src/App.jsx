import { useState, useEffect, useMemo, useCallback } from 'react'
import { TodoForm } from './TodoForm'
import Filters from './Filters'
import Sorting from './Sorting'
import Stats from './Stats'
import ImportButton from './ImportButton'
import { TodoList } from './TodoList'
import { filters, sorts, createInitialTodos } from './config'
import { loadTodos, saveTodos } from './storage'

export default function App() {
  console.log("RErender App")

  // ===== состояние =====
  // функция в useState - "ленивая" инициализация: выполняется один раз при первом рендере.
  // Читаем сохранённый список, если его нет - берём стартовые задачи
  const [todos,setTodos]=useState(()=>loadTodos() ?? createInitialTodos())
  const [filter,setFilter]=useState('all')  // id текущего фильтра
  const [sort,setSort]=useState('new')      // id текущей сортировки

  // ===== сохранение в localStorage =====
  // useEffect нужен здесь по делу: это "синхронизация с внешней системой" (localStorage).
  // Срабатывает после рендера, но только когда изменился todos (а не фильтр или сортировка)
  useEffect(()=>{
    saveTodos(todos)
  },[todos])

  // ===== обработчики (передаём вниз через props) =====
  // useCallback: функция создаётся один раз и остаётся той же ссылкой между рендерами.
  // Иначе у каждого рендера App были бы "новые" функции, и React.memo у детей не помогал бы.
  // Важно: внутри setTodos(prev => ...) вместо todos, поэтому todos в зависимости не нужен ([] пустой)
  const handleAdd=useCallback((text,completed)=>{
    const now=Date.now()
    const newTodo={id:now,text:text,completed:completed,createdAt:now}  // id из времени - уникальный
    setTodos(prev=>[newTodo,...prev])
  },[])

  const handleToggle=useCallback((id)=>{
    setTodos(prev=>prev.map(t=>t.id===id ? {...t,completed:!t.completed} : t))   // меняем только одну задачу,
  },[])                                                                          // остальные объекты остаются теми же

  const handleDelete=useCallback((id)=>{
    setTodos(prev=>prev.filter(t=>t.id!==id))
  },[])

  // задачи, пришедшие из API: добавляем только те, которых ещё нет (чтобы не было дублей)
  const handleImport=useCallback((loaded)=>{
    setTodos(prev=>{
      const existing=new Set(prev.map(t=>t.id))
      return [...loaded.filter(t=>!existing.has(t.id)),...prev]
    })
  },[])

  // ===== фильтрация + сортировка =====
  // useMemo: пересчитываем только если изменились todos, filter или sort.
  // В стейте todos остаются ВСЕ задачи в исходном порядке, фильтруем и сортируем только для показа
  const visibleTodos=useMemo(()=>{
    const currentFilter=filters.find(f=>f.id===filter)
    const currentSort=sorts.find(s=>s.id===sort)
    const filtered=todos.filter(currentFilter.check)
    return [...filtered].sort(currentSort.compare)   // sort меняет массив на месте, поэтому сортируем копию
  },[todos,filter,sort])

  return (
    <div style={{ padding: "20px", maxWidth: "400px", fontFamily: "sans-serif" }}>
      <h2>Мои задачи</h2>
      <TodoForm onAdd={handleAdd} />
      <ImportButton onImport={handleImport} />
      <Filters filters={filters} currentFilter={filter} onChangeFilter={setFilter} />
      <Sorting sorts={sorts} currentSort={sort} onChangeSort={setSort} />
      <Stats todos={todos} />
      <TodoList todos={visibleTodos} onToggle={handleToggle} onDelete={handleDelete} />
    </div>
  );
}
