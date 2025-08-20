import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../utils/api';
import LocaleContext from '../contexts/LocaleContext';
import translations from '../utils/translations';
import RegisterInput from '../components/RegisterInput';

function RegisterPage() {
  const navigate = useNavigate();

  const onRegisterHandler = async ({ name, email, password }) => {
    const { error } = await register({ name, email, password });
    if (!error) {
      navigate('/');
    }
  };

  return (
    <LocaleContext.Consumer>
      {(localeContext) => {
        const t = (key) => translations[localeContext.locale][key] || key;
        
        return (
          <div className="register-page">
            <h2>{t('registerTitle')}</h2>
            <RegisterInput register={onRegisterHandler} />
            <p>
              {t('hasAccount')} <Link to="/">{t('login')}</Link>
            </p>
          </div>
        );
      }}
    </LocaleContext.Consumer>
  );
}

export default RegisterPage;