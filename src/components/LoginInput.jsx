import React from 'react';
import PropTypes from 'prop-types';
import LocaleContext from '../contexts/LocaleContext';
import translations from '../utils/translations';

class LoginInput extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      email: '',
      password: '',
    };

    this.onEmailChangeEventHandler = this.onEmailChangeEventHandler.bind(this);
    this.onPasswordChangeEventHandler = this.onPasswordChangeEventHandler.bind(this);
    this.onSubmitEventHandler = this.onSubmitEventHandler.bind(this);
  }

  onEmailChangeEventHandler(event) {
    this.setState(() => {
      return {
        email: event.target.value,
      };
    });
  }

  onPasswordChangeEventHandler(event) {
    this.setState(() => {
      return {
        password: event.target.value,
      };
    });
  }

  onSubmitEventHandler(event) {
    event.preventDefault();
    this.props.login(this.state);
  }

  render() {
    return (
      <LocaleContext.Consumer>
        {(localeContext) => {
          const t = (key) => translations[localeContext.locale][key] || key;
          
          return (
            <form className="login-input" onSubmit={this.onSubmitEventHandler}>
              <input 
                type="email" 
                placeholder={t('email')}
                value={this.state.email}
                onChange={this.onEmailChangeEventHandler}
                required
              />
              <input 
                type="password" 
                placeholder={t('password')}
                value={this.state.password}
                onChange={this.onPasswordChangeEventHandler}
                required
              />
              <button type="submit">{t('loginButton')}</button>
            </form>
          );
        }}
      </LocaleContext.Consumer>
    );
  }
}

LoginInput.propTypes = {
  login: PropTypes.func.isRequired,
};

export default LoginInput;