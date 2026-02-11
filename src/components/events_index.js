// import logo from './logo.svg';
// import './App.css';
import React, { Component, Fragment } from 'react'; // この行を追加
import { connect } from 'react-redux'
import { Link } from 'react-router-dom';
import _ from 'lodash'

import { readEvents } from '../actions';


class EventsIndex extends Component {
  componentDidMount() {
    this.props.readEvents()
  }

  renderEvents() {
    return _.map(this.props.events, event => (
      <tr key={event.id}>
        <td>{event.id}</td>
        <td>{event.title}</td>
        <td>{event.body}</td>
      </tr>
    ))
  }

  render() {
   return (
    <React.Fragment>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Body</th>
          </tr>
        </thead>

        <tbody>
          {this.renderEvents()}
        </tbody>
      </table>

      <Link to="/events/new">New Events</Link>
    </React.Fragment>
   )
  }
}

const mapStateToProps = state => ({events: state.events})

const mapDispatchProps = ({ readEvents })
// const mapDispatchProps = dispatch => ({
//   increment: () => dispatch(increment()),
//   decrement: () => dispatch(decrement())
// })

export default connect(mapStateToProps, mapDispatchProps)(EventsIndex);
