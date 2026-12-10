# paradise-nursery

Paradise Nursery is an online houseplant shop built with React and Redux Toolkit.
Visitors can browse plants by category, add them to a shopping cart, and manage
the cart with live quantity and total updates.

## Features

- Landing page with the company name, a short "About Us" section and a **Get Started** button
- Product listing with 18 houseplants in 3 categories (Air Purifying, Aromatic, Low Maintenance)
- **Add to Cart** buttons that disable once a plant is in the cart
- Navbar on every page with links to Home, Plants and Cart
- Cart icon that shows the total number of items
- Shopping cart page with thumbnails, unit prices, per-plant totals and a grand total
- Increase / decrease quantity buttons and a delete button for each item
- Checkout button (shows "Coming Soon") and a Continue Shopping button

## Tech stack

React 18, Redux Toolkit, React-Redux, Vite

## Getting started

```bash
npm install
npm run dev
```

Then open the local address shown in the terminal.

## Project structure

```
src/
  main.jsx        App entry point with the Redux Provider
  store.js        Redux store
  CartSlice.jsx   Cart slice (addItem, removeItem, updateQuantity)
  App.jsx         Landing page
  App.css         Landing page and global styles
  AboutUs.jsx     Company details
  ProductList.jsx Navbar and plant listing
  ProductList.css
  CartItem.jsx    Shopping cart page
  CartItem.css
```
