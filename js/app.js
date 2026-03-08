document.addEventListener('DOMContentLoaded', () => {
    // State
    let currentLang = localStorage.getItem('siteLang') || 'en';
    let currentTheme = localStorage.getItem('siteTheme') || 'light';

    // Elements
    const themeSwitch = document.getElementById('theme-toggle');
    const langSwitch = document.getElementById('lang-toggle');
    const hamburger = document.getElementById('hamburger-menu');
    const navLinks = document.getElementById('nav-links');

    // Initialize Theme
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon();

    // Initialize Language
    document.documentElement.setAttribute('lang', currentLang);
    document.documentElement.setAttribute('dir', currentLang === 'ur' ? 'rtl' : 'ltr');
    translatePage();
    updateLangText();
    updateCartBadge();

    // Theme Toggle Listener
    if (themeSwitch) {
        themeSwitch.addEventListener('click', () => {
            currentTheme = currentTheme === 'light' ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', currentTheme);
            localStorage.setItem('siteTheme', currentTheme);
            updateThemeIcon();
        });
    }

    // Language Toggle Listener
    if (langSwitch) {
        langSwitch.addEventListener('click', () => {
            currentLang = currentLang === 'en' ? 'ur' : 'en';
            document.documentElement.setAttribute('lang', currentLang);
            document.documentElement.setAttribute('dir', currentLang === 'ur' ? 'rtl' : 'ltr');
            localStorage.setItem('siteLang', currentLang);
            translatePage();
            updateLangText();
            // Re-render grids to reflect language change if on products/rentals page
            renderProducts();
            renderRentals();
        });
    }

    // Hamburger Menu
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Functions
    function updateThemeIcon() {
        if (!themeSwitch) return;
        if (currentTheme === 'dark') {
            themeSwitch.innerHTML = '☀️ <span data-i18n="lightMode">Light</span>';
        } else {
            themeSwitch.innerHTML = '🌙 <span data-i18n="darkMode">Dark</span>';
        }
        translatePage(); // Re-translate since innerHTML overrides span
    }

    function updateLangText() {
        if (!langSwitch) return;
        langSwitch.innerText = currentLang === 'en' ? 'اردو' : 'English';
    }

    function translatePage() {
        const elements = document.querySelectorAll('[data-i18n]');
        const dict = window.appData?.translations[currentLang];
        if (!dict) return;

        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dict[key]) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    if (el.hasAttribute('placeholder')) {
                        el.setAttribute('placeholder', dict[key]);
                    }
                } else {
                    el.innerText = dict[key];
                }
            }
        });

        // Translate specific dynamic texts like theme button if needed
        const dm = document.querySelector('[data-i18n="darkMode"]');
        if (dm) dm.innerText = currentLang === 'en' ? 'Dark' : 'ڈارک';
        const lm = document.querySelector('[data-i18n="lightMode"]');
        if (lm) lm.innerText = currentLang === 'en' ? 'Light' : 'لائٹ';

        document.querySelectorAll('[data-i18n="navCart"]').forEach(cartLink => {
            // Only update the first text node so we don't overwrite the span badge
            for (let i = 0; i < cartLink.childNodes.length; i++) {
                if (cartLink.childNodes[i].nodeType === Node.TEXT_NODE) {
                    cartLink.childNodes[i].nodeValue = currentLang === 'en' ? 'Cart ' : 'کارٹ ';
                    break;
                }
            }
        });

        updateContactInfo();
    }

    function updateContactInfo() {
        const details = window.appData?.contactDetails;
        if (!details) return;

        const address = currentLang === 'en' ? details.addressEn : details.addressUr;
        const cleanPhone = details.phone.replace(/[^0-9+]/g, '');

        document.querySelectorAll('.dynamic-phone').forEach(el => {
            el.innerHTML = `📞 <a href="tel:${cleanPhone}">${details.phone}</a>`;
        });
        document.querySelectorAll('.dynamic-email').forEach(el => {
            el.innerHTML = `✉️ <a href="mailto:${details.email}">${details.email}</a>`;
        });
        document.querySelectorAll('.dynamic-address').forEach(el => {
            const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(details.addressEn)}`;
            el.innerHTML = `📍 <a href="${mapLink}" target="_blank" rel="noopener noreferrer">${address}</a>`;
        });
    }

    // Add to Cart Function
    window.addToCart = function (itemId, type) {
        // type should be 'product' or 'rental'
        const itemCollection = type === 'rental' ? window.appData.rentals : window.appData.products;
        if (!itemCollection) return;

        const item = itemCollection.find(i => i.id === itemId);
        if (item) {
            let cart = [];
            try {
                cart = JSON.parse(localStorage.getItem('cart')) || [];
            } catch (e) {
                cart = [];
            }

            // Check if item already exists in cart, then just update quantity
            const existingItemIndex = cart.findIndex(cartItem => cartItem.id === item.id);
            if (existingItemIndex > -1) {
                cart[existingItemIndex].quantity += 1;
            } else {
                item.quantity = 1;
                item.originalType = type;
                cart.push(item);
            }

            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartBadge();

            // Redirect to order form as requested
            window.location.href = 'order.html';
        }
    };

    function updateCartBadge() {
        let cart = [];
        try {
            const stored = localStorage.getItem('cart');
            if (stored) {
                cart = JSON.parse(stored) || [];
            }
        } catch (e) {
            cart = [];
            localStorage.removeItem('cart'); // Clear corrupted data
        }

        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

        document.querySelectorAll('.cart-badge').forEach(badge => {
            badge.innerText = totalItems;
            badge.style.display = totalItems > 0 ? 'inline-block' : 'none';
        });
    }

    function showToast(message) {
        let toast = document.getElementById('cart-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'cart-toast';
            toast.className = 'toast';
            document.body.appendChild(toast);
        }

        toast.innerHTML = `✅ <span>${message}</span>`;

        setTimeout(() => toast.classList.add('show'), 10);
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // Render Products & Rentals logic for specific pages
    window.renderProducts = function (filterCategory = 'All', searchQuery = '') {
        const container = document.getElementById('products-grid');
        if (!container) return;

        let items = window.appData.products;
        if (filterCategory !== 'All') {
            items = items.filter(i => i.category === filterCategory);
        }
        if (searchQuery) {
            const lowerQuery = searchQuery.toLowerCase();
            items = items.filter(i =>
                i.nameEn.toLowerCase().includes(lowerQuery) ||
                i.nameUr.includes(lowerQuery)
            );
        }

        container.innerHTML = '';
        if (items.length === 0) {
            container.innerHTML = `<p class="text-center" style="grid-column: 1/-1" data-i18n="noResults">No items found.</p>`;
            translatePage();
            return;
        }

        items.forEach(item => {
            const name = currentLang === 'en' ? item.nameEn : item.nameUr;
            const desc = currentLang === 'en' ? item.descEn : item.descUr;
            const orderBtn = currentLang === 'en' ? 'Add to Cart' : 'کارٹ میں شامل کریں';

            const card = document.createElement('div');
            card.className = 'card animate-fade-in';
            card.innerHTML = `
                <div class="card-img-container"><img src="${item.img}" alt="${item.nameEn}" class="card-img" loading="lazy"></div>
                <div class="card-content">
                    <h3 class="card-title">${name}</h3>
                    <p class="card-desc">${desc}</p>
                    <div class="card-price">${item.price}</div>
                    <button class="btn" onclick="addToCart('${item.id}', 'product')">${orderBtn}</button>
                </div>
            `;
            container.appendChild(card);
        });
    };

    window.renderRentals = function (filterCategory = 'All', searchQuery = '') {
        const container = document.getElementById('rentals-grid');
        if (!container) return;

        let items = window.appData.rentals;
        if (filterCategory !== 'All') {
            items = items.filter(i => i.category === filterCategory);
        }
        if (searchQuery) {
            const lowerQuery = searchQuery.toLowerCase();
            items = items.filter(i =>
                i.nameEn.toLowerCase().includes(lowerQuery) ||
                i.nameUr.includes(lowerQuery)
            );
        }

        container.innerHTML = '';
        if (items.length === 0) {
            container.innerHTML = `<p class="text-center" style="grid-column: 1/-1" data-i18n="noResults">No items found.</p>`;
            translatePage();
            return;
        }

        items.forEach(item => {
            const name = currentLang === 'en' ? item.nameEn : item.nameUr;
            const desc = currentLang === 'en' ? item.descEn : item.descUr;
            const orderBtn = currentLang === 'en' ? 'Rent Now' : 'اب کرایہ پر لیں';

            const card = document.createElement('div');
            card.className = 'card animate-fade-in';
            card.innerHTML = `
                <div class="card-img-container"><img src="${item.img}" alt="${item.nameEn}" class="card-img" loading="lazy"></div>
                <div class="card-content">
                    <h3 class="card-title">${name}</h3>
                    <p class="card-desc">${desc}</p>
                    <div class="card-price">${item.price}</div>
                    <button class="btn" onclick="addToCart('${item.id}', 'rental')">${orderBtn}</button>
                </div>
            `;
            container.appendChild(card);
        });
    };

    // Initialize Pages if they exist
    if (document.getElementById('products-grid')) {
        renderProducts();
        setupFilters('product-filter', 'product-search', renderProducts);
    }

    if (document.getElementById('rentals-grid')) {
        renderRentals();
        setupFilters('rental-filter', 'rental-search', renderRentals);
    }

    if (document.getElementById('featured-products')) {
        // Just render first 4
        const container = document.getElementById('featured-products');
        const items = window.appData.products.slice(0, 4);
        items.forEach(item => {
            const name = currentLang === 'en' ? item.nameEn : item.nameUr;
            const desc = currentLang === 'en' ? item.descEn : item.descUr;
            const orderBtn = currentLang === 'en' ? 'Add to Cart' : 'کارٹ میں شامل کریں';

            const card = document.createElement('div');
            card.className = 'card animate-fade-in';
            card.innerHTML = `
                <div class="card-img-container"><img src="${item.img}" alt="${item.nameEn}" class="card-img" loading="lazy"></div>
                <div class="card-content">
                    <h3 class="card-title">${name}</h3>
                    <p class="card-desc">${desc}</p>
                    <div class="card-price">${item.price}</div>
                    <button class="btn" onclick="addToCart('${item.id}', 'product')">${orderBtn}</button>
                </div>
            `;
            container.appendChild(card);
        });
    }

    if (document.getElementById('featured-rentals')) {
        // Just render first 4
        const container = document.getElementById('featured-rentals');
        const items = window.appData.rentals.slice(0, 4);
        items.forEach(item => {
            const name = currentLang === 'en' ? item.nameEn : item.nameUr;
            const desc = currentLang === 'en' ? item.descEn : item.descUr;
            const orderBtn = currentLang === 'en' ? 'Rent Now' : 'اب کرایہ پر لیں';

            const card = document.createElement('div');
            card.className = 'card animate-fade-in';
            card.innerHTML = `
                <div class="card-img-container"><img src="${item.img}" alt="${item.nameEn}" class="card-img" loading="lazy"></div>
                <div class="card-content">
                    <h3 class="card-title">${name}</h3>
                    <p class="card-desc">${desc}</p>
                    <div class="card-price">${item.price}</div>
                    <button class="btn" onclick="addToCart('${item.id}', 'rental')">${orderBtn}</button>
                </div>
            `;
            container.appendChild(card);
        });
    }

    function setupFilters(filterClass, searchId, renderFn) {
        const filters = document.querySelectorAll(`.${filterClass}`);
        const searchInput = document.getElementById(searchId);
        let currentFilter = 'All';
        let currentSearch = '';

        filters.forEach(btn => {
            btn.addEventListener('click', (e) => {
                filters.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                currentFilter = e.target.getAttribute('data-category');
                renderFn(currentFilter, currentSearch);
            });
        });

        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                currentSearch = e.target.value;
                renderFn(currentFilter, currentSearch);
            });
        }
    }

    // Lightbox Implementation
    function initLightbox() {
        // Create modal HTML
        const modal = document.createElement('div');
        modal.className = 'lightbox-modal';
        modal.innerHTML = `
            <button class="lightbox-close">&times;</button>
            <img class="lightbox-content" src="" alt="">
        `;
        document.body.appendChild(modal);

        const modalImg = modal.querySelector('.lightbox-content');
        const closeBtn = modal.querySelector('.lightbox-close');

        // Event delegation for dynamically rendered images
        document.body.addEventListener('click', (e) => {
            if (e.target.classList.contains('card-img')) {
                modalImg.src = e.target.src;
                modalImg.alt = e.target.alt;
                modal.classList.add('active');
            }
        });

        const closeModal = () => {
            modal.classList.remove('active');
            setTimeout(() => { modalImg.src = ''; }, 300);
        };

        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }

    initLightbox();
});
