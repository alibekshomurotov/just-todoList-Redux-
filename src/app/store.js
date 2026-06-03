import { configureStore } from '@reduxjs/toolkit';

// Hali yozmaganmiz, lekin import qilib qo'yamiz (keyingi qadamda yozamiz)
import todosReducer from '../features/todos/todosSlice';

// configureStore — barcha slice'larni birlashtirgan yagona store yaratadi
export const store = configureStore({
  reducer: {
    // "todos" — bu nom bilan store'da saqlanadi
    // useSelector(state => state.todos) deb o'qiymiz
    todos: todosReducer,
  },
});