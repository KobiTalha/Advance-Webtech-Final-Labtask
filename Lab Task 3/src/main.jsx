import AppProviders from './context/AppProviders';
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

createRoot(document.getElementById('root')).render(<React.StrictMode><AppProviders><App /></AppProviders></React.StrictMode>);
import './dashboard.css';

