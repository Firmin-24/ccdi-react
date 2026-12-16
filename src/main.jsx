import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/variables.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/home.css';
import './styles/pages.css';
import './styles/certificates.css';
import './styles/mobile.css';

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
