
import { Component } from 'react';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      cartItems: [],
      isCartOpen: false,
    };
  }

  showsignin = () => {
    document.getElementById("popup").style.display = "block";
    document.getElementById("signin").style.display = "block";
    document.getElementById("signup").style.display = "none";
    document.getElementById("popupheader").innerHTML = "Login";
    ["username", "password"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = "";
    });
  }

  showsignup = () => {
    document.getElementById("popup").style.display = "block";
    document.getElementById("signin").style.display = "none";
    document.getElementById("signup").style.display = "block";
    document.getElementById("popupheader").innerHTML = "Create new Account";
    ["fullname", "email", "role", "signuppassword", "confirmpassword"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = "";
    });
  }

  closeSignin = (event) => {
    if (event.target.id === "popup") {
      document.getElementById("popup").style.display = "none";
    }
  }

  userRegistration = () => {
    alert("User Registration Successfull");
  }

  handleAddToCart = (itemName) => {
    this.setState(prevState => ({
      cartItems: [...prevState.cartItems, itemName],
    }));
    alert(`"${itemName}" added to cart!`);
  }

  goToCart = () => {
    this.setState({ isCartOpen: true });
  }

  closeCart = () => {
    this.setState({ isCartOpen: false });
  }

  render() {
    return (
      <>
        <div id="Container">
          <div id="popup" onClick={this.closeSignin}>
            <div id="popupwindow">
              <div id="popupheader">LOGIN</div>
              <div id="signin">
                <label className='usernamelabel'>User Name*</label>
                <input type='text' id='username' />
                <label className='passwordLabel'>Password*</label>
                <input type='password' id='password' />
                <div className='forgotPassword'>
                  Forgot <label>Password?</label>
                </div>
                <button className='signinButton'>Sign In</button>
                <div className='div1' id='responseDiv'></div>
                <div className='div2'>
                  Don't have an account? <label onClick={this.showsignup}>SIGN UP NOW</label>
                </div>
              </div>

              <div id='signup' style={{ display: 'none' }}>
                <label>Full Name*</label>
                <input type='text' id='fullname' />
                <label>Email*</label>
                <input type='text' id='email' />
                <label>Select Role*</label>
                <select id='role'>
                  <option value=''>Select Role</option>
                  <option value='1'>Admin</option>
                  <option value='2'>customer</option>
                  <option value='3'>seller</option>
                </select>
                <label>Password*</label>
                <input type='password' id='signuppassword' />
                <label>Confirm Password*</label>
                <input type='password' id='confirmpassword' />
                <button onClick={this.userRegistration}>Register</button>
                <div>Already have an account? <span onClick={this.showsignin}>SIGN IN</span></div>
              </div>
            </div>
          </div>

          <div id="header">
            <div className="logo">
              <img src="Cart.jpg" alt="Not Found" className="logo-img" />
              <div className="logotxt">Grabbers</div>
              <div className="logotxt2">Grab the</div>
              <div className="logotxt3">Grocery</div>
            </div>

            <div className="boxes">
              <input type="text" placeholder="🔍 Search items" className="search" />
              <select className="category">
                <option>Sort By Category</option>
                <option>Fruits</option>
                <option>Vegetables</option>
                <option>Beverages</option>
                <option>By Prices</option>
                <option>By Rating</option>
              </select>
              <div className="signin" onClick={this.showsignin}>Sign In</div>
              <div className="signup" onClick={this.showsignup}>Sign Up</div>
              <div className="cart" onClick={this.goToCart}>Cart 🛒 <span className="cart-count">{this.state.cartItems.length}</span></div>
            </div>
          </div>

          <div id="content">
            <div className='specialoffer'>Special Offers:</div>
            <div className="marquee-container">
              <div className="marquee-content">
                <img src="1.jpg" alt="Not Found" />
                <img src="2.jpg" alt="Not Found" />
                <img src="3.jpg" alt="Not Found" />
                <img src="4.jpg" alt="Not Found" />
              </div>
            </div>

            <div className='vegetables'>Vegetables:</div>
            <div className='vegetable-product'>
              {/* Vegetable Cards */}
              <div className="product-card">
                <img src="6.jpg" alt="Carrot" className="carrot" />
                <p className="name">Carrot</p>
                <p className="carrot-price">Price: ₹90.00 <span className="discount">-5% (₹85.50)</span></p>
                <button className="add-to-cart" onClick={() => this.handleAddToCart('Carrot')}>Add to Cart</button>
              </div>
              <div className="product-card1">
                <img src="7.jpg" alt="Tomato" className="tomato" />
                <p className="name1">Tomato</p>
                <p className="tomato-price">Price: ₹45.00 <span className="discount1">-15% (₹38.25)</span></p>
                <button className="add-to-cart1" onClick={() => this.handleAddToCart('Tomato')}>Add to Cart</button>
              </div>
              <div className="product-card2">
                <img src="8.jpg" alt="Onion" className="onion" />
                <p className="name2">Onion</p>
                <p className="onion-price">Price: ₹60.00 <span className="discount2">-15% (₹51.96)</span></p>
                <button className="add-to-cart2" onClick={() => this.handleAddToCart('Onion')}>Add to Cart</button>
              </div>
              <div className="product-card3">
                <img src="14.jpg" alt="Potato" className="potato" />
                <p className="name3">Potato</p>
                <p className="potato-price">Price: ₹40.00 <span className="discount3">-10% (₹36.89)</span></p>
                <button className="add-to-cart3" onClick={() => this.handleAddToCart('Potato')}>Add to Cart</button>
              </div>
            </div>

            <div className='fruits'>Fruits:</div>
            <div className="fruit-product">
              <div className='card1'>
                <img src="9.jpg" alt="Banana" className="banana" />
                <p className="fname">Banana</p>
                <p className="banana-price">Price: ₹40.00 <span className="discount4">-5% (₹38.00)</span></p>
                <button className="add-to-cart4" onClick={() => this.handleAddToCart('Banana')}>Add to Cart</button>
              </div>
              <div className='card2'>
                <img src="10.jpg" alt="Apple" className="apple" />
                <p className="fname1">Apple</p>
                <p className="apple-price">Price: ₹90.00 <span className="discount5">-10% (₹81.00)</span></p>
                <button className="add-to-cart5" onClick={() => this.handleAddToCart('Apple')}>Add to Cart</button>
              </div>
              <div className='card3'>
                <img src="13.jpg" alt="Orange" className="orange" />
                <p className="fname2">Orange</p>
                <p className="orange-price">Price: ₹60.00 <span className="discount6">-5% (₹57.00)</span></p>
                <button className="add-to-cart6" onClick={() => this.handleAddToCart('Orange')}>Add to Cart</button>
              </div>
              <div className='card4'>
                <img src="12.jpg" alt="Watermelon" className="watermelon" />
                <p className="fname3">Watermelon</p>
                <p className="watermelon-price">Price: ₹80.00 <span className="discount7">-10% (₹72.00)</span></p>
                <button className="add-to-cart7" onClick={() => this.handleAddToCart('Watermelon')}>Add to Cart</button>
              </div>
            </div>

            <div className='bevarges'>Beverages:</div>
            <div className='bevarges-product'>
              <div className='card5'>
                <img src="powder.jpg" alt="Tea & Coffee" className="powder" />
                <p className="fname4">Tea & Coffee</p>
                <p className="powder-price">Price: ₹180.00 <span className="discount8">-8% (₹165.60)</span></p>
                <button className="add-to-cart8" onClick={() => this.handleAddToCart('Tea & Coffee')}>Add to Cart</button>
              </div>
              <div className='card6'>
                <img src="juice.jpg" alt="Juices" className="juice" />
                <p className="fname5">Juices</p>
                <p className="juice-price">Price: ₹80.00 <span className="discount9">-10% (₹72.60)</span></p>
                <button className="add-to-cart9" onClick={() => this.handleAddToCart('Juices')}>Add to Cart</button>
              </div>
              <div className='card7'>
                <img src="milkshake.jpg" alt="Milk Shake" className="milkshake" />
                <p className="fname6">Milk Shake</p>
                <p className="milkshake-price">Price: ₹50.00 <span className="discount10">-5% (₹47.50)</span></p>
                <button className="add-to-cart10" onClick={() => this.handleAddToCart('Milk Shake')}>Add to Cart</button>
              </div>
              <div className='card8'>
                <img src='Icecream.jpg' alt='Ice Cream' className="icecream" />
                <p className="fname7">Ice Cream</p>
                <p className="icecream-price">Price: ₹150.00 <span className="discount11">-10% (₹135.00)</span></p>
                <button className="add-to-cart11" onClick={() => this.handleAddToCart('Ice Cream')}>Add to Cart</button>
              </div>
            </div>
          </div>

          {this.state.isCartOpen && (
            <div className="cart-overlay">
              <div className="cart-modal">
                <div className="cart-header">
                  <h2>Your Cart</h2>
                  <button onClick={this.closeCart} className="close-button">X</button>
                </div>
                {this.state.cartItems.length > 0 ? (
                  <ul className="cart-items">
                    {this.state.cartItems.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="empty-cart">Your cart is empty.</p>
                )}
                <div className="cart-footer">
                  {this.state.cartItems.length > 0 && (
                    <button className="checkout-button">Checkout</button>
                  )}
                </div>
              </div>
            </div>
          )}

          <div id="footer">
            <p>&copy; 2025 All rights reserved for Grocery Store</p>
            <p>Gracy the Grocery</p>
            <div className="footer-links">
              <span>Privacy Policy</span>
              <span>About Us</span>
              <span>Contact Us</span>
              <span>Help</span>
              <span>FAQ</span>
              <span>Shipping Policy</span>
              <span>Return Policy</span>
              <span>Terms & Conditions</span>
            </div>
            <div className="social-media">
              <img src="facebook.jpg" alt="Facebook" className="social-icon" />
              <img src="instagram.jpg" alt="Instagram" className="social-icon" />
              <img src="twitter.jpg" alt="Twitter" className="social-icon" />
              <img src="linkedin.jpg" alt="LinkedIn" className="social-icon" />
            </div>
            <div className="contact-info">
              <p>Contact: +91 8639291233</p>
              <p>Email:kesamsettysailokesh@gmail.com</p>
              <p>Address: 123 Main Street, City, State, Zip</p>
            </div>
          </div>
        </div>
      </>
    );
  }
}

export default App;