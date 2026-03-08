document.addEventListener('DOMContentLoaded', () => {
    const cartContainer = document.getElementById('cart-content');
    const emptyState = document.getElementById('empty-cart-state');
    const cartItemsDiv = document.getElementById('cart-items-container');
    const summaryCount = document.getElementById('summary-items-count');
    const summaryTotal = document.getElementById('summary-total-price');

    // Helper to safely get cart
    function getCart() {
        try {
            const stored = localStorage.getItem('cart');
            return stored ? JSON.parse(stored) : [];
        } catch (e) {
            localStorage.removeItem('cart');
            return [];
        }
    }

    // Make functions globally available so inline event handlers work
    window.updateItemQuantity = function (index, change) {
        let cart = getCart();
        if (cart[index]) {
            cart[index].quantity += change;
            if (cart[index].quantity < 1) {
                cart.splice(index, 1);
            }
            localStorage.setItem('cart', JSON.stringify(cart));
            renderCart();
            // Assuming app.js has updated Cart Badge automatically
        }
    };

    window.removeItem = function (index) {
        let cart = getCart();
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart();
    };

    window.setCartQuantity = function (index, value) {
        let cart = getCart();
        let newQuantity = parseInt(value, 10);

        if (isNaN(newQuantity) || newQuantity < 1) {
            newQuantity = 1;
        }

        if (cart[index]) {
            cart[index].quantity = newQuantity;
            localStorage.setItem('cart', JSON.stringify(cart));
            renderCart();
            if (typeof window.updateCartBadge === 'function') {
                window.updateCartBadge();
            }
        }
    };

    function renderCart() {
        let cart = getCart();

        // Ensure badge is updated across all scenarios
        if (typeof window.updateCartBadge === 'function') {
            window.updateCartBadge();
        }

        if (cart.length === 0) {
            if (cartContainer) cartContainer.style.display = 'none';
            if (emptyState) emptyState.style.display = 'block';
            return;
        }

        if (cartContainer) cartContainer.style.display = 'grid';
        if (emptyState) emptyState.style.display = 'none';

        const currentLang = localStorage.getItem('siteLang') || 'en';

        let html = '';
        let totalItems = 0;
        let totalPrice = 0;

        cart.forEach((item, index) => {
            const name = currentLang === 'en' ? item.nameEn : item.nameUr;
            const numericPriceMatch = item.price.replace(/,/g, '').match(/\d+(\.\d+)?/);
            const basePrice = numericPriceMatch ? parseFloat(numericPriceMatch[0]) : 0;

            totalItems += item.quantity;
            totalPrice += (basePrice * item.quantity);

            const typeBadgeHtml = item.originalType === 'rental'
                ? `<span style="font-size: 0.75rem; padding: 2px 6px; border-radius: 4px; background: #e3f2fd; color: #1976d2; margin-left: 8px;">${currentLang === 'en' ? 'Rental' : 'کرایہ'}</span>`
                : `<span style="font-size: 0.75rem; padding: 2px 6px; border-radius: 4px; background: #f5f5f5; color: #616161; margin-left: 8px;">${currentLang === 'en' ? 'Purchase' : 'خریداری'}</span>`;

            html += `
                <div class="cart-item">
                    <img src="${item.img}" alt="${name}">
                    <div class="cart-item-details">
                        <div class="cart-item-title" style="display: flex; align-items: center;">${name} ${typeBadgeHtml}</div>
                        <div class="cart-item-price">${item.price}</div>
                    </div>
                    <div class="cart-item-actions">
                        <div class="quantity-controls">
                            <button class="qty-btn" onclick="updateItemQuantity(${index}, -1)">-</button>
                            <input type="number" class="qty-input" value="${item.quantity}" onchange="setCartQuantity(${index}, this.value)" style="width: 50px; text-align: center;">
                            <button class="qty-btn" onclick="updateItemQuantity(${index}, 1)">+</button>
                        </div>
                        <button class="remove-btn" onclick="removeItem(${index})" title="Remove">🗑️</button>
                    </div>
                </div>
            `;
        });

        if (cartItemsDiv) cartItemsDiv.innerHTML = html;
        if (summaryCount) summaryCount.innerText = totalItems;
        if (summaryTotal) summaryTotal.innerText = `Rs ${totalPrice.toLocaleString()}`;
    }

    renderCart();

    // Re-render when language changes
    const langSwitch = document.getElementById('lang-toggle');
    if (langSwitch) {
        langSwitch.addEventListener('click', renderCart);
    }
});
