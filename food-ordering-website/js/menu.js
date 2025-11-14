// Menu page functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    if (localStorage.getItem('isLoggedIn') !== 'true') {
        window.location.href = 'index.html';
        return;
    }

    // Display user phone number
    const userPhone = localStorage.getItem('userPhone');
    document.getElementById('userPhone').textContent = `+1 ${userPhone}`;

    // Initialize cart
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    updateCartCount();

    // Menu items data
    const menuItems = [
        {
            id: 1,
            name: 'Margherita Pizza',
            category: 'pizza',
            price: 12.99,
            description: 'Classic pizza with tomato sauce, mozzarella, and fresh basil',
            emoji: '🍕'
        },
        {
            id: 2,
            name: 'Pepperoni Pizza',
            category: 'pizza',
            price: 14.99,
            description: 'Loaded with pepperoni and extra cheese',
            emoji: '🍕'
        },
        {
            id: 3,
            name: 'Classic Burger',
            category: 'burger',
            price: 9.99,
            description: 'Juicy beef patty with lettuce, tomato, and special sauce',
            emoji: '🍔'
        },
        {
            id: 4,
            name: 'Cheese Burger',
            category: 'burger',
            price: 10.99,
            description: 'Double cheese with crispy bacon',
            emoji: '🍔'
        },
        {
            id: 5,
            name: 'Chicken Burger',
            category: 'burger',
            price: 11.99,
            description: 'Grilled chicken with avocado and mayo',
            emoji: '🍔'
        },
        {
            id: 6,
            name: 'Spaghetti Carbonara',
            category: 'pasta',
            price: 13.99,
            description: 'Creamy pasta with bacon and parmesan',
            emoji: '🍝'
        },
        {
            id: 7,
            name: 'Penne Arrabiata',
            category: 'pasta',
            price: 12.99,
            description: 'Spicy tomato sauce with garlic and herbs',
            emoji: '🍝'
        },
        {
            id: 8,
            name: 'Chocolate Cake',
            category: 'dessert',
            price: 6.99,
            description: 'Rich chocolate cake with ganache',
            emoji: '🍰'
        },
        {
            id: 9,
            name: 'Ice Cream Sundae',
            category: 'dessert',
            price: 5.99,
            description: 'Vanilla ice cream with toppings',
            emoji: '🍨'
        },
        {
            id: 10,
            name: 'Tiramisu',
            category: 'dessert',
            price: 7.99,
            description: 'Classic Italian dessert with coffee',
            emoji: '🍰'
        },
        {
            id: 11,
            name: 'Fresh Orange Juice',
            category: 'drinks',
            price: 3.99,
            description: 'Freshly squeezed orange juice',
            emoji: '🥤'
        },
        {
            id: 12,
            name: 'Iced Coffee',
            category: 'drinks',
            price: 4.99,
            description: 'Cold brew coffee with ice',
            emoji: '☕'
        }
    ];

    // Display menu items
    function displayMenuItems(items) {
        const menuContainer = document.getElementById('menuItems');
        menuContainer.innerHTML = '';

        items.forEach(item => {
            const col = document.createElement('div');
            col.className = 'col-12 col-sm-6 col-lg-4 col-xl-3';
            
            col.innerHTML = `
                <div class="menu-item-card" data-category="${item.category}">
                    <div class="menu-item-image">
                        ${item.emoji}
                    </div>
                    <div class="menu-item-body">
                        <h5 class="menu-item-title">${item.name}</h5>
                        <p class="menu-item-description">${item.description}</p>
                        <div class="menu-item-price">$${item.price.toFixed(2)}</div>
                        <button class="btn btn-primary btn-add-to-cart" data-id="${item.id}">
                            Add to Cart
                        </button>
                    </div>
                </div>
            `;
            
            menuContainer.appendChild(col);
        });

        // Add event listeners to add-to-cart buttons
        document.querySelectorAll('.btn-add-to-cart').forEach(btn => {
            btn.addEventListener('click', function() {
                const itemId = parseInt(this.getAttribute('data-id'));
                addToCart(itemId);
            });
        });
    }

    // Initial display
    displayMenuItems(menuItems);

    // Category filter
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active state
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const category = this.getAttribute('data-category');
            
            if (category === 'all') {
                displayMenuItems(menuItems);
            } else {
                const filtered = menuItems.filter(item => item.category === category);
                displayMenuItems(filtered);
            }
        });
    });

    // Add to cart function
    function addToCart(itemId) {
        const item = menuItems.find(i => i.id === itemId);
        const existingItem = cart.find(i => i.id === itemId);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...item, quantity: 1 });
        }

        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        
        // Show feedback
        showNotification('Item added to cart!');
    }

    // Update cart count
    function updateCartCount() {
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);
        document.getElementById('cartCount').textContent = count;
    }

    // Show cart modal
    document.getElementById('cartLink').addEventListener('click', function(e) {
        e.preventDefault();
        displayCart();
        const cartModal = new bootstrap.Modal(document.getElementById('cartModal'));
        cartModal.show();
    });

    // Display cart items
    function displayCart() {
        const cartContainer = document.getElementById('cartItems');
        
        if (cart.length === 0) {
            cartContainer.innerHTML = '<p class="text-center text-muted">Your cart is empty</p>';
            document.getElementById('cartTotal').textContent = '0.00';
            return;
        }

        cartContainer.innerHTML = '';
        let total = 0;

        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;

            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)} each</div>
                </div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="mx-2">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <div class="cart-item-total">
                    $${itemTotal.toFixed(2)}
                </div>
            `;
            cartContainer.appendChild(cartItem);
        });

        document.getElementById('cartTotal').textContent = total.toFixed(2);
    }

    // Update quantity (global function)
    window.updateQuantity = function(itemId, change) {
        const item = cart.find(i => i.id === itemId);
        
        if (item) {
            item.quantity += change;
            
            if (item.quantity <= 0) {
                cart = cart.filter(i => i.id !== itemId);
            }
            
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();
            displayCart();
        }
    };

    // Checkout button
    document.getElementById('checkoutBtn').addEventListener('click', function() {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        window.location.href = 'checkout.html';
    });

    // Logout
    document.getElementById('logoutBtn').addEventListener('click', function(e) {
        e.preventDefault();
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userPhone');
        localStorage.removeItem('cart');
        window.location.href = 'index.html';
    });

    // Show notification
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'alert alert-success position-fixed top-0 start-50 translate-middle-x mt-3';
        notification.style.zIndex = '9999';
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 2000);
    }
});
