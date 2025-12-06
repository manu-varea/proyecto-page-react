import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';

import Header from '../components/common/Header';
import Footer from '../components/common/Footer';

import Home from '../pages/Home';
import Store from '../pages/Store';
import Cart from '../pages/Cart';
import Login from '../pages/Login';
import AdminProducts from '../pages/AdminProducts';

const AppRoutes = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/store" element={<Store />} />
        <Route path="/login" element={<Login />} />
        
        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/admin/products"
          element={
            <ProtectedRoute adminOnly>
              <AdminProducts />
            </ProtectedRoute>
          }
        />

        <Route
          path="*"
          element={
            <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
              <h1>404</h1>
              <p>Página no encontrada</p>
            </div>
          }
        />
      </Routes>
      <Footer />
    </>
  );
};

export default AppRoutes;