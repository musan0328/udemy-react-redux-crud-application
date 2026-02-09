// import logo from './logo.svg';
// import './App.css';
import React from 'react'; // この行を追加


const App = () => {
  const profiles = [
    { name: "Nobita", age: 12},
    { name: "Shizuka", age: 13},
    { name: "NoName" }
  ]
  return (
    <div>
      {
        profiles.map((profile, index) => {
          return <User name={profile.name} age={profile.age} key={index} />
        })
      }
    </div>
  )
}

const User = (props) => {
  return <div>Hi, I am {props.name}, and {props.age} years old!</div>
}

User.defaultProps = {
  age: 1
}

export default App;
