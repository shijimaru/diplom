// client/src/main.jsx

import React from 'react';
import ReactDOM from 'react-dom/client';

import App from './App';

import { AuthProvider } from './context/AuthContext';
import { CatalogProvider } from './context/CatalogContext';
import { BookingProvider } from './context/BookingContext';
import { ProfileProvider } from './context/ProfileContext';

import './styles/global.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <BookingProvider>
        <CatalogProvider>
          <ProfileProvider>
            <App />
          </ProfileProvider>
        </CatalogProvider>
      </BookingProvider>
    </AuthProvider>
  </React.StrictMode>
);