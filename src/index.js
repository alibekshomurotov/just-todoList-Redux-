import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// store — 4-qadamda yaratgan store'imiz
import { store } from './app/store';

// Provider — Redux store'ni butun ilovaga ulaydi
// Provider bo'lmasa useSelector va useDispatch ishlamaydi
import { Provider } from 'react-redux';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    {/* store={store} — qaysi store ishlatilishini aytamiz */}
    <Provider store={store}>
      <App />   {/* butun ilova Provider ichida */}
    </Provider>
  </React.StrictMode>
);