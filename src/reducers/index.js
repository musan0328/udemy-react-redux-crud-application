import { combineReducers } from 'redux'

import { reducer as form } from 'redux-form'
// events.js をevents という名前で定義する
import events from './events'

// eventsの定義
export default combineReducers({ events, form })