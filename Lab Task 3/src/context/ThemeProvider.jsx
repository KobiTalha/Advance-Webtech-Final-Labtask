import { useState } from 'react';
import PropTypes from 'prop-types';
import { ThemeContext } from './ThemeContext';
export default function ThemeProvider({ children }) {
  const [theme] = useState('light');
  return <ThemeContext.Provider value={{ theme }}>{children}</ThemeContext.Provider>;
}
ThemeProvider.propTypes = { children: PropTypes.node.isRequired };
