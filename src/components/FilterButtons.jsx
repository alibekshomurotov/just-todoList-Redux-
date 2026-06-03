import React from 'react';

// setFilter — filter holatini o'zgartiruvchi action creator
import { setFilter } from '../features/todos/todosSlice';

// useDispatch — action yuborish uchun
// useSelector — store'dan ma'lumot O'QISH uchun
import { useDispatch, useSelector } from 'react-redux';

function FilterButtons() {

  const dispatch = useDispatch();

  // useSelector — store'dan joriy filter qiymatini o'qiymiz
  // state.todos — store.js da bergan nom (todos: todosReducer)
  // state.todos.filter — slice'dagi initialState.filter
  const currentFilter = useSelector(state => state.todos.filter);

  // Har bir tugma bosilganda shu filter o'rnatiladi
  const filters = [
    { value: 'all',       label: 'Barchasi' },
    { value: 'active',    label: 'Bajarilmagan' },
    { value: 'completed', label: 'Bajarilgan' },
  ];

  return (
    <div>
      {filters.map(f => (
        <button
          key={f.value}
          // Joriy filter tanlangan bo'lsa farqli stil berish uchun
          style={{ fontWeight: currentFilter === f.value ? 'bold' : 'normal' }}
          onClick={() => dispatch(setFilter(f.value))}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}

export default FilterButtons;