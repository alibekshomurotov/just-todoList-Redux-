import React, { useState } from 'react';

// addTodo — slice'dan eksport qilgan action creator
import { addTodo } from '../features/todos/todosSlice';

// useDispatch — action yuborish uchun hook
import { useDispatch } from 'react-redux';

function AddTodo() {

  // text — input maydondagi joriy qiymat (lokal state)
  const [text, setText] = useState('');

  // dispatch — Redux store'ga action yuborish funksiyasi
  const dispatch = useDispatch();

  // Forma submit bo'lganda chaqiriladi
  const handleSubmit = (e) => {
    e.preventDefault();               // sahifa yangilanishini to'xtatamiz

    if (text.trim() === '') return;   // bo'sh matn bo'lsa hech narsa qilmaymiz

    // addTodo(text) — action yaratadi: { type: 'todos/addTodo', payload: text }
    // dispatch() — shu action'ni store'ga yuboradi
    dispatch(addTodo(text));

    setText('');                       // inputni tozalaymiz
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}                              // controlled input
        onChange={(e) => setText(e.target.value)} // har harf bosilganda yangilanadi
        placeholder="Yangi vazifa kiriting..."
      />
      <button type="submit">Qo'shish</button>
    </form>
  );
}

export default AddTodo;