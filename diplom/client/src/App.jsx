import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';

import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contacts from './pages/Contacts';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import BookingWizard from './pages/BookingWizard';
import Payment from './pages/Payment';
import Success from './pages/Success';
import Specialists from './pages/Specialists';

function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#fafafa] font-sans antialiased text-gray-900">
      <Header />
      <main className="grow w-full max-w-6xl mx-auto px-6 py-10">
        {children}
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/specialists" element={<Specialists />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Динамический роутинг для вкладок личного кабинета */}
          <Route path="/profile" element={<Navigate to="/profile/scheduled" replace />} />
          <Route path="/profile/:tab" element={<Profile />} />
          
          <Route path="/booking" element={<BookingWizard />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/success" element={<Success />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}