// import logo from './logo.svg';
// import './App.css';
import React from 'react'; // この行を追加

function App() {
  return (
    <React.Fragment>
      <label htmlFor="bar">bar</label>
      <input type="text" onClick={() => {console.log("I am clicked!")}} />
    </React.Fragment>
  );
}

export default App;
