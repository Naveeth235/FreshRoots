import React, { useEffect, useState } from 'react';
import '../styles/ViewProducts.css';
import ProductUpdateForm from "./ProductUpdateForm";
import ProductAddForm from "./ProductAddForm";
import Navbar from '../components/SellerNavbar';

const ViewProducts = () => {
  const [products, setProducts] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sellerEmail, setSellerEmail] = useState("");
  const [storeName, setStoreName] = useState("");
  const [showProductUpdateForm, setShowProductUpdateForm] = useState(false);
  const [editingProductId, setEditingProductId] = useState(null);

  useEffect(() => {
    const lsUser = JSON.parse(localStorage.getItem("user") || "{}");
    const emailFromLS = localStorage.getItem("userEmail") || lsUser.email || "";
    const token = localStorage.getItem("jwtToken");

    console.log("📦 LocalStorage userEmail:", emailFromLS);
    console.log("👤 LocalStorage full user object:", lsUser);

    setSellerEmail(emailFromLS);
    setStoreName(lsUser.storeName || lsUser.fullName || emailFromLS);

    fetch("http://localhost:8080/products", {
      headers: {
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      }
    })
      .then(res => res.json())
      .then(data => {
        console.log("✅ All products fetched from backend:", data);
        data.forEach(p =>
          console.log(`🔍 Product ID: ${p.id}, Seller: ${p.sellerEmail}`)
        );
        setProducts(data);
      })
      .catch(err => {
        console.error("❌ Failed to fetch products", err);
      });
  }, []);

  const filteredProducts = products
    .filter(p => {
      const productEmail = (p.sellerEmail || "").trim().toLowerCase();
      const sellerEmailTrimmed = sellerEmail.trim().toLowerCase();
      const isMatch = productEmail === sellerEmailTrimmed;

      console.log(`🔎 Checking match: [${productEmail}] === [${sellerEmailTrimmed}] → ${isMatch}`);
      return isMatch;
    })
    .filter(product => {
      const query = searchQuery.toLowerCase();
      return (
        (product.name && product.name.toLowerCase().includes(query)) ||
        (product.category && product.category.toLowerCase().includes(query)) ||
        (product.description && product.description.toLowerCase().includes(query))
      );
    });

  console.log("🧮 Final filtered products:", filteredProducts);

  const handleDelete = (id) => {
    fetch(`http://localhost:8080/products/${id}`, {
      method: 'DELETE',
    })
      .then(response => {
        if (response.ok) {
          setProducts(products.filter(product => product.id !== id));
          alert('Product made unavailable.');
        } else {
          alert('Product made unavailable.');
        }
      })
      .catch(error => {
        console.error('There was an error deleting the product!', error);
      });
  };

  const handleEdit = (id) => {
    setEditingProductId(id);
    setShowProductUpdateForm(!showProductUpdateForm);
  };

  const handleAddProduct = () => {
    setShowAddForm(!showAddForm);
  };

  const handleCloseForm = () => {
    setShowAddForm(false);
  };

  return (
    <div>
      <Navbar />
      <h1>{storeName ? `${storeName} – My Products` : "My Products"}</h1>

      <div className="top-bar">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <button className="add-product-button" onClick={handleAddProduct}>
          Add Product
        </button>
      </div>

      {showAddForm && (
        <ProductAddForm
          onClose={handleCloseForm}
          onAdd={(newProduct) => {
            setProducts([...products, newProduct]);
          }}
        />
      )}

      {showProductUpdateForm && editingProductId && (
        <ProductUpdateForm
          productId={editingProductId}
          onClose={() => {
            setShowProductUpdateForm(false);
            setEditingProductId(null);
          }}
          onUpdate={(updatedProduct) => {
            setProducts(products.map(p => p.id === updatedProduct.id ? updatedProduct : p));
            setShowProductUpdateForm(false);
            setEditingProductId(null);
          }}
        />
      )}

      {filteredProducts.length === 0 && (
        <p style={{ textAlign: "center", padding: "1rem", color: "gray" }}>
          No products found for this seller.
        </p>
      )}

      {filteredProducts.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Category</th>
              <th>Description</th>
              <th>Stock Qty</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map(product => (
              <tr key={product.id}>
                <td>{product.name}</td>
                <td>{product.price}</td>
                <td>{product.category}</td>
                <td>{product.description}</td>
                <td>{product.stock_quantity ?? product.stockQuantity}</td>
                <td>
                  <div className="action-buttons">
                    <button
                      className="action-button edit"
                      onClick={() => handleEdit(product.id)}
                    >
                      Edit
                    </button>
                    <button
                      className="action-button delete"
                      onClick={() => handleDelete(product.id)}
                    >
                      Make Unavailable
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ViewProducts;