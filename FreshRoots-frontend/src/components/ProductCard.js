import "../styles/ProductCard.css"
import {useState} from "react"
import {addToCart} from "../utils/CartUtils"

function ProductCard({ product }) {
  const [adding, setAdding] = useState(false)
  const [feedback, setFeedback] = useState("")

  // Function to get product image based on category
  const getProductImage = () => {
    // Category-based images
    const categoryImages = {
      "Organic Fruits": "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400&h=300&fit=crop",
      "Fresh Vegetables": "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop",
      "Leafy Greens": "https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?w=400&h=300&fit=crop",
      "Herbs & Spices": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
      "Home Baked Goods": "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop",
      "Homemade Snacks": "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&h=300&fit=crop",
      "Fresh Flowers & Bouquets": "https://images.unsplash.com/photo-1574684891174-df6b02ab38d7?w=400&h=300&fit=crop",
      "Indoor Plants & Saplings": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop",
      "Farm-Fresh Eggs": "https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?w=400&h=300&fit=crop",
      "Handcrafted Gifts": "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=300&fit=crop"
    };

    // Use category image if available, otherwise use a generic image
    return categoryImages[product.category] || "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=300&fit=crop";
  };

  const productImageSrc = getProductImage();

  const handleAddToCart = async () => {
    setAdding(true);
    try {
      const message = await addToCart(product.id, 1);
      setFeedback(message);
    } catch (error) {
      setFeedback("Error: " + error.message);
    }
    setAdding(false);
    setTimeout(() => setFeedback(""), 2000);
  };

  const renderStarRating = (rating) => {
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 >= 0.5
    const stars = []

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={`full-${i}`} className="star full-star">⭐</span>)
    }
    if (hasHalfStar) {
      stars.push(<span key="half" className="star half-star">⭐</span>)
    }
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0)
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star empty-star">☆</span>)
    }
    return stars
  }

  return (
      <div className="product-card">
        <div className="product-badge">
          <span className="product-category">{product.category}</span>
        </div>

        <div className="product-image">
          <img 
            src={productImageSrc} 
            alt={product.name}
            onError={(e) => {
              e.target.src = "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=300&fit=crop";
            }}
          />
          <div className="product-actions">
            <button className="action-button wishlist-button" title="Add to Wishlist">❤️</button>
            <button className="action-button view-button" title="Quick View">👁️</button>
          </div>
        </div>

        <div className="product-info">
          <h3 className="product-name">{product.name}</h3>

          <div className="product-rating">
            {renderStarRating(product.description)}
            <span className="rating-number">{product.description}</span>
          </div>

          <div className="product-price-row">
            <span className="product-price">Rs. {product.price.toFixed(2)}</span>
            {!product.inStock && <span className="out-of-stock">Out of Stock</span>}
          </div>

          <button
              className="add-to-cart-button"
              disabled={!product.inStock || adding}
              onClick={handleAddToCart}
          >
            {adding ? "Adding..." : product.inStock ? "Add to Cart" : "Out of Stock"}
          </button>

          {feedback && <div className="cart-feedback">{feedback}</div>}
        </div>
      </div>
  )
}

export default ProductCard
