import React from 'react';
import { Link } from 'react-router-dom';
import LocaleContext from '../contexts/LocaleContext';
import translations from '../utils/translations';

function NotFoundPage() {
  return (
    <LocaleContext.Consumer>
      {(localeContext) => {
        const t = (key) => translations[localeContext.locale][key] || key;
        
        return (
          <div className="not-found">
            <h2>{t('notFound')}</h2>
            <p>{t('notFoundMessage')}</p>
            <Link to="/">{t('backToHome')}</Link>
          </div>
        );
      }}
    </LocaleContext.Consumer>
  );
}

export default NotFoundPage;