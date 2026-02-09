// import logo from './logo.svg';
// import './App.css';
import React, { Component, Fragment } from 'react'; // この行を追加
import PropTypes from 'prop-types';


// const App = () => {
//   const profiles = [
//     { name: "Nobita", age: 12},
//     { name: "Shizuka", age: 13},
//     { name: "NoName" }
//   ]
//   return (
//     <div>
//       {
//         profiles.map((profile, index) => {
//           return <User name={profile.name} age={profile.age} key={index} />
//         })
//       }
//     </div>
//   )
// }

const App = () => {
  return (<Counter></Counter>)
}

class Counter extends Component {
  constructor(props) {
    super(props)
    console.log(this.state)
    this.state = { count: 0 }
  }


  handlePlusButton = () => {
    this.setState({ count: this.state.count + 1})
  }

   handleMainasButton = () => {
    this.setState({ count: this.state.count - 1})
  }


  render() {
   return (
    <React.Fragment>
      <div>count: { this.state.count }</div>
      <button onClick={this.handlePlusButton}>+1</button>
      <button onClick={this.handleMainasButton}>-1</button>
    </React.Fragment>
   )
  }
}


// User.propTypes = {
//   name: PropTypes.string,
//   age: PropTypes.number
// }

export default App;
