import PropTypes from 'prop-types';
// Central composition point for providers; keeps the React entry point readable.
export default function AppProviders({ children }) {
  return children;
}
AppProviders.propTypes = { children: PropTypes.node.isRequired };
