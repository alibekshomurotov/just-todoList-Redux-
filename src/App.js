import React from 'react';
import AddTodo from './components/AddTodo';
import TodoList from './components/TodoList';
import FilterButtons from './components/FilterButtons';
import { useSelector } from 'react-redux';

function App() {

  // Statistika: nechta todo bor, nechtasi bajarilgan
  const items = useSelector(state => state.todos.items);
  const completedCount = items.filter(t => t.completed).length; // bajarilganlar soni
  const totalCount = items.length;                              // umumiy son

  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', padding: '20px' }}>

      <h1>📝 Todo Ilovasi</h1>

      {/* Statistika satri */}
      <p>{completedCount} / {totalCount} vazifa bajarildi</p>

      {/* Yangi vazifa qo'shish formasi */}
      <AddTodo />

      {/* Filter tugmalari */}
      <FilterButtons />

      {/* Vazifalar ro'yxati */}
      <TodoList />

    </div>
  );
}

export default App;