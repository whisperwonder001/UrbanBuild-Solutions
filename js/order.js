document.addEventListener('DOMContentLoaded', () => {
    let cart = [];
    try {
        const stored = localStorage.getItem('cart');
        if (stored) cart = JSON.parse(stored);
    } catch (e) {
        localStorage.removeItem('cart');
    }
    const contentDiv = document.getElementById('checkout-content');
    const emptyState = document.getElementById('empty-state');
    const summaryCard = document.getElementById('item-summary');
    const form = document.getElementById('order-form');
    const successOverlay = document.getElementById('success-overlay');

    // Check if we have an item to checkout
    if (cart.length === 0) {
        if (contentDiv) contentDiv.style.display = 'none';
        if (emptyState) emptyState.style.display = 'block';
        return;
    }

    function renderOrderSummary() {
        if (!summaryCard) return;
        const currentLang = localStorage.getItem('siteLang') || 'en';
        const orderDetailsTitle = currentLang === 'en' ? 'Order Details' : 'آرڈر کی تفصیلات';

        // Keep the total price container if it exists
        const totalPriceEl = document.getElementById('total-price-container');

        // Remove existing items before re-rendering
        const existingItems = summaryCard.querySelectorAll('.checkout-cart-item');
        existingItems.forEach(el => el.remove());

        let titleHtml = `<h2>${orderDetailsTitle}</h2>`;

        let itemsHtml = '';
        let totalPrice = 0;
        let hasRentals = false;

        cart.forEach((item, index) => {
            if (item.originalType === 'rental') {
                hasRentals = true;
            }
            const name = currentLang === 'en' ? item.nameEn : item.nameUr;
            const numericPriceMatch = item.price.replace(/,/g, '').match(/\d+(\.\d+)?/);
            const basePrice = numericPriceMatch ? parseFloat(numericPriceMatch[0]) : 0;
            totalPrice += (basePrice * item.quantity);

            const typeBadgeHtml = item.originalType === 'rental'
                ? `<span style="font-size: 0.75rem; padding: 2px 6px; border-radius: 4px; background: #e3f2fd; color: #1976d2; margin-left: 8px; vertical-align: middle;">${currentLang === 'en' ? 'Rental' : 'کرایہ'}</span>`
                : `<span style="font-size: 0.75rem; padding: 2px 6px; border-radius: 4px; background: #f5f5f5; color: #616161; margin-left: 8px; vertical-align: middle;">${currentLang === 'en' ? 'Purchase' : 'خریداری'}</span>`;

            itemsHtml += `
                <div class="checkout-cart-item" style="display: flex; gap: 15px; margin-bottom: 15px; border-bottom: 1px solid var(--border-color); padding-bottom: 15px; align-items: center; justify-content: space-between;">
                    <div style="display: flex; gap: 15px; align-items: center; flex: 1;">
                        <img src="${item.img}" alt="${name}" style="width: 80px; height: 80px; object-fit: cover; margin-bottom: 0; border: none; border-radius: 8px;">
                        <div>
                            <h4 style="margin-bottom: 5px;">${name} ${typeBadgeHtml}</h4>
                            <div class="price" style="margin: 0; font-size: 1.1rem; color: var(--secondary-color);">${item.price}</div>
                        </div>
                    </div>
                    <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 10px;">
                        <div style="display: flex; align-items: center; border: 1px solid var(--border-color); border-radius: 4px; overflow: hidden; height: 32px;">
                            <button type="button" onclick="updateOrderQuantity(${index}, -1)" style="background: var(--card-bg); border: none; height: 100%; width: 30px; cursor: pointer; color: var(--text-color); font-weight: bold; font-size: 1.2rem; display: flex; align-items: center; justify-content: center; border-right: 1px solid var(--border-color);">-</button>
                            <input type="number" class="order-qty-input" value="${item.quantity}" onchange="setOrderQuantity(${index}, this.value)" style="width: 50px; height: 100%; text-align: center; border: none; font-size: 1rem; background: transparent; color: var(--text-color); outline: none;">
                            <button type="button" onclick="updateOrderQuantity(${index}, 1)" style="background: var(--card-bg); border: none; height: 100%; width: 30px; cursor: pointer; color: var(--text-color); font-weight: bold; font-size: 1.2rem; display: flex; align-items: center; justify-content: center; border-left: 1px solid var(--border-color);">+</button>
                        </div>
                        <button type="button" onclick="removeOrderItem(${index})" style="background: transparent; border: none; color: #ff4d4d; cursor: pointer; font-size: 1.2rem; padding: 0; display: flex; align-items: center; justify-content: center;" title="Remove">🗑️</button>
                    </div>
                </div>
            `;
        });

        const totalSpan = document.getElementById('calculated-total');
        if (totalSpan) {
            totalSpan.innerText = `Rs ${totalPrice.toLocaleString()}`;
        }
        if (totalPriceEl) totalPriceEl.style.display = 'block';

        summaryCard.innerHTML = titleHtml + itemsHtml;
        if (totalPriceEl) summaryCard.appendChild(totalPriceEl);

        const rentalDatesContainer = document.getElementById('rental-dates-container');
        const rentalList = document.getElementById('rental-dates-list');
        const addBtn = document.getElementById('add-rental-date-btn');

        if (rentalDatesContainer) {
            if (hasRentals) {
                rentalDatesContainer.style.display = 'block';

                let optionsHtml = '';
                cart.forEach(item => {
                    if (item.originalType === 'rental') {
                        const name = currentLang === 'en' ? item.nameEn : item.nameUr;
                        optionsHtml += `<option value="${item.id}">${name}</option>`;
                    }
                });

                if (rentalList) {
                    const selects = rentalList.querySelectorAll('select');
                    selects.forEach(select => {
                        const val = select.value;
                        select.innerHTML = optionsHtml;
                        if (Array.from(select.options).some(o => o.value === val)) {
                            select.value = val;
                        }
                    });
                }

                window.addRentalDateRow = function () {
                    if (!rentalList) return;
                    const row = document.createElement('div');
                    row.className = 'rental-date-row';
                    row.style.cssText = 'display: flex; flex-direction: column; gap: 10px; margin-bottom: 15px; padding-bottom: 15px; border-bottom: 1px dashed var(--border-color);';

                    const itemLabel = currentLang === 'en' ? 'Item' : 'آئٹم';
                    const startLabel = currentLang === 'en' ? 'Start Date' : 'آغاز کی تاریخ';
                    const endLabel = currentLang === 'en' ? 'End Date' : 'اختتام کی تاریخ';

                    row.innerHTML = `
                        <div style="display: flex; gap: 10px; align-items: center;">
                            <div style="flex: 1;">
                                <label style="font-size: 0.9rem; margin-bottom: 5px; display: block;">${itemLabel}</label>
                                <select class="form-control" name="rental_items[]" required style="padding: 0.5rem; height: 38px;">
                                    ${optionsHtml}
                                </select>
                            </div>
                            <button type="button" onclick="this.parentElement.parentElement.remove()" style="background: none; border: none; color: #ff4d4d; cursor: pointer; padding-top: 25px; font-size: 1.2rem;" title="Remove">🗑️</button>
                        </div>
                        <div style="display: flex; gap: 10px;">
                            <div style="flex: 1;">
                                <label style="font-size: 0.9rem; margin-bottom: 5px; display: block;">${startLabel}</label>
                                <input type="date" class="form-control" name="rental_start[]" required style="padding: 0.5rem; height: 38px;">
                            </div>
                            <div style="flex: 1;">
                                <label style="font-size: 0.9rem; margin-bottom: 5px; display: block;">${endLabel}</label>
                                <input type="date" class="form-control" name="rental_end[]" required style="padding: 0.5rem; height: 38px;">
                            </div>
                        </div>
                    `;
                    rentalList.appendChild(row);
                };

                if (rentalList && rentalList.children.length === 0) {
                    addRentalDateRow();
                }

                let rentalCount = cart.filter(i => i.originalType === 'rental').length;
                if (addBtn) addBtn.style.display = rentalCount > 1 ? 'block' : 'none';

            } else {
                rentalDatesContainer.style.display = 'none';
                if (rentalList) rentalList.innerHTML = '';
            }
        }
    }

    renderOrderSummary();

    window.updateOrderQuantity = function (index, change) {
        let currentCart = JSON.parse(localStorage.getItem('cart')) || [];
        if (currentCart[index]) {
            currentCart[index].quantity += change;
            if (currentCart[index].quantity < 1) {
                currentCart.splice(index, 1);
            }
            localStorage.setItem('cart', JSON.stringify(currentCart));
            cart = currentCart; // Update local reference

            if (typeof window.updateCartBadge === 'function') {
                window.updateCartBadge();
            }
            renderOrderSummary();

            if (cart.length === 0) {
                const contentDiv = document.getElementById('checkout-content');
                const emptyState = document.getElementById('empty-state');
                if (contentDiv) contentDiv.style.display = 'none';
                if (emptyState) emptyState.style.display = 'block';
            }
        }
    };

    window.removeOrderItem = function (index) {
        let currentCart = JSON.parse(localStorage.getItem('cart')) || [];
        currentCart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(currentCart));
        cart = currentCart; // Update local reference

        if (typeof window.updateCartBadge === 'function') {
            window.updateCartBadge();
        }
        renderOrderSummary();

        if (cart.length === 0) {
            const contentDiv = document.getElementById('checkout-content');
            const emptyState = document.getElementById('empty-state');
            if (contentDiv) contentDiv.style.display = 'none';
            if (emptyState) emptyState.style.display = 'block';
        }
    };

    window.setOrderQuantity = function (index, value) {
        let currentCart = JSON.parse(localStorage.getItem('cart')) || [];
        let newQuantity = parseInt(value, 10);

        if (isNaN(newQuantity) || newQuantity < 1) {
            newQuantity = 1;
        }

        if (currentCart[index]) {
            currentCart[index].quantity = newQuantity;
            localStorage.setItem('cart', JSON.stringify(currentCart));
            cart = currentCart;

            if (typeof window.updateCartBadge === 'function') {
                window.updateCartBadge();
            }
            renderOrderSummary();
        }
    };

    // Listen for language toggles from app.js to re-render local strings
    const langSwitch = document.getElementById('lang-toggle');
    if (langSwitch) {
        langSwitch.addEventListener('click', renderOrderSummary);
    }

    // Handle form submission
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            // Show success modal
            if (successOverlay) {
                successOverlay.classList.add('active');
            }
            // Clear checkout session & cart
            sessionStorage.removeItem('checkoutItem');
            localStorage.removeItem('cart');
            if (typeof window.updateCartBadge === 'function') {
                window.updateCartBadge();
            }
        });
    }
});
