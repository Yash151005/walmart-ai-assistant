import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';  // 👉 you missed this import
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>     {/* 👉 ADD THIS */}
      <App />
    </BrowserRouter>
  </StrictMode>
);
