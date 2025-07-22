import "../styles/HomePage.css"
import Navbar from "../components/Navbar.js"
import {useEffect, useState} from "react";
import {addToCart} from "../utils/CartUtils.js";
import {loadCategories} from "../utils/categoryUtils";
import Footer from "../components/Footer.js";

function HomePage() {
  // Featured products data
  const [adding, setAdding] = useState(false)
  const [setFeedback] = useState("");
  const featuredProducts = [
    {
      id: 1,
      name: "Fresh Organic Vegetables",
      price: "Rs. 800",
      image: "./veges.jpg",
    },
    { id: 2, name: "Premium Dairy Products", price: "Rs. 800", image: "./egg.jpg" },
    {
      id: 3,
      name: "Artisan Bakery Selection",
      price: "Rs. 800",
      image: "./bakery.jpg",
    },
    { id: 4, name: "Gourmet Meat Cuts", price: "Rs. 800", image: "./meat.jpg" },
  ]

  const [categories, setCategories] = useState([]);

  useEffect(() => {
    loadCategories().then(setCategories);
  }, []);

  const handleAddToCart = async () => {
    setAdding(true);
    try {
      const message = await addToCart(featuredProducts.id, 1);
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
              {categories.map((category, index) => (
                <a href={`/ProductPage`} className="category-card" key={index}>
                  <div className="category-icon">
                    <img src={category.image} alt={category.name} />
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
              {featuredProducts.map((product) => (
                <div className="product-card" key={product.id}>
                  <div className="product-image">
                    <img src={product.image || "/placeholder.svg"} alt={product.name} />
                  </div>
                  <div className="product-info">
                    <h3 className="product-name">{product.name}</h3>
                    <p className="product-price">{product.price}</p>
                    <button className="btn btn-add-cart"
                            disabled={!product.inStock || adding}
                            onClick={handleAddToCart}
                    >
                        {adding ? "Adding..." : product.inStock ? "Add to Cart" : "Out of Stock"}
                        </button>
                  </div>
                </div>
              ))}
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
                  <p className="offer-description">Exclusive offer for FLI SUPER members on selected items!</p>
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
          {/* <div className="become-a-seller-banner">
            <img src="./become-a-seller.jpg" alt="Become a seller Banner" className="banner-image" />
          </div> */}
          <div className="become-seller-content">
            <h2>Become a seller on freshRoots</h2>
            <p>Join hundreds of small businesses and start selling your organic, homemade, or fresh products online.</p>
            <a href="/apply-seller" className="apply-btn">Apply to Become a Seller</a>
          </div>
        </section>

        {/* Newsletter */}
        <section className="newsletter-section">
          <div className="container">
            <div className="newsletter-content">
              <h2>Join Our Newsletter</h2>
              <p>Subscribe to receive updates on new products, special offers, and exclusive discounts.</p>
              <form className="newsletter-form">
                <input type="email" placeholder="Enter your email address" required />
                <button type="submit" className="btn btn-primary">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default HomePage

