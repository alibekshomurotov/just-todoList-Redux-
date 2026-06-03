// createSlice — state, action va reducer'ni bir joyda yozish imkonini beradi
import { createSlice } from '@reduxjs/toolkit';

// nanoid — har bir todo uchun noyob ID yaratadi (Redux Toolkit ichida mavjud)
import { nanoid } from '@reduxjs/toolkit';

// Slice yaratamiz
const todosSlice = createSlice({

  // name — bu slice'ning nomi, action type'larda ishlatiladi
  // masalan: "todos/addTodo", "todos/toggleTodo"
  name: 'todos',

  // initialState — ilova boshlanganida state qanday bo'lishi
  initialState: {
    items: [],      // vazifalar ro'yxati (boshida bo'sh massiv)
    filter: 'all',  // filter holati: 'all' | 'active' | 'completed'
  },

  // reducers — state'ni o'zgartiruvchi funksiyalar (action'lar)
  reducers: {

    // addTodo — yangi vazifa qo'shish
    // state: joriy holat, action: dispatch qilingan ma'lumot
    addTodo: (state, action) => {
      // yangi todo ob'ekt yaratamiz
      const newTodo = {
        id: nanoid(),            // noyob ID (masalan: "Uakgb_J5m")
        text: action.payload,    // foydalanuvchi yozgan matn
        completed: false,         // boshida bajarilmagan
      };
      // state.items massiviga push qilamiz (Immer tufayli bu to'g'ri)
      state.items.push(newTodo);
    },

    // toggleTodo — vazifani bajarildi/bajarilmadi deb belgilash
    toggleTodo: (state, action) => {
      // action.payload = bosilgan todo'ning id'si
      // items ichidan shu id'ga ega todo'ni topamiz
      const todo = state.items.find(item => item.id === action.payload);
      if (todo) {
        // completed qiymatini teskari qilamiz: false->true yoki true->false
        todo.completed = !todo.completed;
      }
    },

    // deleteTodo — vazifani o'chirish
    deleteTodo: (state, action) => {
      // action.payload = o'chiriladigan todo'ning id'si
      // filter() — shu id'dan boshqa barcha todo'larni qoldiradi
      state.items = state.items.filter(item => item.id !== action.payload);
    },

    // setFilter — qaysi vazifalar ko'rinishini o'zgartirish
    setFilter: (state, action) => {
      // action.payload = 'all' | 'active' | 'completed'
      state.filter = action.payload;
    },

  },
});

// action creator'larni eksport qilamiz — komponentlarda dispatch qilish uchun
export const { addTodo, toggleTodo, deleteTodo, setFilter } = todosSlice.actions;

// reducer'ni eksport qilamiz — store.js da import qilish uchun
export default todosSlice.reducer;