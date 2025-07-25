import React, { useEffect, useState } from 'react';
import '../styles/SellerRequests.css';
import Navbar from '../components/AdminNavbar.js';

const SellerRequests = () => {
  const [pendingRequests, setPendingRequests] = useState([]);
  const [approvedSellers, setApprovedSellers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRequests = async () => {
    try {
      const [pendingRes, approvedRes] = await Promise.all([
        fetch('http://localhost:8080/admin/pending-sellers'),
        fetch('http://localhost:8080/admin/approved-sellers')
      ]);

      const pendingData = await pendingRes.json();
      const approvedData = await approvedRes.json();

      setPendingRequests(pendingData);
      setApprovedSellers(approvedData);
    } catch (error) {
      console.error('Error fetching sellers:', error);
    } finally {
      setLoading(false);
    }
  };

  const approveSeller = async (userId) => {
    try {
      const response = await fetch(`http://localhost:8080/admin/approve-seller/${userId}`, {
        method: 'PUT',
      });
      if (response.ok) {
        alert('Seller approved');
        fetchRequests(); // Refresh both lists
      } else {
        alert('Failed to approve seller');
      }
    } catch (error) {
      console.error('Approval error:', error);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  return (
    <div className="seller-requests-container">
      <Navbar />
      <h1>Pending Seller Requests</h1>
      {loading ? (
        <p>Loading...</p>
      ) : pendingRequests.length === 0 ? (
        <div className="no-requests-text">
          No pending seller requests.
        </div>
      ) : (
        <table className="requests-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Address</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {pendingRequests.map((user) => (
              <tr key={user.id}>
                <td>{user.firstName} {user.lastName}</td>
                <td>{user.email}</td>
                <td>{user.phoneNumber}</td>
                <td>{user.address}</td>
                <td>
                  <button onClick={() => approveSeller(user.id)}>Approve</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <h1 style={{ marginTop: '40px' }}>Approved Sellers</h1>
      {loading ? (
        <p>Loading...</p>
      ) : approvedSellers.length === 0 ? (
        <p>No approved sellers yet.</p>
      ) : (
        <table className="requests-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Address</th>
            </tr>
          </thead>
          <tbody>
            {approvedSellers.map((user) => (
              <tr key={user.id}>
                <td>{user.firstName} {user.lastName}</td>
                <td>{user.email}</td>
                <td>{user.phoneNumber}</td>
                <td>{user.address}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default SellerRequests;
