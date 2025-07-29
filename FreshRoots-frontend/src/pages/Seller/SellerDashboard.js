import React from 'react';
import '../../styles/AdminDashboard.css';
import Navbar from '../../components/SellerNavbar';

const AdminDashboard = () => {
  return (
    <div>
      <Navbar />
      <nav>
        <ul>
          <li><a href="/products">Manage Products</a></li>
          <li><a href="/sellerorders">Manage Orders</a></li>
          <li><a href="/viewpromocodes">Manage Discounts</a></li>
        </ul>
      </nav>

      <div className="container">
        <h1>Seller Dashboard</h1>
        <div className="admin-actions">
          <ActionCard title="Manage Products" link="/products" />
          <ActionCard title="Manage Orders" link="/sellerorders" />
          <ActionCard title="Manage Discounts" link="/viewpromocodes" />
        </div>
      </div>
    </div>
  );
};

const ActionCard = ({ title, link }) => (
  <div className="action-card">
    <h2>{title}</h2>
    <a href={link}>Go</a>
  </div>
);

export default AdminDashboard;
