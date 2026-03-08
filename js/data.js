const appData = {
    products: [
        { id: 'p1', nameEn: 'Portland Cement', nameUr: 'پورٹلینڈ سیمنٹ', descEn: 'High-quality binding material for construction.', descUr: 'تعمیر کے لیے اعلیٰ معیار کا بانڈنگ مواد۔', price: 'Rs 1450 / bag', category: 'Cement', img: 'images/portland_cement.png' },
        { id: 'p2', nameEn: 'Ready-Mix Concrete', nameUr: 'تیار کنکریٹ', descEn: 'Pre-mixed concrete delivered to your site.', descUr: 'سائٹ پر فراہم کیا جانے والا پہلے سے تیار شدہ کنکریٹ۔', price: 'Rs 12000 / yd³', category: 'Concrete', img: 'images/ready_mix_concrete.png' },
        { id: 'p3', nameEn: 'Clay Bricks', nameUr: 'مٹی کی اینٹیں', descEn: 'Durable and traditional red clay bricks.', descUr: 'پائیدار اور روایتی سرخ مٹی کی اینٹیں۔', price: 'Rs 18 / piece', category: 'Bricks', img: 'images/clay_bricks.png' },
        { id: 'p4', nameEn: 'Steel Rebars (TMT)', nameUr: 'اسٹیل ریبارز', descEn: 'High-strength thermo-mechanically treated bars.', descUr: 'اعلیٰ طاقت والے تھرمو میکانکی طور پر ٹریٹ شدہ بارز۔', price: 'Rs 265000 / ton', category: 'Steel', img: 'images/steel_rebars.png' },
        { id: 'p5', nameEn: 'River Sand', nameUr: 'نکاسی کی ریت', descEn: 'Fine river sand for plastering and concrete.', descUr: 'پلاسٹرنگ اور کنکریٹ کے لیے باریک ریت۔', price: 'Rs 5500 / ton', category: 'Sand', img: 'images/river_sand.png' },
        { id: 'p6', nameEn: 'Gravel / Aggregate', nameUr: 'بجری', descEn: 'Crushed stone for strong foundations.', descUr: 'مضبوط بنیادوں کے لیے کچلا ہوا پتھر۔', price: 'Rs 6200 / ton', category: 'Gravel', img: 'images/gravel_aggregate.png' },
        { id: 'p7', nameEn: 'Ceramic Floor Tiles', nameUr: 'سرامک فرش ٹائلیں', descEn: 'Premium 60x60cm tiles for interiors.', descUr: 'اندرونی حصوں کے لیے پریمیم 60x60 سینٹی میٹر ٹائلیں۔', price: 'Rs 2200 / sq.m', category: 'Tiles', img: 'images/ceramic_tiles.png' },
        { id: 'p8', nameEn: 'Exterior Paint', nameUr: 'بیرونی پینٹ', descEn: 'Weather-resistant exterior wall paint.', descUr: 'موسم کے خلاف مزاحم بیرونی دیوار کا پینٹ۔', price: 'Rs 14000 / bucket', category: 'Paint', img: 'images/exterior_paint.png' },
        { id: 'p9', nameEn: 'PVC Plumbing Pipes', nameUr: 'پیویسی پائپ', descEn: 'Heavy duty PVC pipes for drainage.', descUr: 'نکاسی کے لیے ہیوی ڈیوٹی پیویسی پائپ۔', price: 'Rs 1500 / pipe', category: 'Plumbing', img: 'images/pvc_pipes.png' },
        { id: 'p10', nameEn: 'Electrical Wiring Cable', nameUr: 'بجلی کی تاریں', descEn: 'Copper coated safe electrical wiring.', descUr: 'تانبے کی کوٹنگ والی محفوظ بجلی کی تاریں۔', price: 'Rs 9500 / roll', category: 'Electrical', img: 'images/wiring_cable.png' }
    ],
    rentals: [
        { id: 'r1', nameEn: 'Concrete Mixer', nameUr: 'کنکریٹ مکسر', descEn: 'Heavy-duty mixer for small to medium sites.', descUr: 'چھوٹی اور درمیانی سائٹس کے لیے بھاری ڈیوٹی مکسر۔', price: 'Rs 5000 / day', category: 'Machines', img: 'images/concrete_mixer.png' },
        { id: 'r2', nameEn: 'Steel Scaffolding', nameUr: 'اسٹیل سکیفولڈنگ', descEn: 'Sturdy scaffolding for high altitude work.', descUr: 'اونچائی پر کام کے لیے مضبوط سکیفولڈنگ۔', price: 'Rs 800 / set / day', category: 'Support', img: 'images/steel_scaffolding.png' },
        { id: 'r3', nameEn: 'Backhoe Excavator', nameUr: 'کھدائی کرنے والی مشین', descEn: 'Versatile equipment for digging and moving earth.', descUr: 'کھدائی اور مٹی ہٹانے کے لیے ورسٹائل آلات۔', price: 'Rs 25000 / day', category: 'Heavy Equipment', img: 'images/backhoe_excavator.png' },
        { id: 'r4', nameEn: 'Crane / Hoist', nameUr: 'کرین / ہوسٹ', descEn: 'Lifting heavy materials efficiently.', descUr: 'بھاری مواد کو مؤثر طریقے سے اٹھانا۔', price: 'Rs 35000 / day', category: 'Heavy Equipment', img: 'images/crane_hoist.png' },
        { id: 'r5', nameEn: 'Jackhammer Demolition', nameUr: 'جیک ہتھوڑا', descEn: 'High impact breaker for concrete demolition.', descUr: 'کنکریٹ توڑنے کے لیے ہائی امپیکٹ بریکر۔', price: 'Rs 3500 / day', category: 'Tools', img: 'images/jackhammer_demolition.png' },
        { id: 'r6', nameEn: 'Plate Compactor', nameUr: 'پلیٹ کمپیکٹر', descEn: 'Soil-compacting machine for foundations.', descUr: 'بنیادوں کے لیے مٹی کو دبانے والی مشین۔', price: 'Rs 4000 / day', category: 'Machines', img: 'https://picsum.photos/seed/compactor/400/300' },
        { id: 'r7', nameEn: 'Power Tools Set', nameUr: 'پاور ٹولز سیٹ', descEn: 'Drills, grinders, and circular saws.', descUr: 'ڈرلز، گرائنڈرز، اور سرکلر آری۔', price: 'Rs 1500 / day', category: 'Tools', img: 'https://picsum.photos/seed/powertools/400/300' },
        { id: 'r8', nameEn: '10kVA Generator', nameUr: 'جنریٹر', descEn: 'Portable power station for remote sites.', descUr: 'دور دراز سائٹس کے لیے پورٹیبل پاور اسٹیشن۔', price: 'Rs 8000 / day', category: 'Power', img: 'https://picsum.photos/seed/generator/400/300' },
        { id: 'r9', nameEn: 'Cement Vibrator', nameUr: 'سیمنٹ وائبریٹر', descEn: 'Removes air bubbles during concrete pouring.', descUr: 'کنکریٹ ڈالتے وقت ہوا کے بلبلوں کو ہٹاتا ہے۔', price: 'Rs 1200 / day', category: 'Tools', img: 'https://picsum.photos/seed/vibrator/400/300' },
        { id: 'r10', nameEn: 'Safety Equipment Bundle', nameUr: 'حفاظتی سامان', descEn: 'Helmets, harnesses, and safety vests.', descUr: 'ہیلمٹ، ہارنیس، اور حفاظتی جیکٹس۔', price: 'Rs 500 / day', category: 'Safety', img: 'https://picsum.photos/seed/safetygear/400/300' }
    ],

    translations: {
        en: {
            // Navbar
            navHome: 'Home',
            navProducts: 'Products',
            navRentals: 'Rental Equipment',
            navPricing: 'Pricing',
            navAbout: 'About',
            navContact: 'Contact',
            // Hero
            heroTitle: 'Build With Confidence',
            heroSubtitle: 'Top quality construction materials and reliable rental equipment for your next big project.',
            heroBtnProducts: 'View Products',
            heroBtnRentals: 'View Rentals',
            heroBtnContact: 'Contact Us',
            // Common
            orderNow: 'Order Now',
            addToCart: 'Add to Cart',
            searchPlaceholder: 'Search...',
            filterAll: 'All Categories',
            noResults: 'No items found matching your search.',
            readMore: 'Read More',
            category: 'Category',
            // Sections
            featuredProducts: 'Featured Products',
            featuredRentals: 'Featured Equipment',
            aboutUs: 'About Us',
            contactUs: 'Contact Us',
            ourPricing: 'Our Pricing',
            // Footer
            footerDesc: 'Providing top-tier construction materials and heavy machinery rentals to professionals worldwide.',
            quickLinks: 'Quick Links',
            contactInfo: 'Contact Info',
            footerRights: '© 2026 UrbanBuild Solutions. All Rights Reserved.',
            // Checkout
            checkoutTitle: 'Checkout',
            orderDetails: 'Order Details',
            buyerInfo: 'Buyer / Renter Information',
            rentalStartDate: 'Rental Start Date',
            rentalEndDate: 'Rental End Date',
            fullName: 'Full Name',
            emailAddress: 'Email Address',
            phoneNumber: 'Phone Number',
            deliveryAddress: 'Delivery Address',
            confirmOrder: 'Confirm Order',
            noItem: 'No item selected for checkout.',
            backShop: 'Browse Products',
            orderSuccessTitle: 'Order Placed Successfully!',
            orderSuccessDesc: 'Thank you for your order. We will contact you shortly to arrange delivery.',
            // Enhancements
            quantity: 'Quantity',
            paymentMethod: 'Payment Method',
            cashOnDelivery: 'Cash on Delivery',
            advancedPayment: 'Bank Transfer',
            debitCreditCard: 'Debit / Credit Card',
            easypaisa: 'Easypaisa',
            jazzcash: 'JazzCash',
            nayapay: 'NayaPay',
            sadapay: 'SadaPay',
            totalPrice: 'Total Price',
            // Cart page
            navCart: 'Cart',
            orderSummary: 'Order Summary',
            itemsCount: 'Items:',
            proceedToCheckout: 'Proceed to Checkout',
            cartEmpty: 'Your cart is empty.'
        },
        ur: {
            // Navbar
            navHome: 'ہوم',
            navProducts: 'مصنوعات',
            navRentals: 'کرائے کے آلات',
            navPricing: 'قیمتیں',
            navAbout: 'ہمارے بارے میں',
            navContact: 'رابطہ کریں',
            // Hero
            heroTitle: 'اعتماد کے ساتھ تعمیر کریں',
            heroSubtitle: 'آپ کے اگلے بڑے پروجیکٹ کے لیے اعلیٰ معیار کا تعمیراتی مواد اور قابل اعتماد کرائے کے آلات۔',
            heroBtnProducts: 'مصنوعات دیکھیں',
            heroBtnRentals: 'کرائے کے آلات دیکھیں',
            heroBtnContact: 'ہم سے رابطہ کریں',
            // Common
            orderNow: 'ابھی آرڈر کریں',
            addToCart: 'کارٹ میں شامل کریں',
            searchPlaceholder: 'تلاش کریں...',
            filterAll: 'تمام زمرے',
            noResults: 'آپ کی تلاش کے مطابق کوئی آئٹم نہیں ملا۔',
            readMore: 'مزید پڑھیں',
            category: 'زمرہ',
            // Sections
            featuredProducts: 'نمایاں مصنوعات',
            featuredRentals: 'نمایاں آلات',
            aboutUs: 'ہمارے بارے میں',
            contactUs: 'ہم سے رابطہ کریں',
            ourPricing: 'ہماری قیمتیں',
            // Footer
            footerDesc: 'دنیا بھر کے پیشہ ور افراد کو اعلیٰ درجے کا تعمیراتی مواد اور بھاری مشینری کے کرائے کی فراہمی۔',
            quickLinks: 'فوری لنکس',
            contactInfo: 'رابطہ کی معلومات',
            footerRights: '© 2026 اربن بلڈ سلوشنز۔ جملہ حقوق محفوظ ہیں۔',
            // Checkout
            checkoutTitle: 'چیک آؤٹ',
            orderDetails: 'آرڈر کی تفصیلات',
            buyerInfo: 'خریدار / کرایہ دار کی معلومات',
            rentalStartDate: 'کرایے کی آغاز کی تاریخ',
            rentalEndDate: 'کرایے کے اختتام کی تاریخ',
            fullName: 'پورا نام',
            emailAddress: 'ای میل ایڈریس',
            phoneNumber: 'فون نمبر',
            deliveryAddress: 'ترسیل کا پتہ',
            confirmOrder: 'آرڈر کی تصدیق کریں',
            noItem: 'چیک آؤٹ کے لیے کوئی آئٹم منتخب نہیں کیا گیا۔',
            backShop: 'مصنوعات براؤز کریں',
            orderSuccessTitle: 'آرڈر کامیابی سے دے دیا گیا!',
            orderSuccessDesc: 'آپ کے آرڈر کا شکریہ۔ ہم جلد ہی آپ سے ترسیل کا بندوبست کرنے کے لیے رابطہ کریں گے۔',
            // Enhancements
            quantity: 'مقدار',
            paymentMethod: 'ادائیگی کا طریقہ',
            cashOnDelivery: 'کیش آن ڈیلیوری',
            advancedPayment: 'بینک ٹرانسفر',
            debitCreditCard: 'ڈیبٹ / کریڈٹ کارڈ',
            easypaisa: 'ایزی پیسہ',
            jazzcash: 'جیز کیش',
            nayapay: 'نیا پے',
            sadapay: 'سادہ پے',
            totalPrice: 'کل قیمت',
            // Cart page
            navCart: 'کارٹ',
            orderSummary: 'آرڈر کی تفصیل',
            itemsCount: 'آئٹمز:',
            proceedToCheckout: 'چیک آؤٹ پر جائیں',
            cartEmpty: 'آپ کا کارٹ خالی ہے۔'
        }
    },
    contactDetails: {
        phone: '+92 (300) 123-4567',
        email: 'info@urbanbuild.com.pk',
        addressEn: 'I-9 Industrial Area, Islamabad, Pakistan',
        addressUr: 'I-9 انڈسٹریل ایریا، اسلام آباد، پاکستان'
    }
};

// Export to window
window.appData = appData;
