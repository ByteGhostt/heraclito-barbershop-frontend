/**
 * main.jsx - Punto de entrada del front-end.
 * Monta el componente principal <App /> dentro del <div id="root"> de index.html.
 */
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
