import React from 'react';
import { useSelector } from 'react-redux';
import TodoItem from './TodoItem';

function TodoList() {

  // store'dan barcha todo'larni va joriy filterni o'qiymiz
  const items  = useSelector(state => state.todos.items);
  const filter = useSelector(state => state.todos.filter);

  // Filterlangan todo'lar — filter qiymatiga qarab ro'yxat o'zgaradi
  const filteredTodos = items.filter(todo => {
    if (filter === 'all')       return true;           // barchasi
    if (filter === 'active')    return !todo.completed; // faqat bajarilmaganlar
    if (filter === 'completed') return todo.completed;  // faqat bajarilganlar
    return true;
  });

  // Agar ko'rsatiladigan todo yo'q bo'lsa
  if (filteredTodos.length === 0) {
    return <p>Vazifalar yo'q.</p>;
  }

  return (
    <div>
      {/* filteredTodos — filter holatiga qarab ko'rinadigan ro'yxat */}
      {filteredTodos.map(todo => (
        // TodoItem — har bir vazifa uchun alohida komponent
        // key — React uchun har element noyob bo'lishi kerak
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
}

export default TodoList;