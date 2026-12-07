import StudentProvider from './StudentProvider';
import ThemeProvider from './ThemeProvider';
import PropTypes from 'prop-types';
// Central composition point for providers; keeps the React entry point readable.
export default function AppProviders({ children }) {
  return <ThemeProvider><StudentProvider>{children}</StudentProvider></ThemeProvider>;
}
AppProviders.propTypes = { children: PropTypes.node.isRequired };


