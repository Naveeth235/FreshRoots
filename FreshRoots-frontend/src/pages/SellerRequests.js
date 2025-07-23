import React, { useEffect, useState } from 'react';
import '../styles/SellerRequests.css';

const SellerRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRequests = async () => {
    try {
      const response = await fetch('http://localhost:8080/admin/pending-sellers');
      const data = await response.json();
      setRequests(data);
    } catch (error) {
      console.error('Error fetching seller requests:', error);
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
        fetchRequests(); // Refresh list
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
      <h1>Pending Seller Requests</h1>
      {loading ? (
        <p>Loading requests...</p>
      ) : requests.length === 0 ? (
        <p>No pending seller requests.</p>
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
            {requests.map((user) => (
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
    </div>
  );
};

export default SellerRequests;
