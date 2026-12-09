import { useState } from "react";
import "./App.css";

// LOGIN COMPONENT
function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(event) {
    event.preventDefault();
    onLogin();
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">🛍️</div>

        <h1>Campus<span>Cart.</span></h1>
        <p className="login-subtitle">Your Campus Marketplace</p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            minLength="4"
            required
          />

          <button type="submit" className="login-button">
            Login to CampusCart →
          </button>
        </form>

        <p className="login-note">
          Discover great deals within your campus!
        </p>
      </div>
    </div>
  );
}

// NAVBAR COMPONENT
function Navbar({ onLogout }) {
  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        🛍️ Campus<span>Cart.</span>
      </a>

      <div className="nav-links">
        <a href="#home">⌂ Home</a>
        <a href="#marketplace">▦ Browse Items</a>
        <a href="#sell" onClick={(event) => event.preventDefault()}>
          + Sell an Item
        </a>
        <a href="#contact">✉ Contact</a>
      </div>

      <button className="logout-button" onClick={onLogout}>
        ↪ Logout
      </button>
    </nav>
  );
}

// PRODUCT CARD COMPONENT
function ProductCard(props) {
  return (
    <div className="product-card">
      <div className="product-image-container">
        <img
          src={props.image}
          alt={props.name}
          className="product-image"
        />
        <span className="product-tag">{props.category}</span>
      </div>

      <div className="product-info">
        <h3>{props.name}</h3>

        <h2 className="price">₹{props.price}</h2>

        <div className="product-bottom">
          <p>Seller: <strong>{props.seller}</strong></p>

          <button
            className="buy-button"
            onClick={() =>
              alert("You can contact " + props.seller + " to buy this item!")
            }
          >
            Contact Seller
          </button>
        </div>
      </div>
    </div>
  );
}

// MAIN APP COMPONENT
function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  // PRODUCT DATA
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Java Programming Book",
      category: "Books",
      price: 250,
      seller: "Rahul",
      image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600"
    },
    {
      id: 2,
      name: "Scientific Calculator",
      category: "Electronics",
      price: 450,
      seller: "Priya",
      image: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=600"
    },
    {
      id: 3,
      name: "Engineering Notes",
      category: "Notes",
      price: 100,
      seller: "Aman",
      image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600"
    },
    {
      id: 4,
      name: "Stationery Set",
      category: "Stationery",
      price: 180,
      seller: "Neha",
      image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600"
    },
    {
      id: 5,
      name: "Data Structures Book",
      category: "Books",
      price: 300,
      seller: "Karan",
      image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600"
    },
    {
      id: 6,
      name: "Wireless Headphones",
      category: "Electronics",
      price: 750,
      seller: "Riya",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
    },
    {
      id: 7,
      name: "Laptop Backpack",
      category: "Accessories",
      price: 550,
      seller: "Ankit",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
    },
    {
      id: 8,
      name: "Smart Watch",
      category: "Electronics",
      price: 900,
      seller: "Meera",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    },
    {
      id: 9,
      name: "College Notebook",
      category: "Stationery",
      price: 80,
      seller: "Arjun",
      image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=600"
    },
    {
      id: 10,
      name: "Digital Camera",
      category: "Electronics",
      price: 2500,
      seller: "Isha",
      image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600"
    },
    {
      id: 11,
      name: "Physics Textbook",
      category: "Books",
      price: 220,
      seller: "Dev",
      image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600"
    },
    {
      id: 12,
      name: "Desk Lamp",
      category: "Accessories",
      price: 350,
      seller: "Simran",
      image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600"
    }
  ]);

  // SEARCH AND FILTER STATES
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  // SELL FORM STATES
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [seller, setSeller] = useState("");
  const [newCategory, setNewCategory] = useState("Books");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  // ADD NEW PRODUCT
  function addProduct(event) {
    event.preventDefault();

    const newProduct = {
      id: Date.now(),
      name: name,
      category: newCategory,
      price: Number(price),
      seller: seller,
      description: description,
      image: image
    };

    setProducts([...products, newProduct]);

    setName("");
    setPrice("");
    setSeller("");
    setNewCategory("Books");
    setDescription("");
    setImage("");

    setShowForm(false);

    alert("Your product has been added successfully!");
  }

  // SEARCH AND CATEGORY FILTER
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  // OPEN SELL FORM
  function openSellForm() {
    setShowForm(true);

    setTimeout(() => {
      document.getElementById("sell")?.scrollIntoView({
        behavior: "smooth"
      });
    }, 100);
  }

  // LOGIN PAGE
  if (!loggedIn) {
    return <Login onLogin={() => setLoggedIn(true)} />;
  }

  return (
    <div className="app">

      <Navbar onLogout={() => setLoggedIn(false)} />

      {/* HERO SECTION */}
      <section className="hero" id="home">

        <div className="hero-content">
          <span className="hero-label">
            ✨ WELCOME TO CAMPUSCART
          </span>

          <h1>
            Buy Smart.
            <br />
            <span>Sell Easy.</span>
          </h1>

          <p>
            Discover amazing deals on books, gadgets, stationery
            and everyday college essentials. Buy and sell within
            your campus community!
          </p>

          <div className="hero-buttons">
            <a href="#marketplace" className="explore-button">
              🔍 Explore Products
            </a>

            <button className="sell-button" onClick={openSellForm}>
              + Sell an Item
            </button>
          </div>

          <div className="hero-stats">
            <div>
              <h3>12+</h3>
              <p>Products</p>
            </div>

            <div>
              <h3>100%</h3>
              <p>Student Focused</p>
            </div>

            <div>
              <h3>Easy</h3>
              <p>Buying & Selling</p>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-circle">
            <div className="hero-shopping">🛍️</div>
            <div className="floating-item item-one">📚</div>
            <div className="floating-item item-two">🎧</div>
            <div className="floating-item item-three">💻</div>
            <div className="floating-item item-four">✏️</div>
          </div>

          <div className="hero-message">
            Your Campus<br />Marketplace!
          </div>
        </div>

      </section>

      {/* BENEFITS SECTION */}
      <section className="benefits">
        <div className="benefit">
          <span>📚</span>
          <div>
            <h3>Student Essentials</h3>
            <p>Everything you need in one place</p>
          </div>
        </div>

        <div className="benefit">
          <span>💰</span>
          <div>
            <h3>Affordable Deals</h3>
            <p>Buy more while spending less</p>
          </div>
        </div>

        <div className="benefit">
          <span>🤝</span>
          <div>
            <h3>Campus Community</h3>
            <p>Connect with fellow students</p>
          </div>
        </div>
      </section>

      {/* SELL FORM */}
      {showForm && (
        <section className="sell-section" id="sell">

          <div className="form-heading">
            <span>📦 LIST YOUR PRODUCT</span>
            <h2>Sell Your Item</h2>
            <p>Give your unused items a new home!</p>
          </div>

          <form onSubmit={addProduct} className="sell-form">

            <label>Product Name</label>
            <input
              type="text"
              placeholder="Enter product name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />

            <label>Category</label>
            <select
              value={newCategory}
              onChange={(event) => setNewCategory(event.target.value)}
            >
              <option>Books</option>
              <option>Electronics</option>
              <option>Notes</option>
              <option>Stationery</option>
              <option>Accessories</option>
            </select>

            <label>Price (₹)</label>
            <input
              type="number"
              placeholder="Enter price"
              min="1"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
              required
            />

            <label>Seller Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={seller}
              onChange={(event) => setSeller(event.target.value)}
              required
            />

            <label>Product Image URL</label>
            <input
              type="url"
              placeholder="Paste your product image URL"
              value={image}
              onChange={(event) => setImage(event.target.value)}
              required
            />

            <label>Product Description</label>
            <textarea
              placeholder="Describe your product..."
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              required
            />

            <div className="form-buttons">
              <button type="submit" className="add-button">
                + Add Product
              </button>

              <button
                type="button"
                className="cancel-button"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>

          </form>
        </section>
      )}

      {/* MARKETPLACE */}
      <section className="marketplace" id="marketplace">

        <div className="marketplace-heading">
          <div>
            <span className="section-label">
              ✨ EXPLORE THE MARKETPLACE
            </span>

            <h2>Find What You Need</h2>

            <p>Great products. Great prices. All within your campus.</p>
          </div>

          <button className="heading-sell-button" onClick={openSellForm}>
            + Sell an Item
          </button>
        </div>

        {/* SEARCH AND FILTER */}
        <div className="filters">

          <div className="search-box">
            <span>🔍</span>

            <input
              type="text"
              placeholder="Search books, gadgets, stationery..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Books">Books</option>
            <option value="Electronics">Electronics</option>
            <option value="Notes">Notes</option>
            <option value="Stationery">Stationery</option>
            <option value="Accessories">Accessories</option>
          </select>

        </div>

        <p className="results-count">
          Showing {filteredProducts.length} products
        </p>

        {/* PRODUCT CARDS */}
        <div className="product-grid">

          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                name={product.name}
                category={product.category}
                price={product.price}
                seller={product.seller}
                image={product.image}
              />
            ))
          ) : (
            <div className="no-products">
              <span>🔍</span>
              <h3>No products found</h3>
              <p>Try searching for something else.</p>
            </div>
          )}

        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer" id="contact">

        <div className="footer-content">

          <div className="footer-about">
            <h2>🛍️ Campus<span>Cart.</span></h2>

            <p>
              Making campus life easier by connecting students
              through a simple and convenient buying and selling
              platform.
            </p>

            <div className="social-icons">
              <span>◎</span>
              <span>◉</span>
              <span>▶</span>
              <span>➤</span>
            </div>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <a href="#home">⌂ Home</a>
            <a href="#marketplace">▦ Browse Items</a>
            <a href="#sell" onClick={openSellForm}>+ Sell an Item</a>
            <a href="#contact">✉ Contact</a>
          </div>

          <div className="footer-contact">
            <h3>Contact Us</h3>
            <p>✉ campuscart@example.com</p>
            <p>📍 College Campus</p>
            <p>◷ Mon - Sat, 9 AM - 6 PM</p>
          </div>

          <div className="footer-updates">
            <h3>Stay Updated</h3>
            <p>Get the latest deals and updates!</p>

            <form onSubmit={(event) => {
              event.preventDefault();
              alert("Thank you for subscribing!");
            }}>
              <input
                type="email"
                placeholder="Enter your email"
                required
              />

              <button type="submit">Subscribe</button>
            </form>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© 2026 CampusCart. All Rights Reserved.</p>
          <p>Built for Students ❤️</p>
        </div>

      </footer>

    </div>
  );
}

export default App;