import React from 'react';
import { Link } from 'react-router-dom';
import ThemeContext from '../contexts/ThemeContext';
import LocaleContext from '../contexts/LocaleContext';
import { FiHome, FiArchive, FiSun, FiMoon, FiLogOut, FiGlobe } from 'react-icons/fi';

function Navigation({ logout, name }) {
  return (
    <nav className="navigation">
      <ul>
        <li>
          <LocaleContext.Consumer>
            {(localeContext) => (
              <button onClick={localeContext.toggleLocale}>
                <FiGlobe />
                {localeContext.locale.toUpperCase()}
              </button>
            )}
          </LocaleContext.Consumer>
        </li>
        <li>
          <ThemeContext.Consumer>
            {(themeContext) => (
              <button onClick={themeContext.toggleTheme}>
                {themeContext.theme === 'dark' ? <FiSun /> : <FiMoon />}
              </button>
            )}
          </ThemeContext.Consumer>
        </li>
        {logout && (
          <>
            <li><Link to="/"><FiHome /></Link></li>
            <li><Link to="/archived"><FiArchive /></Link></li>
            <li>
              <button onClick={logout}>
                <FiLogOut />
                {name}
              </button>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Navigation;