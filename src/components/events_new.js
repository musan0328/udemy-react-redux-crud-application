import React, { Component } from 'react';
import { connect } from 'react-redux';
import { Field, reduxForm } from 'redux-form';
import { Link, useNavigate } from 'react-router-dom'; // useNavigate を追加

import { postEvent } from '../actions'

// クラスコンポーネントで navigate を使うためのラッパー関数
function withNavigation(Component) {
  return props => <Component {...props} navigate={useNavigate()} />;
}

class EventsNew extends Component {
    constructor(props) {
        super(props)
        this.onSubmit = this.onSubmit.bind(this)
    }

    renderField(field) {
        const { input, label, type, meta: { touched, error, submitFailed } } = field
        return (
            <div style={{ marginBottom: '10px' }}>
                <input {...input} placeholder={label} type={type} />
                {(touched || submitFailed) && error && 
                    <span style={{ color: 'red', marginLeft: '10px' }}>{error}</span>
                }
            </div>
        )
    }

    async onSubmit(values) {
        await this.props.postEvent(values)
        // history.push('/') ではなく navigate('/') を使う
        this.props.navigate('/')
    }
    render() {
        // invalid を props から取り出すように戻します
        const { handleSubmit, submitting, invalid } = this.props

        return (
            <form onSubmit={handleSubmit(this.onSubmit)}>
                <div>
                    <Field label="Title" name="title" type="text" component={this.renderField} />
                </div>
                <div>
                    <Field label="Body" name="body" type="text" component={this.renderField} />
                </div>

                <div style={{ marginTop: '20px' }}>
                    {/* invalid が true（未入力やバリデーションエラーあり）のとき、ボタンを非活性（disabled）にします */}
                    <input 
                        type="submit" 
                        value="Submit" 
                        disabled={submitting || invalid} 
                    />
                    <Link to="/" style={{ marginLeft: '10px' }}>Cancel</Link>
                </div>
            </form>
        )
    }
}

const validate = values => {
    const errors = {}
    if (!values.title) errors.title = "Enter a title, please."
    if (!values.body) errors.body = "Enter a body, please."
    return errors
}

const mapDispatchProps = ({ postEvent })

// withNavigation でラップしてから export する
export default connect(null, mapDispatchProps)(
    reduxForm({ validate, form: 'eventNewForm' })(withNavigation(EventsNew))
)