import React from 'react';
import ReactDOM from 'react-dom/client';
import { createStore, applyMiddleware } from 'redux';
import { Provider } from 'react-redux';
// ここがポイント：thunk を { } で囲んでインポートします
import { thunk } from 'redux-thunk';
import './index.css';
import reducer from './reducers';
import EventsIndex from './components/event_index';
import reportWebVitals from './reportWebVitals';

// ミドルウェアとして thunk を適用して store を作成
const store = createStore(reducer, applyMiddleware(thunk));

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <Provider store={store}>
    <EventsIndex />
  </Provider>
);

reportWebVitals();