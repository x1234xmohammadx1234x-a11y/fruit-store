// Simple JavaScript for Cart

let cart = [];

// Add to cart
function addToCart(product, price) {
    let found = false;
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].product === product) {
            cart[i].quantity++;
            found = true;
            break;
        }
    }
    if (!found) {
        cart.push({
            product: product,
            price: parseFloat(price),
            quantity: 1
        });
    }
    updateCart();
    alert(product + " added to cart!");
}

// Update cart display
function updateCart() {
    const cartItemsDiv = document.getElementById('cartItems');
    const cartTotalSpan = document.getElementById('cartTotal');
    const cartCountSpan = document.getElementById('cartCount');
    
    if (!cartItemsDiv) return;
    
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = "<p>Cart is empty</p>";
        if (cartTotalSpan) cartTotalSpan.innerText = "0.00";
        if (cartCountSpan) cartCountSpan.innerText = "0";
        return;
    }
    
    let total = 0;
    let itemsHtml = "";
    let itemCount = 0;
    
    for (let i = 0; i < cart.length; i++) {
        const item = cart[i];
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        itemCount += item.quantity;
        itemsHtml += '<div class="cart-item">';
        itemsHtml += '<strong>' + item.product + '</strong> - $' + item.price + ' x ' + item.quantity;
        itemsHtml += ' = $' + itemTotal.toFixed(2);
        itemsHtml += ' <button onclick="removeItem(' + i + ')">Remove</button>';
        itemsHtml += '</div>';
    }
    
    cartItemsDiv.innerHTML = itemsHtml;
    if (cartTotalSpan) cartTotalSpan.innerText = total.toFixed(2);
    if (cartCountSpan) cartCountSpan.innerText = itemCount;
}

// Remove item from cart
function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert("Cart is empty!");
    } else {
        alert("Thank you for your purchase!");
        cart = [];
        updateCart();
    }
}

// Wait for page to load
document.addEventListener('DOMContentLoaded', function() {
    // Add to cart buttons
    const btns = document.querySelectorAll('.add-btn');
    for (let i = 0; i < btns.length; i++) {
        btns[i].addEventListener('click', function() {
            const product = this.getAttribute('data-product');
            const price = this.getAttribute('data-price');
            addToCart(product, price);
        });
    }
    
    // Checkout button
    const checkoutBtn = document.getElementById('checkout');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', checkout);
    }
    
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            document.getElementById('formMsg').innerHTML = '<p style="color:green">Message sent successfully!</p>';
            contactForm.reset();
        });
    }
});