import React from 'react';

// toggleTodo, deleteTodo — action creator'lar
import { toggleTodo, deleteTodo } from '../features/todos/todosSlice';
import { useDispatch } from 'react-redux';

// todo — props orqali keladi (TodoList yuboradi)
function TodoItem({ todo }) {

  const dispatch = useDispatch();

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>

      {/* Checkbox — bosilganda toggleTodo chaqiriladi */}
      <input
        type="checkbox"
        checked={todo.completed}   // store'dagi completed qiymati
        onChange={() => dispatch(toggleTodo(todo.id))}
      />

      {/* Bajarilgan vazifaga chiziq tortish */}
      <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
        {todo.text}
      </span>

      {/* O'chirish tugmasi */}
      <button onClick={() => dispatch(deleteTodo(todo.id))}>
        {/* deleteTodo(todo.id) => { type: 'todos/deleteTodo', payload: id } */}
        O'chirish
      </button>

    </div>
  );
}

export default TodoItem;