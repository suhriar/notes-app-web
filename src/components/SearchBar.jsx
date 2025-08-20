import React from 'react';
import LocaleContext from '../contexts/LocaleContext';
import translations from '../utils/translations';

function SearchBar({ keyword, onSearch }) {
  const onSearchChangeHandler = (event) => {
    onSearch(event.target.value);
  };

  return (
    <LocaleContext.Consumer>
      {(localeContext) => {
        const t = (key) => translations[localeContext.locale][key] || key;
        
        return (
          <input
            className="search-bar"
            type="text"
            placeholder={t('searchPlaceholder')}
            value={keyword}
            onChange={onSearchChangeHandler}
          />
        );
      }}
    </LocaleContext.Consumer>
  );
}

export default SearchBar;