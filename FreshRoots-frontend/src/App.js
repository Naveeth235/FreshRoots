import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import RegistrationPage from './pages/RegistrationPage.js';
import AdminDashboard from './pages/AdminDashboard.js';
import HomePage from './pages/HomePage.js';
import ViewProducts from './pages/ViewProducts.js';
import ProductsPage from './pages/ProductsPage.js';
import UserProfile from './pages/UserProfile.js';
import CartPage from './pages/CartPage.js';
import Login from "./pages/Login";
import CheckoutPage from './pages/CheckoutPage.js';
import OrderConfirmationPage from './pages/OrderConfirmationPage.js';
import AdminOrders from './pages/AdminOrders.js';
import PromotionsPage from './pages/PromotionsPage.js';
import ViewPromoCodes from './pages/ViewPromoCodes.js';
import PromoCodeForm from './pages/PromoCodeForm.js';
import AdminRegistration from './pages/AdminRegistration.js';
import SellerRequests from './pages/SellerRequests';
import ApplySeller from './pages/ApplySeller';
import AdminProfile from './pages/AdminProfile.js';
import SellerDashboard from './pages/SellerDashboard.js';
import SellerProfile from './pages/SellerProfile.js';
import AdminProducts from './pages/AdminProducts.js';

const App = () => {
  const [userRole, setUserRole] = useState(localStorage.getItem('userRole'));

  useEffect(() => {
    const updateRole = () => {
      setUserRole(localStorage.getItem('userRole'));
    };
    window.addEventListener('storage', updateRole);
    return () => window.removeEventListener('storage', updateRole);
  }, []);

  return (
      <Router>
        <Routes>
          {/* Role-based access */}
          <Route
              path="/"
              element={userRole === 'USER' ? <HomePage /> : <Navigate to="/login" />}
          />
          {/* <Route
              path="/admin/Dashboard"
              element={userRole === 'ADMIN' ? <AdminDashboard /> : <Navigate to="/login" />}
          /> */}

          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<RegistrationPage />} />
          <Route path="/admin/register" element={<AdminRegistration />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/products" element={<ViewProducts />} />
          <Route path="/productPage" element={<ProductsPage />} />
          <Route path="/profile" element={<UserProfile />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/orderconfirmation" element={<OrderConfirmationPage />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/orders" element={<AdminOrders />} />
          <Route path="/promotions" element={<PromotionsPage />} />
          <Route path="/viewpromocodes" element={<ViewPromoCodes />} />
          <Route path="/promocodeform" element={<PromoCodeForm />} />
          <Route path="/seller-requests" element={<SellerRequests />} />
          <Route path="/apply-seller" element={<ApplySeller />} />  
          <Route path="/adminprofile" element={<AdminProfile />} />
          <Route path="/sellerdashboard" element={<SellerDashboard />} />
          <Route path="/sellerprofile" element={<SellerProfile />} />
          <Route path="/adminproducts" element={<AdminProducts />} />

          
          {/* Redirects */}
        </Routes>
      </Router>
  );
};

export default App;
