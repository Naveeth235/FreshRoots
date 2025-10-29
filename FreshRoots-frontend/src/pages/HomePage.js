import "../styles/HomePage.css"
import Navbar from "../components/Navbar.js"
import {useEffect, useState} from "react";
import {addToCart} from "../utils/CartUtils.js";
import {loadCategories} from "../utils/categoryUtils";
import Footer from "../components/Footer.js";

function HomePage() {
  const [adding, setAdding] = useState(false)
  const [setFeedback] = useState("");
  const [categories, setCategories] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);

  useEffect(() => {
    loadCategories().then(setCategories);
  }, []);

  // Fetch featured products from backend
  useEffect(() => {
    fetch("http://localhost:8080/products")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch products")
        }
        return res.json()
      })
      .then((data) => {
        // Take first 4 products as featured products
        setFeaturedProducts(data.slice(0, 4))
        setProductsLoading(false)
      })
      .catch((err) => {
        console.error("Failed to load products", err)
        setProductsLoading(false)
      })
  }, []);

  const handleAddToCart = async (productId) => {
    setAdding(true);
    try {
      const message = await addToCart(productId, 1);
      setFeedback(message);
    } catch (error) {
      setFeedback("Error: " + error.message);
    }
    setAdding(false);
    setTimeout(() => setFeedback(""), 2000);
  };

  return (
    <div className="home-page">
      <Navbar />

      <div className="homepage-banner">
        <img src="./main-image.jpg" alt="Homepage Banner" className="banner-image" />
      </div>

      <main>
        <section className="hero-section">
          <div className="container">
            <div className="hero-content">
              <div className="hero-text">
                <h1>Fresh Food, Delivered to Your Doorstep</h1>
                <p>Shop quality organic & homemade products at affordable prices with convenience.</p>
                <div className="hero-buttons">
                  <a href="/productpage" className="btn btn-primary">
                    Shop Now
                  </a>
                  <a href="/promotions" className="btn btn-outline">
                    View Offers
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="categories-section">
          <div className="container">
            <div className="section-header">
              <h2>Shop by Category</h2>
              <p>Browse our wide selection of products by category</p>
            </div>
            <div className="categories-grid">
              {categories.slice(0, 8).map((category, index) => (
                <a href={`/ProductPage`} className="category-card" key={category.id || index}>
                  <div className="category-icon">
                    <img 
                      src={category.image} 
                      alt={category.name}
                      onError={(e) => {
                        e.target.src = "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=300&fit=crop";
                      }}
                    />
                  </div>
                  <span className="category-name">{category.name}</span>
                </a>
              ))}
            </div>

          </div>
        </section>

        {/* Featured Products */}
        <section className="products-section">
          <div className="container">
            <div className="section-header">
              <h2>Featured Products</h2>
              <p>Check out our most popular items this week</p>
            </div>
            <div className="products-grid">
              {productsLoading ? (
                <div className="loading-message">Loading products...</div>
              ) : featuredProducts.length > 0 ? (
                featuredProducts.map((product) => {
                  // Function to get product image based on category
                  const getProductImageByCategory = () => {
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
                    return categoryImages[product.category] || "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=300&fit=crop";
                  };

                  return (
                  <div className="product-card" key={product.id}>
                    <div className="product-image">
                      <img 
                        src={getProductImageByCategory()} 
                        alt={product.name}
                        onError={(e) => {
                          e.target.src = "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=300&fit=crop";
                        }}
                      />
                    </div>
                    <div className="product-info">
                      <h3 className="product-name">{product.name}</h3>
                      <p className="product-price">Rs. {product.price}</p>
                      <p className="product-category">{product.category}</p>
                      <button className="btn btn-add-cart"
                              disabled={product.stock_quantity === 0 || adding}
                              onClick={() => handleAddToCart(product.id)}
                      >
                          {adding ? "Adding..." : product.stock_quantity > 0 ? "Add to Cart" : "Out of Stock"}
                      </button>
                    </div>
                  </div>
                  );
                })
              ) : (
                <div className="no-products-message">No products available</div>
              )}
            </div>
            <div className="view-all">
              <a href="/productPage" className="btn btn-primary">
                View All Products
              </a>
            </div>
          </div>
        </section>

        {/* Special Offers */}
        <section className="offers-section">
          <div className="container">
            <div className="section-header">
              <h2>Special Offers</h2>
              <p>Limited time deals you don't want to miss</p>
            </div>
            <div className="offers-grid">
              <div className="offer-card offer-weekend">
                <div className="offer-content">
                  <span className="offer-badge">WEEKEND SPECIAL</span>
                  <h3 className="offer-title">20% OFF Fresh Fruits</h3>
                  <p className="offer-description">Get a discount on all fresh fruits this weekend only!</p>
                  <a href="/promotions" className="btn btn-light">
                    View Offers
                  </a>
                </div>
                <div className="offer-image">
                  <img src="./veges.jpg" alt="Weekend special offer" />
                </div>
              </div>

              <div className="offer-card offer-members">
                <div className="offer-content">
                  <span className="offer-badge">MEMBERS ONLY</span>
                  <h3 className="offer-title">Buy 2 Get 1 Free</h3>
                  <p className="offer-description">Exclusive offer for FreshRoots members on selected items!</p>
                  <a href="/promotions" className="btn btn-light">
                    View Offers
                  </a>
                </div>
                <div className="offer-image">
                  <img src="./Offer-main.jpg" alt="Membership offer" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="become-seller">
          <div className="container">
          <div className="become-seller-content">
            <h2>Become a seller on FreshRoots</h2>
            <p>Join hundreds of small businesses and start selling your organic, homemade, or fresh products online.</p>
            <a href="/apply-seller" className="apply-btn">Apply to Become a Seller</a>
          </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default HomePage

