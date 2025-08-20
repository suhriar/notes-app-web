import React from 'react';
import PropTypes from 'prop-types';
import LocaleContext from '../contexts/LocaleContext';
import translations from '../utils/translations';

class RegisterInput extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    };

    this.onNameChangeEventHandler = this.onNameChangeEventHandler.bind(this);
    this.onEmailChangeEventHandler = this.onEmailChangeEventHandler.bind(this);
    this.onPasswordChangeEventHandler = this.onPasswordChangeEventHandler.bind(this);
    this.onConfirmPasswordChangeEventHandler = this.onConfirmPasswordChangeEventHandler.bind(this);
    this.onSubmitEventHandler = this.onSubmitEventHandler.bind(this);
  }

  onNameChangeEventHandler(event) {
    this.setState(() => {
      return {
        name: event.target.value,
      };
    });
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

  onConfirmPasswordChangeEventHandler(event) {
    this.setState(() => {
      return {
        confirmPassword: event.target.value,
      };
    });
  }

  onSubmitEventHandler(event) {
    event.preventDefault();
    
    if (this.state.password !== this.state.confirmPassword) {
      alert('Password dan konfirmasi password tidak cocok');
      return;
    }

    const { name, email, password } = this.state;
    this.props.register({ name, email, password });
  }

  render() {
    return (
      <LocaleContext.Consumer>
        {(localeContext) => {
          const t = (key) => translations[localeContext.locale][key] || key;
          
          return (
            <form className="register-input" onSubmit={this.onSubmitEventHandler}>
              <input 
                type="text" 
                placeholder={t('name')}
                value={this.state.name}
                onChange={this.onNameChangeEventHandler}
                required
              />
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
              <input 
                type="password" 
                placeholder={t('confirmPassword')}
                value={this.state.confirmPassword}
                onChange={this.onConfirmPasswordChangeEventHandler}
                required
              />
              <button type="submit">{t('registerButton')}</button>
            </form>
          );
        }}
      </LocaleContext.Consumer>
    );
  }
}

RegisterInput.propTypes = {
  register: PropTypes.func.isRequired,
};

export default RegisterInput;