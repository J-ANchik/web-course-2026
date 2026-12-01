import { useState } from 'react'
import { TodoForm } from './TodoForm'
import Filters from './Filters'
import Stats from './Stats'
import { TodoList } from './TodoList'

export default function App() {
  console.log("RErender App")

  // ===== фильтры =====
  // чтобы добавить новый фильтр надо просто дописать сюда ещё одну строчку, больше нигде менять не надо
  let filters=[
    { id:'all', title:'Все', check:()=>true },
    { id:'active', title:'Активные', check:(t)=>!t.completed },
    { id:'done', title:'Завершённые', check:(t)=>t.completed },
    //{ id:'long', title:'Длинные', check:(t)=>t.text.length>20 },
  ]

  // ===== состояние =====
  const [todos,setTodos]=useState([
    { id:1, text:'Разобраться с useState', completed:false },   // стартовые задачи
    { id:2, text:'Понять что такое props', completed:true },
    { id:3, text:'Сделать лабу по реакту', completed:false },
  ])
  const [filter,setFilter]=useState('all')  // тут хранится id текущего фильтра

  // ===== обработчики (их передаём вниз через props) =====
  function handleAdd(text,completed){
    let newTodo={id:Date.now(),text:text,completed:completed}  // id берём из времени чтобы был уникальный
    setTodos([newTodo,...todos])  // новая задача в начало списка
    console.log(newTodo)
  }

  function handleToggle(id){
      let newTodos=todos.map(t=>t.id===id ? {...t,completed:!t.completed} : t)   // меняем только одну задачу
      setTodos(newTodos)
  }

  const handleDelete=(id)=>{
    let newTodos=todos.filter(t=>t.id!==id)    // убираем задачу с этим id
    setTodos(newTodos);
    console.log(newTodos)
  }

  // ===== фильтрация =====
  let currentFilter=filters.find(f=>f.id===filter)
  let visibleTodos=todos.filter(currentFilter.check)  // в стейте todos остаются ВСЕ задачи, фильтруем только для показа

  return (
    <div style={{ padding: "20px", maxWidth: "400px", fontFamily: "sans-serif" }}>
      <h2>Мои задачи</h2>
      <TodoForm onAdd={handleAdd} />
      <Filters filters={filters} currentFilter={filter} onChangeFilter={setFilter} />
      <Stats todos={todos} />
      <TodoList todos={visibleTodos} onToggle={handleToggle} onDelete={handleDelete} />
    </div>
  );
}
