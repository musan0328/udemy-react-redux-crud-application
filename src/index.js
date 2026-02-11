import React from 'react';
import ReactDOM from 'react-dom/client';
import { createStore, applyMiddleware } from 'redux';
import { Provider } from 'react-redux';
import { thunk } from 'redux-thunk';
import { BrowserRouter, Route, Routes } from 'react-router-dom'; // Switch を Routes に変更

import './index.css';
import reducer from './reducers';
import EventsIndex from './components/events_index';
import EventsNew from './components/events_new'; 
import reportWebVitals from './reportWebVitals';


const store = createStore(reducer, applyMiddleware(thunk));


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <Provider store={store}>
    <BrowserRouter>
      <Routes> {/* Switch ではなく Routes を使います */}
        {/* v6からは component ではなく element を使い、コンポーネントをタグ形式で渡します */}
        {/* <Route path="/events/new" element={<EventsNew />} /> */}
        {/* element={<Component />} 形式: 以前の教材（v5以前）では component={EventsIndex} 
        と書いていましたが、最新版では element={<EventsIndex />} と記述するのがルール */}
        <Route path="/events/new" element={<EventsNew />} />
        <Route path="/" element={<EventsIndex />} />
      </Routes>
    </BrowserRouter>
  </Provider>
);

reportWebVitals();