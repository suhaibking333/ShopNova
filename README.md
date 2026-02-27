# ShopNova

**ShopNova**, a fully responsive front-end e-commerce web application that I built to practice and improve my skills in HTML, CSS, and JavaScript.

The goal of this project was to create a clean, modern online shopping experience with real-world features like cart management, filtering, checkout validation, and order confirmation — all without using any frameworks.

---

## 🚀 Project Overview

ShopNova is a multi-page shopping website that includes:

* 🏠 Home page with product listing
* 🔍 Search, category filtering & sorting
* ❤️ Wishlist functionality
* 🛒 Shopping cart system
* 🎟 Promo code support
* 💳 Checkout page with validation
* ✅ Order confirmation page

This project focuses on UI/UX design, DOM manipulation, local storage handling, and dynamic rendering using JavaScript.

---

## 📂 Project Structure

```
ShopNova/
│
├── index.html        # Home page (Products Listing)
├── cart.html         # Shopping cart page
├── checkout.html     # Checkout page
│
├── css/
│   └── style.css     # Main stylesheet
│
├── js/
│   ├── products.js   # Product data
│   └── cart.js       # Cart logic & storage handling
```

---

## 🏠 Home Page Features

* Hero section with call-to-action buttons
* Product grid layout
* Category filter chips
* Search functionality (debounced)
* Sorting options:

  * Price (Low → High)
  * Price (High → Low)
  * Rating
  * Name (A–Z)
* Wishlist (stored in localStorage)
* Add to Cart with animation feedback
* Dynamic cart badge update

---

## 🛒 Cart Page Features

* Displays all added products
* Increase / decrease quantity
* Remove individual items
* Clear entire cart
* Empty cart state UI
* Order summary calculation:

  * Subtotal
  * Shipping (Free over ₹4,200)
  * Tax (8%)
  * Promo discount
* Promo codes supported:

  * `SAVE10`
  * `NOVA20`
  * `FIRST15`

---

## 💳 Checkout Page Features

* Multi-step layout:

  1. Shipping Information
  2. Shipping Method
  3. Payment Method
* Shipping options:

  * Standard (Free)
  * Express
  * Overnight
* Payment options:

  * Credit/Debit Card
  * PayPal
  * Apple Pay / Google Pay
* Card formatting (auto spacing)
* Form validation with error messages
* Simulated order processing animation
* Order confirmation screen with generated order number
* Print receipt option

---

## 🧠 Concepts I Practiced

* DOM Manipulation
* Event Handling
* Form Validation
* Dynamic Rendering
* Array Filtering & Sorting
* localStorage Usage
* State Management (Cart & Wishlist)
* UI Feedback Animations
* Conditional Rendering
* Responsive Layout Design

---

## 💡 How It Works

* Products are stored in `products.js`.
* Cart state is managed in `cart.js`.
* Cart data persists using `localStorage`.
* Pages dynamically render UI based on cart state.
* Checkout simulates payment and clears cart after success.

---

## 🎯 What I Learned

While building ShopNova, I improved my understanding of:

* Structuring larger frontend projects
* Separating logic and UI
* Writing reusable functions
* Managing application state without frameworks
* Creating real-world e-commerce flows

This project helped me think more like a product developer instead of just writing static pages.

---

## 🔮 Future Improvements

* Backend integration (Node.js / Firebase)
* User authentication system
* Real payment gateway integration
* Order history page
* Admin product dashboard
* API-based product loading
* Dark mode support

---

## 🛠️ Tech Stack

* HTML5
* CSS3
* Vanilla JavaScript
* LocalStorage API
