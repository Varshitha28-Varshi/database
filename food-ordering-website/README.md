# FoodHub - Food Ordering Website

A responsive food ordering website built with HTML, CSS, and Bootstrap.

## Features

- **Login Page**: Phone number authentication with animated logo
- **Menu Page**: Browse food items by category (Pizza, Burgers, Pasta, Desserts, Drinks)
- **Shopping Cart**: Add items, adjust quantities, view total
- **Checkout**: Enter delivery details, select payment method
- **Order Confirmation**: Success notification with order ID
- **Fully Responsive**: Works on mobile, tablet, and desktop devices (100% width)

## Pages

1. **index.html** - Login page with phone number input
2. **menu.html** - Menu page with food items and cart
3. **checkout.html** - Checkout page with order summary and payment

## Technologies Used

- HTML5
- CSS3
- Bootstrap 5.3.0
- JavaScript (Vanilla)

## How to Use

1. Open `index.html` in your web browser
2. Enter a 10-digit phone number (e.g., 1234567890)
3. Click "Login" to access the menu
4. Browse food items and add them to your cart
5. Click on "Cart" to view your items
6. Click "Proceed to Checkout"
7. Fill in delivery details and select payment method
8. Click "Place Order" to complete your order
9. You'll receive a confirmation with order ID and notification message

## File Structure

```
food-ordering-website/
├── index.html          # Login page
├── menu.html           # Menu page
├── checkout.html       # Checkout page
├── css/
│   └── style.css       # All styles
├── js/
│   ├── login.js        # Login functionality
│   ├── menu.js         # Menu and cart functionality
│   └── checkout.js     # Checkout functionality
└── README.md           # This file
```

## Features Breakdown

### Login Page
- Animated logo with bounce effect
- Phone number validation (10 digits)
- Gradient background
- Responsive design

### Menu Page
- Category filtering (All, Pizza, Burgers, Pasta, Desserts, Drinks)
- Add to cart functionality
- Cart modal with quantity adjustment
- Responsive grid layout
- Sticky navigation bar

### Checkout Page
- Order summary display
- Delivery form with validation
- Payment method selection (COD, Card, Online)
- Price breakdown (Subtotal, Delivery Fee, Tax)
- Success modal with order confirmation
- Notification simulation

## Responsive Design

The website is fully responsive and works on:
- Mobile devices (320px and up)
- Tablets (768px and up)
- Laptops (1024px and up)
- Desktop (1200px and up)

All elements maintain 100% width and adapt to different screen sizes.

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Notes

- Data is stored in localStorage (no backend required)
- Phone number format: 10 digits without country code
- Notifications are simulated (console log)
- In production, integrate with real payment gateway and SMS service
