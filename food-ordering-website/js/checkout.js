// Checkout page functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    if (localStorage.getItem('isLoggedIn') !== 'true') {
        window.location.href = 'index.html';
        return;
    }

    // Get cart from localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Redirect if cart is empty
    if (cart.length === 0) {
        alert('Your cart is empty!');
        window.location.href = 'menu.html';
        return;
    }

    // Display order summary
    displayOrderSummary();
    calculateTotals();

    // Display order summary
    function displayOrderSummary() {
        const summaryContainer = document.getElementById('orderSummary');
        summaryContainer.innerHTML = '';

        cart.forEach(item => {
            const orderItem = document.createElement('div');
            orderItem.className = 'order-item';
            orderItem.innerHTML = `
                <div>
                    <strong>${item.name}</strong>
                    <div class="text-muted small">Quantity: ${item.quantity}</div>
                </div>
                <div>
                    <strong>$${(item.price * item.quantity).toFixed(2)}</strong>
                </div>
            `;
            summaryContainer.appendChild(orderItem);
        });
    }

    // Calculate totals
    function calculateTotals() {
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const deliveryFee = 5.00;
        const tax = subtotal * 0.10;
        const total = subtotal + deliveryFee + tax;

        document.getElementById('subtotal').textContent = subtotal.toFixed(2);
        document.getElementById('deliveryFee').textContent = deliveryFee.toFixed(2);
        document.getElementById('tax').textContent = tax.toFixed(2);
        document.getElementById('finalTotal').textContent = total.toFixed(2);
    }

    // Place order
    document.getElementById('placeOrderBtn').addEventListener('click', function() {
        const form = document.getElementById('deliveryForm');
        
        // Validate form
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        // Get form data
        const orderData = {
            customer: {
                name: document.getElementById('fullName').value,
                phone: localStorage.getItem('userPhone'),
                address: document.getElementById('address').value,
                city: document.getElementById('city').value,
                zipCode: document.getElementById('zipCode').value,
                specialInstructions: document.getElementById('specialInstructions').value
            },
            items: cart,
            payment: {
                method: document.querySelector('input[name="paymentMethod"]:checked').value,
                subtotal: parseFloat(document.getElementById('subtotal').textContent),
                deliveryFee: parseFloat(document.getElementById('deliveryFee').textContent),
                tax: parseFloat(document.getElementById('tax').textContent),
                total: parseFloat(document.getElementById('finalTotal').textContent)
            },
            orderDate: new Date().toISOString()
        };

        // Show loading state
        const btn = document.getElementById('placeOrderBtn');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<span class="loading"></span> Processing...';
        btn.disabled = true;

        // Simulate order processing
        setTimeout(() => {
            // Generate order ID
            const orderId = 'ORD' + Date.now().toString().slice(-8);
            
            // Store order in localStorage (in real app, this would be sent to server)
            const orders = JSON.parse(localStorage.getItem('orders')) || [];
            orders.push({ ...orderData, orderId });
            localStorage.setItem('orders', JSON.stringify(orders));

            // Clear cart
            localStorage.removeItem('cart');

            // Show success modal
            document.getElementById('orderId').textContent = orderId;
            const successModal = new bootstrap.Modal(document.getElementById('successModal'));
            successModal.show();

            // Simulate sending notification
            sendNotification(orderData.customer.phone, orderId);

            // Reset button
            btn.innerHTML = originalText;
            btn.disabled = false;
        }, 2000);
    });

    // Simulate sending notification
    function sendNotification(phone, orderId) {
        console.log(`📱 Notification sent to +1 ${phone}`);
        console.log(`Order ${orderId} confirmed! Your food will be delivered in 30-45 minutes.`);
        
        // In a real application, this would call an API to send SMS/push notification
        // For demo purposes, we're just logging to console
    }
});
