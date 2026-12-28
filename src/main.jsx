import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles/index.css';
import App from './App';
import { MobileLongPressTooltip } from './components/MobileLongPressTooltip';

createRoot(document.getElementById('root')).render(
  <>
    <App />
    <MobileLongPressTooltip />
  </>
);
