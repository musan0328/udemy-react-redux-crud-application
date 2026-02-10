// import logo from './logo.svg';
// import './App.css';
import React, { Component, Fragment } from 'react'; // この行を追加
import { connect } from 'react-redux'
import PropTypes from 'prop-types';

import { increment, decrement } from '../actions'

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


class App extends Component {
  // constructor(props) {
  //   super(props)
  //   console.log(this.state)
  //   this.state = { count: 0 }
  // }


  // handlePlusButton = () => {
  //   this.setState({ count: this.state.count + 1})
  // }

  //  handleMainasButton = () => {
  //   this.setState({ count: this.state.count - 1})
  // }


  render() {
   const props = this.props

   return (
    <React.Fragment>
      <div>value: { props.value }</div>
      <button onClick={props.increment}>+1</button>
      <button onClick={props.decrement}>-1</button>
    </React.Fragment>
   )
  }
}

const mapStateToProps = state => ({ value: state.count.value })

const mapDispatchProps = dispatch => ({
  increment: () => dispatch(increment()),
  decrement: () => dispatch(decrement())
})

// User.propTypes = {
//   name: PropTypes.string,
//   age: PropTypes.number
// }

// 修正前: export default App;

// 修正後
export default connect(mapStateToProps, mapDispatchProps)(App);
