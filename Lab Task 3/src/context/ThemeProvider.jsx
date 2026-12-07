import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { ThemeContext } from './ThemeContext';
export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  const toggleTheme = () => setTheme(current => current === 'light' ? 'dark' : 'light');
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    return () => { delete document.documentElement.dataset.theme; };
  }, [theme]);
  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}
ThemeProvider.propTypes = { children: PropTypes.node.isRequired };
