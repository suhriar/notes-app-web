import React from 'react';
import { Link } from 'react-router-dom';
import { login } from '../utils/api';
import LocaleContext from '../contexts/LocaleContext';
import translations from '../utils/translations';
import LoginInput from '../components/LoginInput';

function LoginPage({ loginSuccess }) {
  const onLoginHandler = async ({ email, password }) => {
    const { error, data } = await login({ email, password });
    if (!error) {
      loginSuccess(data);
    }
  };

  return (
    <LocaleContext.Consumer>
      {(localeContext) => {
        const t = (key) => translations[localeContext.locale][key] || key;
        
        return (
          <div className="login-page">
            <h2>{t('loginTitle')}</h2>
            <LoginInput login={onLoginHandler} />
            <p>
              {t('noAccount')} <Link to="/register">{t('register')}</Link>
            </p>
          </div>
        );
      }}
    </LocaleContext.Consumer>
  );
}

export default LoginPage;