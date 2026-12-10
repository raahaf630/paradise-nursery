import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice.jsx';
import CartItem from './CartItem.jsx';
import './ProductList.css';

// Builds a small leafy thumbnail so every plant has an image.
// Replace the returned value with a real photo URL if you prefer.
const thumb = (emoji, color) =>
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">` +
      `<rect width="200" height="200" rx="16" fill="${color}"/>` +
      `<text x="100" y="125" font-size="90" text-anchor="middle">${emoji}</text>` +
      `</svg>`
  );

const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      { name: 'Snake Plant', image: thumb('🌿', '#d8f0d2'), description: 'Produces oxygen at night and removes toxins from the air.', cost: 15 },
      { name: 'Spider Plant', image: thumb('🍃', '#e3f4d0'), description: 'Filters formaldehyde and xylene from indoor air.', cost: 12 },
      { name: 'Peace Lily', image: thumb('🌼', '#f1f6dc'), description: 'Removes mold spores and brightens any room with white blooms.', cost: 18 },
      { name: 'Boston Fern', image: thumb('🌱', '#d2ecd9'), description: 'A natural humidifier that also removes air pollutants.', cost: 20 },
      { name: 'Rubber Plant', image: thumb('🪴', '#dcefe2'), description: 'Large glossy leaves that absorb airborne chemicals.', cost: 17 },
      { name: 'Aloe Vera', image: thumb('🌵', '#e8f5d8'), description: 'Purifies the air and its gel soothes minor burns.', cost: 14 },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    plants: [
      { name: 'Lavender', image: thumb('💜', '#e9e1f5'), description: 'Calming scent that helps with relaxation and sleep.', cost: 20 },
      { name: 'Jasmine', image: thumb('🌸', '#fbe9f0'), description: 'Sweet-smelling flowers that perfume the whole room.', cost: 18 },
      { name: 'Rosemary', image: thumb('🌿', '#dff0d9'), description: 'Fragrant herb that is also great for cooking.', cost: 15 },
      { name: 'Mint', image: thumb('🍃', '#d9f2e3'), description: 'Fresh, cooling aroma and easy to grow on a windowsill.', cost: 12 },
      { name: 'Lemon Balm', image: thumb('🍋', '#faf5cf'), description: 'Lemon-scented leaves that calm the mind and repel insects.', cost: 14 },
      { name: 'Gardenia', image: thumb('🌺', '#fdeee6'), description: 'Creamy white flowers with a rich, sweet fragrance.', cost: 22 },
    ],
  },
  {
    category: 'Low Maintenance Plants',
    plants: [
      { name: 'ZZ Plant', image: thumb('🌿', '#d5ecd4'), description: 'Thrives in low light and needs water only occasionally.', cost: 25 },
      { name: 'Pothos', image: thumb('🍀', '#dcf1d6'), description: 'Fast-growing trailing vine that forgives missed waterings.', cost: 10 },
      { name: 'Cast Iron Plant', image: thumb('🌱', '#d3e8d0'), description: 'Nearly indestructible and happy in deep shade.', cost: 19 },
      { name: 'Jade Plant', image: thumb('🪴', '#e1f3da'), description: 'A hardy succulent that stores water in its thick leaves.', cost: 16 },
      { name: 'Cactus', image: thumb('🌵', '#eef6d6'), description: 'Needs very little water and plenty of sunshine.', cost: 9 },
      { name: 'Philodendron', image: thumb('🍃', '#d9efdd'), description: 'Heart-shaped leaves that adapt to almost any home.', cost: 13 },
    ],
  },
];

function ProductList({ onHomeClick }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [showCart, setShowCart] = useState(false);

  // Total number of items in the cart, shown on the cart icon
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // A plant counts as "added" when it is currently in the cart,
  // so removing it from the cart enables its button again.
  const isInCart = (name) => cartItems.some((item) => item.name === name);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const handleHomeClick = (e) => {
    e.preventDefault();
    onHomeClick();
  };

  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  const handleContinueShopping = () => {
    setShowCart(false);
  };

  return (
    <div>
      {/* Navbar: shown on both the product listing and the cart page */}
      <div className="navbar">
        <div className="navbar-brand" onClick={handleHomeClick}>
          <span className="brand-logo" aria-hidden="true">🌿</span>
          <div>
            <h3 className="brand-title">Paradise Nursery</h3>
            <i className="brand-tagline">Where Green Meets Serenity</i>
          </div>
        </div>
        <div className="navbar-links">
          <a href="#home" onClick={handleHomeClick}>Home</a>
          <a href="#plants" onClick={handlePlantsClick}>Plants</a>
          <a href="#cart" onClick={handleCartClick} className="cart-link" aria-label="Cart">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 256 256"
              height="40"
              width="40"
              id="IconChangeColor"
            >
              <rect width="156" height="156" fill="none"></rect>
              <circle cx="80" cy="216" r="12"></circle>
              <circle cx="184" cy="216" r="12"></circle>
              <path
                d="M42.3,72H221.7l-26.4,92.4A15.9,15.9,0,0,1,179.9,176H84.1a15.9,15.9,0,0,1-15.4-11.6L32.5,37.8A8,8,0,0,0,24.8,32H8"
                fill="none"
                stroke="#faf9f9"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="14"
                id="mainIconPathAttribute"
              ></path>
            </svg>
            <span className="cart_quantity_count">{totalQuantity}</span>
          </a>
        </div>
      </div>

      {!showCart ? (
        <div className="product-grid">
          {plantsArray.map((section) => (
            <div key={section.category}>
              <h1 className="plant_heading">
                <div>{section.category}</div>
              </h1>
              <div className="product-list">
                {section.plants.map((plant) => (
                  <div className="product-card" key={plant.name}>
                    <img className="product-image" src={plant.image} alt={plant.name} />
                    <div className="product-title">{plant.name}</div>
                    <div className="product-description">{plant.description}</div>
                    <div className="product-price">${plant.cost}</div>
                    <button
                      className={`product-button ${isInCart(plant.name) ? 'added-to-cart' : ''}`}
                      onClick={() => handleAddToCart(plant)}
                      disabled={isInCart(plant.name)}
                    >
                      {isInCart(plant.name) ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
