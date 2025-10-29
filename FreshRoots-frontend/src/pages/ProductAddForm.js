import React, { useEffect, useState } from 'react';
import '../styles/ProductAddForm.css';
import { getExampleImageForCategory, allExampleImages } from '../utils/productImageUtils';

function ProductAddForm({ onClose, onAdd }) {
  const [product, setProduct] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    stock_quantity: '',
  });

  const [imageFile, setImageFile] = useState(null);
  const [imageUrl, setImageUrl] = useState('');
  const [imagePreview, setImagePreview] = useState(null);
  const [imageInputType, setImageInputType] = useState('file'); // 'file' or 'url'
  const [categories, setCategories] = useState([]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImageUrl(''); // Clear URL if file is selected
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleImageUrlChange = (e) => {
    const url = e.target.value;
    setImageUrl(url);
    setImageFile(null); // Clear file if URL is entered
    setImagePreview(url);
  };

  const toggleImageInputType = () => {
    setImageInputType(imageInputType === 'file' ? 'url' : 'file');
    setImageFile(null);
    setImageUrl('');
    setImagePreview(null);
  };

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    fetch("http://localhost:8080/categories")
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(err => console.error("Failed to load categories", err));
  }, []);

  const handleSubmit = async (e) => {
  e.preventDefault();
  
  const token = localStorage.getItem("jwtToken");
  const user = JSON.parse(localStorage.getItem("user"));
  
  if (!token || !user?.email) {
    console.error("Authentication missing");
    return;
  }

  const formData = new FormData();
  formData.append("name", product.name);
  formData.append("description", product.description);
  formData.append("price", product.price);
  formData.append("category", product.category);
  formData.append("stock_quantity", product.stock_quantity);
  formData.append("email", user.email);  
  
  // Handle both file upload and URL
  if (imageFile) {
    formData.append("image", imageFile);
  } else if (imageUrl) {
    formData.append("imageUrl", imageUrl);
  }

  try {
    const response = await fetch('http://localhost:8080/products/add', {
      method: 'POST',
      body: formData,
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to add product');
    }

    const savedProduct = await response.json();
    console.log('Product added:', savedProduct);
    
    setProduct({ name: '', description: '', price: '', category: '', stock_quantity: '' });
    setImageFile(null);
    setImagePreview(null);
    
    if (onClose) onClose();
    if (onAdd) onAdd(savedProduct);
    
  } catch (error) {
    console.error('Error:', error.message);
    alert(`Failed to add product: ${error.message}`);
  }
};


  return (
    <div className="product-form">
      <h2>Add Product</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Name:
          <input
            type="text"
            name="name"
            value={product.name}
            onChange={handleChange}
          />
        </label>
        <br />
        <label>
          Description:
          <input
            type="text"
            name="description"
            value={product.description}
            onChange={handleChange}
          />
        </label>
        <br />
        <label>
          Price:
          <input
            type="number"
            name="price"
            value={product.price}
            onChange={handleChange}
          />
        </label>
        <br />
        <label>
          Category:
          <select name="category" value={product.category} onChange={handleChange}>
            <option value="" disabled>Select a category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.name} disabled={cat.name === "All Products"}>
                {cat.name}
              </option>
            ))}
          </select>
        </label>
        <br />
        <label>
          Stock Quantity:
          <input
            type="number"
            name="stock_quantity"
            value={product.stock_quantity}
            onChange={handleChange}
          />
        </label>
        <br />
        <div className="image-input-section">
          <label>Product Image:</label>
          <div className="image-input-toggle">
            <button
              type="button"
              className={`toggle-btn ${imageInputType === 'file' ? 'active' : ''}`}
              onClick={() => setImageInputType('file')}
            >
              Upload File
            </button>
            <button
              type="button"
              className={`toggle-btn ${imageInputType === 'url' ? 'active' : ''}`}
              onClick={() => setImageInputType('url')}
            >
              Image URL
            </button>
          </div>
          
          {imageInputType === 'file' ? (
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleImageChange}
            />
          ) : (
            <div>
              <input
                type="url"
                name="imageUrl"
                placeholder="Enter image URL (e.g., https://example.com/image.jpg)"
                value={imageUrl}
                onChange={handleImageUrlChange}
              />
              <div className="example-urls">
                <small>Quick examples:</small>
                <div className="url-examples">
                  {allExampleImages.slice(0, 3).map((url, index) => (
                    <button
                      key={index}
                      type="button"
                      className="example-url-btn"
                      onClick={() => {
                        setImageUrl(url);
                        setImagePreview(url);
                      }}
                      title="Click to use this image"
                    >
                      <img src={url} alt={`Example ${index + 1}`} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
        {imagePreview && (
          <div className="image-preview-container">
            <img className="preview-img" src={imagePreview} alt="Preview" />
          </div>
        )}
        <br />
        <button type="submit">Add Product</button>
        <br />
        {onClose && (
          <button type="button" onClick={onClose} className="cancel-button">
            Cancel
          </button>
        )}
      </form>
    </div>
  );
}

export default ProductAddForm;
