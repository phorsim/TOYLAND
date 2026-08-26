/**
 * PHORS-ARI STORE - Single-Page Engine & Data Store
 */

// --- 1. PRODUCT DATABASE ---
const PRODUCTS = [
    {
        id: 1,
        artist: "ENHYPEN",
        album: "DESIRE : UNLEASH",
        version: "Standard photobook ver.",
        price: 28.99,
        originalPrice: 34.99,
        category: "Boy Group",
        isNew: true,
        isBestSeller: true,
        rating: 4.9,
        soldCount: 1420,
        stock: 15,
        image: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=600&q=80",
        thumbnails: [
            "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=600&q=80",
            "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&q=80"
        ],
        tracklist: ["01. Desire", "02. Unleash (Title)", "03. Moonlit Night", "04. Fate Overflow"],
        contents: "CD, 92p Photobook, 2 Random Photocards, Mini Poster, Sticker Pack."
    },
    {
        id: 2,
        artist: "aespa",
        album: "Armageddon",
        version: "Poster Version",
        price: 24.50,
        originalPrice: 29.00,
        category: "Girl Group",
        isNew: true,
        isBestSeller: true,
        rating: 5.0,
        soldCount: 2100,
        stock: 8,
        image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&q=80",
        thumbnails: [
            "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&q=80"
        ],
        tracklist: ["01. Supernova", "02. Armageddon", "03. Set The Tone", "04. Licorice"],
        contents: "Folded Poster, CD-R, Postcard Set, 1 Photocard (Random 1 of 4)."
    },
    {
        id: 3,
        artist: "BTS",
        album: "Proof",
        version: "Collector Edition",
        price: 65.00,
        originalPrice: 75.00,
        category: "Boy Group",
        isNew: false,
        isBestSeller: true,
        rating: 4.9,
        soldCount: 5400,
        stock: 5,
        image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600&q=80",
        thumbnails: [
            "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600&q=80"
        ],
        tracklist: ["01. Yet To Come", "02. Run BTS", "03. Born Singer", "04. For Youth"],
        contents: "3 CDs, Premium Hardcover Photobook, Photocard Set (7ea), Special Graphic Book."
    },
    {
        id: 4,
        artist: "BLACKPINK",
        album: "BORN PINK",
        version: "Box Set Edition",
        price: 32.00,
        originalPrice: 38.00,
        category: "Girl Group",
        isNew: false,
        isBestSeller: true,
        rating: 4.8,
        soldCount: 3890,
        stock: 20,
        image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&q=80",
        thumbnails: [
            "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&q=80"
        ],
        tracklist: ["01. Pink Venom", "02. Shut Down", "03. Typa Girl", "04. Yeah Yeah Yeah"],
        contents: "Package Box, CD, 80p Photobook, Envelope, Accent Lyrics Paper, Selfie Photocard."
    },
    {
        id: 5,
        artist: "Stray Kids",
        album: "ATE",
        version: "Limited Ate Ver.",
        price: 29.99,
        originalPrice: 35.00,
        category: "Limited",
        isNew: true,
        isBestSeller: false,
        rating: 4.9,
        soldCount: 890,
        stock: 12,
        image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&q=80",
        thumbnails: [
            "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&q=80"
        ],
        tracklist: ["01. Chk Chk Boom", "02. MOUNTAINS", "03. JJK", "04. I Like It"],
        contents: "Outbox, Mini Photobook, CD-R, Unit Photocard, Mini Folded Poster."
    },
    {
        id: 6,
        artist: "IU",
        album: "The Winning",
        version: "I winning Ver.",
        price: 22.00,
        originalPrice: 26.00,
        category: "Solo",
        isNew: false,
        isBestSeller: false,
        rating: 5.0,
        soldCount: 620,
        stock: 18,
        image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&q=80",
        thumbnails: [
            "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&q=80"
        ],
        tracklist: ["01. Shopper", "02. Holssi", "03. Shh..", "04. Love wins all"],
        contents: "Photobook (144p), CD, Accordion Postcard, Photo Ticket, Random Photocard."
    }
];

const PHOTOCARDS = [
    { id: 101, artist: "ENHYPEN", member: "Jungwon", price: 12.00, group: "ENHYPEN", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&q=80" },
    { id: 102, artist: "aespa", member: "Karina", price: 15.00, group: "aespa", image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&q=80" },
    { id: 103, artist: "BTS", member: "V (Taehyung)", price: 18.00, group: "BTS", image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=500&q=80" },
    { id: 104, artist: "BLACKPINK", member: "Jennie", price: 16.50, group: "BLACKPINK", image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500&q=80" }
];

const ARTISTS = [
    { name: "ENHYPEN", albums: 8, image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&q=80" },
    { name: "aespa", albums: 6, image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&q=80" },
    { name: "BTS", albums: 14, image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=300&q=80" },
    { name: "BLACKPINK", albums: 7, image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=300&q=80" },
    { name: "Stray Kids", albums: 10, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80" },
    { name: "NewJeans", albums: 4, image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=300&q=80" }
];

// --- 2. DICTIONARIES (ENG / KHMER) ---
const TRANSLATIONS = {
    en: {
        nav_home: "Home",
        nav_albums: "Albums",
        nav_artists: "Artists",
        nav_new: "New Releases",
        nav_bestsellers: "Best Sellers",
        nav_photocards: "Photocards",
        nav_about: "About",
        hero_tag: "✨ Official K-Pop Merchandise",
        hero_title: "Your Favorite K-Pop Albums, All in One Place.",
        hero_subtitle: "Discover official albums, special editions, limited releases, and your favorite K-pop artists with worldwide shipping.",
        btn_shop_albums: "Shop Albums",
        btn_explore_new: "Explore New Releases",
        feat_1_title: "Safe Packaging",
        feat_1_desc: "Extra bubble wrap and sturdy box protection for photobooks.",
        feat_2_title: "Fast Delivery",
        feat_2_desc: "Reliable worldwide express shipping with real-time tracking.",
        feat_3_title: "100% Authentic",
        feat_3_desc: "Official releases directly count towards HANTEO & CIRCLE charts.",
        feat_4_title: "Made for Fans",
        feat_4_desc: "Curated photocard freebies with every single album purchase.",
        artists_title: "Featured Artists",
        artists_subtitle: "Explore official albums by your favorite groups",
        promo_1_title: "🎁 K-POP WEEKEND SALE",
        promo_1_desc: "Up to 20% OFF selected pre-orders & chart-topping albums this weekend!",
        btn_shop_sale: "Shop Sale Now",
        new_releases_title: "✨ New K-Pop Releases",
        new_releases_subtitle: "Fresh drops and upcoming photobook pre-orders",
        catalog_title: "Explore Album Catalog",
        catalog_subtitle: "Filter by version, group category, or artist",
        cat_all: "All Albums",
        cat_boy: "Boy Groups",
        cat_girl: "Girl Groups",
        cat_solo: "Solo Artists",
        cat_limited: "Limited Edition",
        sort_label: "Sort By:",
        sort_default: "Featured",
        sort_newest: "Newest Releases",
        sort_price_low: "Price: Low to High",
        sort_price_high: "Price: High to Low",
        sort_popular: "Most Popular",
        bestsellers_title: "🔥 Best-Selling Albums",
        bestsellers_subtitle: "All-time fan favorite top ranking albums",
        photocards_title: "🎴 Exclusive Photocard Collectibles",
        photocards_subtitle: "Official lucky draw & broadcast photocards",
        promo_2_title: "💜 FREE RANDOM PHOTOCARD",
        promo_2_desc: "Get an exclusive holographic store photocard with every album pre-order!",
        btn_claim_photocard: "Claim Your Gift",
        reviews_title: "⭐ Verified Fan Reviews",
        reviews_subtitle: "Read feedback from our global K-Pop collector community",
        about_tag: "About Our Store",
        about_title: "Curated by K-Pop Fans, for K-Pop Collectors",
        about_desc1: "PHORS-ARI Store is an official K-Pop online retail hub created to connect global fans with high-quality albums, photobooks, and rare collectible merchandise.",
        about_desc2: "We prioritize safe packaging, authentic chart-reflected merchandise, and a seamless shopping experience for fans worldwide.",
        owner_title: "Store Owner Details",
        footer_tagline: "Your place for official K-Pop albums, photocards, collectibles, and fan favorites.",
        footer_quick_links: "Quick Links",
        footer_customer_care: "Customer Care",
        footer_faq: "FAQ & Support",
        footer_shipping: "Shipping Policy",
        footer_returns: "Returns & Exchanges",
        footer_chart: "Chart Reflection Info",
        footer_newsletter_title: "Join Our K-Pop Community 💜",
        footer_newsletter_desc: "Subscribe for restock alerts, giveaways, and exclusive discounts.",
        btn_subscribe: "Subscribe",
        cart_title: "Shopping Cart 🛒",
        cart_subtotal: "Subtotal:",
        cart_shipping: "Shipping:",
        calculated_checkout: "Calculated at checkout",
        cart_total: "Total:",
        btn_checkout: "Proceed to Checkout",
        wishlist_title: "My Wishlist ❤️",
        checkout_title: "Checkout & Shipping 📦",
        shipping_address: "Shipping Address",
        lbl_name: "Full Name",
        lbl_email: "Email",
        lbl_phone: "Phone Number",
        lbl_address: "Delivery Address",
        lbl_city: "City",
        lbl_country: "Country",
        payment_method: "Payment Method",
        order_summary: "Order Summary",
        btn_confirm_order: "Confirm & Place Order",
        order_success_title: "Order Confirmed!",
        order_success_desc: "Thank you for supporting your favorite K-Pop artists through PHORS-ARI Store.",
        btn_continue_shopping: "Continue Shopping"
    },
    km: {
        nav_home: "ទំព័រដើម",
        nav_albums: "អាល់ប៊ុម",
        nav_artists: "សិល្បករ",
        nav_new: "ចេញថ្មីៗ",
        nav_bestsellers: "លក់ដាច់បំផុត",
        nav_photocards: "រូបថតតូច",
        nav_about: "អំពីយើង",
        hero_tag: "✨ ទំនិញ K-Pop ច្បាប់ដើម",
        hero_title: "អាល់ប៊ុម K-Pop ដែលអ្នកចូលចិត្ត នៅទីនេះទាំងអស់។",
        hero_subtitle: "ស្វែងរកអាល់ប៊ុមផ្លូវការ កែប្រែពិសេស អាល់ប៊ុមលីមីតធីត និងសិល្បករ K-pop ដែលអ្នកស្រឡាញ់។",
        btn_shop_albums: "ទិញអាល់ប៊ុម",
        btn_explore_new: "មើលអាល់ប៊ុមថ្មីៗ",
        feat_1_title: "ការវេចខ្ចប់មានសុវត្ថិភាព",
        feat_1_desc: "ការពារដោយ bubble wrap បន្ថែម និងប្រអប់រឹងមាំ។",
        feat_2_title: "ការដឹកជញ្ជូនរហ័ស",
        feat_2_desc: "សេវាកម្មដឹកជញ្ជូនរហ័សប្រកបដោយទំនុកចិត្ត។",
        feat_3_title: "របស់ពិត 100%",
        feat_3_desc: "រាប់បញ្ចូលក្នុងតារាង HANTEO & CIRCLE ដោយផ្ទាល់។",
        feat_4_title: "បង្កើតឡើងសម្រាប់អ្នកគាំទ្រ",
        feat_4_desc: "ថែមជូនរូបថត K-Pop ដោយឥតគិតថ្លៃរាល់ការទិញ។",
        artists_title: "សិល្បករល្បីៗ",
        artists_subtitle: "ស្វែងរកអាល់ប៊ុមផ្លូវការពីក្រុមដែលអ្នកចូលចិត្ត",
        promo_1_title: "🎁 ការបញ្ចុះតម្លៃចុងសប្តាហ៍",
        promo_1_desc: "ចុះតម្លៃរហូតដល់ 20% សម្រាប់អាល់ប៊ុមជ្រើសរើស!",
        btn_shop_sale: "ទិញឥឡូវនេះ",
        new_releases_title: "✨ អាល់ប៊ុមចេញថ្មីៗ",
        new_releases_subtitle: "អាល់ប៊ុមទើបចេញ និងការកក់ទុកមុន",
        catalog_title: "កាតាឡុកអាល់ប៊ុម",
        catalog_subtitle: "តម្រៀបតាមប្រភេទទំនិញ ក្រុម ឬសិល្បករ",
        cat_all: "អាល់ប៊ុមទាំងអស់",
        cat_boy: "ក្រុមបុរស",
        cat_girl: "ក្រុមនារី",
        cat_solo: "សិល្បករទោល",
        cat_limited: "កែប្រែមានកំណត់",
        sort_label: "តម្រៀបតាម:",
        sort_default: "ពិសេស",
        sort_newest: "ថ្មីបំផុត",
        sort_price_low: "តម្លៃ: ទាប ទៅ ខ្ពស់",
        sort_price_high: "តម្លៃ: ខ្ពស់ ទៅ ទាប",
        sort_popular: "ពេញនិយមបំផុត",
        bestsellers_title: "🔥 អាល់ប៊ុមលក់ដាច់បំផុត",
        bestsellers_subtitle: "អាល់ប៊ុមដែលទទួលបានការគាំទ្រខ្លាំងបំផុត",
        photocards_title: "🎴 រូបថតកាតប្រមូលផ្តុំ",
        photocards_subtitle: "រូបថតកាតផ្លូវការ និងកាតកម្រ",
        promo_2_title: "💜 ថែមជូនរូបថតកាតដោយសេរី",
        promo_2_desc: "ទទួលបានរូបថតកាត Holographic ពិសេសរាល់ការកក់អាល់ប៊ុម!",
        btn_claim_photocard: "ទទួលយកកាដូ",
        reviews_title: "⭐ ការវាយតម្លៃពីអ្នកគាំទ្រ",
        reviews_subtitle: "មតិត្រឡប់ពីសហគមន៍អ្នកគាំទ្រ K-Pop",
        about_tag: "អំពីហាងរបស់យើង",
        about_title: "បង្កើតឡើងដោយអ្នកគាំទ្រ K-Pop សម្រាប់អ្នកគាំទ្រ K-Pop",
        about_desc1: "PHORS-ARI Store គឺជាហាងទំនិញអនឡាញផ្លូវការដែលភ្ជាប់ទំនាក់ទំនងអ្នកគាំទ្រជុំវិញពិភពលោកជាមួយអាល់ប៊ុមដើម។",
        about_desc2: "យើងផ្តោតលើសុវត្ថិភាពនៃការវេចខ្ចប់ និងបទពិសោធន៍ទិញទំនិញដ៏ល្អបំផុត។",
        owner_title: "ព័ត៌មានម្ចាស់ហាង",
        footer_tagline: "កន្លែងសម្រាប់អាល់ប៊ុម K-Pop ផ្លូវការ រូបថតកាត និងទំនិញប្រមូលផ្តុំ។",
        footer_quick_links: "តំណភ្ជាប់រហ័ស",
        footer_customer_care: "សេវាអតិថិជន",
        footer_faq: "សំណួរញឹកញាប់",
        footer_shipping: "គោលការណ៍ដឹកជញ្ជូន",
        footer_returns: "ការផ្លាស់ប្តូរទំនិញ",
        footer_chart: "ព័ត៌មានតារាង Hanteo",
        footer_newsletter_title: "ចូលរួមជាមួយសហគមន៍ K-Pop 💜",
        footer_newsletter_desc: "ចុះឈ្មោះដើម្បីទទួលបានព័ត៌មានបញ្ចុះតម្លៃ និងអាល់ប៊ុមថ្មីៗ។",
        btn_subscribe: "ចុះឈ្មោះ",
        cart_title: "កន្ត្រកទំនិញ 🛒",
        cart_subtotal: "សរុបរង:",
        cart_shipping: "ការដឹកជញ្ជូន:",
        calculated_checkout: "គណនានៅពេលទូទាត់ប្រាក់",
        cart_total: "សរុបរួម:",
        btn_checkout: "បន្តទៅការទូទាត់",
        wishlist_title: "បញ្ជីប្រាថ្នារបស់ខ្ញុំ ❤️",
        checkout_title: "ការទូទាត់ប្រាក់ & ដឹកជញ្ជូន 📦",
        shipping_address: "អាសយដ្ឋានដឹកជញ្ជូន",
        lbl_name: "ឈ្មោះពេញ",
        lbl_email: "អ៊ីមែល",
        lbl_phone: "លេខទូរស័ព្ទ",
        lbl_address: "អាសយដ្ឋាន",
        lbl_city: "ទីក្រុង",
        lbl_country: "ប្រទេស",
        payment_method: "វិធីសាស្ត្រទូទាត់",
        order_summary: "សេចក្តីសង្ខេបនៃការបញ្ជាទិញ",
        btn_confirm_order: "បញ្ជាក់ការបញ្ជាទិញ",
        order_success_title: "ការបញ្ជាទិញជោគជ័យ!",
        order_success_desc: "សូមអរគុណសម្រាប់ការគាំទ្រសិល្បករ K-Pop តាមរយៈ PHORS-ARI Store។",
        btn_continue_shopping: "បន្តការទិញទំនិញ"
    }
};

// --- 3. STATE MANAGEMENT ---
let currentLang = localStorage.getItem('phors_lang') || 'en';
let currentTheme = localStorage.getItem('phors_theme') || 'dark';
let cart = JSON.parse(localStorage.getItem('phors_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('phors_wishlist')) || [];
let currentCategoryFilter = 'All';

// --- 4. INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initLanguage();
    renderArtists();
    renderNewReleases();
    renderCatalog();
    renderBestSellers();
    renderPhotocards();
    updateCartUI();
    updateWishlistUI();
    setupEventListeners();
});

// --- 5. THEME SWITCHER ---
function initTheme() {
    document.documentElement.setAttribute('data-theme', currentTheme);
    const themeIcon = document.querySelector('#theme-toggle i');
    if (themeIcon) {
        themeIcon.className = currentTheme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }
}

document.getElementById('theme-toggle').addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('phors_theme', currentTheme);
    initTheme();
    showToast(`Switched to ${currentTheme} mode!`);
});

// --- 6. LANGUAGE SWITCHER ---
function initLanguage() {
    document.documentElement.lang = currentLang;
    document.getElementById('lang-flag').textContent = currentLang === 'en' ? '🇬🇧' : '🇰🇭';
    document.getElementById('lang-code').textContent = currentLang.toUpperCase();

    // Translate text nodes
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (TRANSLATIONS[currentLang][key]) {
            el.textContent = TRANSLATIONS[currentLang][key];
        }
    });
}

document.getElementById('lang-toggle').addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'km' : 'en';
    localStorage.setItem('phors_lang', currentLang);
    initLanguage();
    showToast(currentLang === 'en' ? 'Switched to English' : 'បានប្តូរទៅជាភាសាខ្មែរ');
});

// --- 7. RENDER FUNCTIONS ---
function renderArtists() {
    const container = document.getElementById('artists-container');
    container.innerHTML = ARTISTS.map(a => `
        <div class="artist-card" onclick="filterByArtist('${a.name}')">
            <div class="artist-avatar-wrapper">
                <img src="${a.image}" class="artist-avatar" alt="${a.name}" loading="lazy">
            </div>
            <div class="artist-name">${a.name}</div>
            <div class="artist-albums-count">${a.albums} Albums</div>
        </div>
    `).join('');
}

function renderNewReleases() {
    const container = document.getElementById('new-releases-container');
    const newItems = PRODUCTS.filter(p => p.isNew);
    container.innerHTML = newItems.map(p => createProductCardHTML(p)).join('');
}

function renderCatalog() {
    const container = document.getElementById('catalog-container');
    let filtered = PRODUCTS;

    if (currentCategoryFilter !== 'All') {
        filtered = PRODUCTS.filter(p => p.category === currentCategoryFilter);
    }

    // Sort logic
    const sortVal = document.getElementById('sort-select').value;
    if (sortVal === 'price-low') filtered.sort((a, b) => a.price - b.price);
    if (sortVal === 'price-high') filtered.sort((a, b) => b.price - a.price);
    if (sortVal === 'popular') filtered.sort((a, b) => b.soldCount - a.soldCount);

    container.innerHTML = filtered.map(p => createProductCardHTML(p)).join('');
}

function renderBestSellers() {
    const container = document.getElementById('bestsellers-container');
    const bests = PRODUCTS.filter(p => p.isBestSeller);
    container.innerHTML = bests.map((p, idx) => `
        <div class="bestseller-card">
            <span class="rank-badge">0${idx + 1}</span>
            <img src="${p.image}" class="bestseller-img" alt="${p.album}">
            <div class="bestseller-details">
                <span class="product-artist">${p.artist}</span>
                <strong style="font-size:0.9rem;">${p.album}</strong>
                <span class="product-price" style="margin-top:4px;">$${p.price.toFixed(2)}</span>
            </div>
        </div>
    `).join('');
}

function renderPhotocards() {
    const container = document.getElementById('photocards-container');
    container.innerHTML = PHOTOCARDS.map(pc => `
        <div class="product-card">
            <div class="product-thumb-wrapper">
                <img src="${pc.image}" class="product-thumb" alt="${pc.member}">
                <span class="badge-tag">Photocard</span>
            </div>
            <div class="product-info">
                <span class="product-artist">${pc.group}</span>
                <h4 class="product-title">${pc.member} Selfie PC</h4>
                <div class="product-bottom">
                    <span class="product-price">$${pc.price.toFixed(2)}</span>
                    <button class="add-cart-icon-btn" onclick="addPhotocardToCart(${pc.id})"><i class="fa-solid fa-plus"></i></button>
                </div>
            </div>
        </div>
    `).join('');
}

function createProductCardHTML(p) {
    const isWish = wishlist.some(item => item.id === p.id);
    return `
        <div class="product-card">
            <div class="product-thumb-wrapper">
                ${p.isNew ? '<span class="badge-tag badge-new">NEW</span>' : ''}
                <img src="${p.image}" class="product-thumb" alt="${p.album}" loading="lazy">
                <button class="card-wishlist-btn ${isWish ? 'active' : ''}" onclick="toggleWishlist(${p.id})">
                    <i class="${isWish ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
                </button>
                <button class="quick-view-btn" onclick="openProductModal(${p.id})">Quick View</button>
            </div>
            <div class="product-info">
                <span class="product-artist">${p.artist}</span>
                <h3 class="product-title">${p.album}</h3>
                <span class="product-version">${p.version}</span>
                <div class="product-bottom">
                    <div>
                        <span class="product-price">$${p.price.toFixed(2)}</span>
                        ${p.originalPrice ? `<span class="original-price">$${p.originalPrice.toFixed(2)}</span>` : ''}
                    </div>
                    <button class="add-cart-icon-btn" onclick="addToCart(${p.id})" aria-label="Add to cart">
                        <i class="fa-solid fa-bag-shopping"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

// --- 8. SHOPPING CART SYSTEM ---
function addToCart(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    saveCart();
    updateCartUI();
    showToast(`Added "${product.album}" to cart! 🛒`);
}

function addPhotocardToCart(pcId) {
    const pc = PHOTOCARDS.find(p => p.id === pcId);
    if (!pc) return;

    const existing = cart.find(item => item.id === pc.id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ id: pc.id, artist: pc.group, album: `${pc.member} Photocard`, price: pc.price, image: pc.image, qty: 1 });
    }

    saveCart();
    updateCartUI();
    showToast(`Added ${pc.member} photocard to cart!`);
}

function saveCart() {
    localStorage.setItem('phors_cart', JSON.stringify(cart));
}

function updateCartUI() {
    const cartCount = document.getElementById('cart-count');
    const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
    cartCount.textContent = totalQty;

    const container = document.getElementById('cart-items-container');
    if (cart.length === 0) {
        container.innerHTML = `<p class="text-center" style="color:var(--text-muted); padding:40px 0;">Your cart is empty 🛍️</p>`;
    } else {
        container.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" class="cart-item-img" alt="${item.album}">
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.album}</div>
                    <div class="cart-item-version">${item.artist}</div>
                    <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
                    <div class="qty-controls">
                        <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
                        <span>${item.qty}</span>
                        <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button onclick="removeFromCart(${item.id})" style="color:var(--accent-pink);"><i class="fa-solid fa-trash"></i></button>
            </div>
        `).join('');
    }

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    document.getElementById('cart-subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('cart-total').textContent = `$${subtotal.toFixed(2)}`;
}

function updateQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== id);
    }
    saveCart();
    updateCartUI();
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
    updateCartUI();
}

// --- 9. WISHLIST SYSTEM ---
function toggleWishlist(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const idx = wishlist.findIndex(item => item.id === productId);
    if (idx > -1) {
        wishlist.splice(idx, 1);
        showToast(`Removed from Wishlist`);
    } else {
        wishlist.push(product);
        showToast(`Saved to Wishlist ❤️`);
    }

    localStorage.setItem('phors_wishlist', JSON.stringify(wishlist));
    updateWishlistUI();
    renderCatalog();
}

function updateWishlistUI() {
    document.getElementById('wishlist-count').textContent = wishlist.length;
    const container = document.getElementById('wishlist-items-container');

    if (wishlist.length === 0) {
        container.innerHTML = `<p class="text-center" style="color:var(--text-muted); padding:30px 0;">No items saved yet.</p>`;
    } else {
        container.innerHTML = wishlist.map(item => `
            <div class="cart-item">
                <img src="${item.image}" class="cart-item-img" alt="${item.album}">
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.album}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                </div>
                <button class="btn btn-primary" style="padding:4px 12px; font-size:0.75rem;" onclick="addToCart(${item.id})">Move to Cart</button>
            </div>
        `).join('');
    }
}

// --- 10. PRODUCT DETAIL MODAL ---
function openProductModal(id) {
    const p = PRODUCTS.find(prod => prod.id === id);
    if (!p) return;

    const modalContent = document.getElementById('product-modal-content');
    modalContent.innerHTML = `
        <div class="product-gallery">
            <div class="main-image-view">
                <img id="main-view-img" src="${p.image}" alt="${p.album}">
            </div>
            <div class="thumbnails-row">
                ${(p.thumbnails || [p.image]).map(img => `
                    <img src="${img}" class="thumb-img" onclick="document.getElementById('main-view-img').src='${img}'">
                `).join('')}
            </div>
        </div>
        <div>
            <span class="product-artist">${p.artist}</span>
            <h2 style="font-size:1.8rem; margin:6px 0;">${p.album}</h2>
            <p style="color:var(--text-muted); margin-bottom:12px;">${p.version}</p>
            <h3 style="font-size:1.5rem; color:var(--accent-pink); margin-bottom:16px;">$${p.price.toFixed(2)}</h3>
            
            <h4>Tracklist:</h4>
            <ul style="margin-bottom:16px; padding-left:20px; font-size:0.9rem; color:var(--text-secondary);">
                ${p.tracklist.map(t => `<li>${t}</li>`).join('')}
            </ul>
            
            <h4>Package Contents:</h4>
            <p style="font-size:0.85rem; color:var(--text-secondary); margin-bottom:24px;">${p.contents}</p>
            
            <div style="display:flex; gap:12px;">
                <button class="btn btn-primary" onclick="addToCart(${p.id})">Add to Cart 🛒</button>
                <button class="btn btn-outline" onclick="toggleWishlist(${p.id})">Wishlist ❤️</button>
            </div>
        </div>
    `;

    document.getElementById('product-modal-overlay').classList.add('active');
}

// --- 11. SEARCH SYSTEM ---
const searchInput = document.getElementById('search-input');
const searchDropdown = document.getElementById('search-suggestions');

searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    if (!query) {
        searchDropdown.classList.remove('active');
        return;
    }

    const matches = PRODUCTS.filter(p => p.artist.toLowerCase().includes(query) || p.album.toLowerCase().includes(query));
    if (matches.length > 0) {
        searchDropdown.innerHTML = matches.map(m => `
            <div class="search-item" onclick="openProductModal(${m.id})">
                <img src="${m.image}" alt="${m.album}">
                <div>
                    <strong>${m.album}</strong>
                    <div style="font-size:0.75rem; color:var(--text-muted);">${m.artist}</div>
                </div>
            </div>
        `).join('');
        searchDropdown.classList.add('active');
    } else {
        searchDropdown.innerHTML = `<div style="padding:10px; font-size:0.85rem; color:var(--text-muted);">No results found.</div>`;
        searchDropdown.classList.add('active');
    }
});

function filterByArtist(artistName) {
    document.getElementById('search-input').value = artistName;
    currentCategoryFilter = 'All';
    const container = document.getElementById('catalog-container');
    const filtered = PRODUCTS.filter(p => p.artist.toLowerCase() === artistName.toLowerCase());
    container.innerHTML = filtered.map(p => createProductCardHTML(p)).join('');
    document.getElementById('albums-section').scrollIntoView({ behavior: 'smooth' });
}

// --- 12. EVENT LISTENERS & MODAL HANDLERS ---
function setupEventListeners() {
    // Drawer Toggles
    document.getElementById('cart-btn').addEventListener('click', () => {
        document.getElementById('cart-drawer').classList.add('active');
        document.getElementById('cart-drawer-overlay').classList.add('active');
    });

    document.getElementById('close-cart').addEventListener('click', closeCart);
    document.getElementById('cart-drawer-overlay').addEventListener('click', closeCart);

    function closeCart() {
        document.getElementById('cart-drawer').classList.remove('active');
        document.getElementById('cart-drawer-overlay').classList.remove('active');
    }

    // Wishlist Modal
    document.getElementById('wishlist-btn').addEventListener('click', () => {
        document.getElementById('wishlist-modal-overlay').classList.add('active');
    });
    document.getElementById('close-wishlist').addEventListener('click', () => {
        document.getElementById('wishlist-modal-overlay').classList.remove('active');
    });

    // Close Product Modal
    document.getElementById('close-product-modal').addEventListener('click', () => {
        document.getElementById('product-modal-overlay').classList.remove('active');
    });

    // Category Filtering
    document.querySelectorAll('#category-chips .chip').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('#category-chips .chip').forEach(c => c.classList.remove('active'));
            e.target.classList.add('active');
            currentCategoryFilter = e.target.getAttribute('data-category');
            renderCatalog();
        });
    });

    // Sort Handler
    document.getElementById('sort-select').addEventListener('change', renderCatalog);

    // Checkout Flow
    document.getElementById('proceed-checkout-btn').addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('Your cart is empty!');
            return;
        }
        closeCart();
        setupCheckoutSummary();
        document.getElementById('checkout-modal-overlay').classList.add('active');
    });

    document.getElementById('close-checkout').addEventListener('click', () => {
        document.getElementById('checkout-modal-overlay').classList.remove('active');
    });

    // Checkout Form Submit
    document.getElementById('checkout-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('cust-name').value;
        const total = document.getElementById('co-total').textContent;

        document.getElementById('checkout-modal-overlay').classList.remove('active');

        // Show success
        const orderNum = 'PHORS-' + Math.floor(100000 + Math.random() * 900000);
        document.getElementById('order-success-details').innerHTML = `
            <p><strong>Order #:</strong> ${orderNum}</p>
            <p><strong>Customer:</strong> ${name}</p>
            <p><strong>Total Paid:</strong> ${total}</p>
            <p><strong>Est. Delivery:</strong> 3-5 Business Days</p>
        `;
        document.getElementById('order-success-modal-overlay').classList.add('active');

        // Clear Cart
        cart = [];
        saveCart();
        updateCartUI();
    });

    document.getElementById('close-success-btn').addEventListener('click', () => {
        document.getElementById('order-success-modal-overlay').classList.remove('active');
    });

    // Scroll-to-Top
    const scrollTopBtn = document.getElementById('scroll-top-btn');
    window.addEventListener('scroll', () => {
        // Scroll Progress
        const winScroll = document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        document.getElementById('scroll-progress').style.width = scrolled + '%';

        if (winScroll > 300) {
            scrollTopBtn.classList.add('active');
        } else {
            scrollTopBtn.classList.remove('active');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Copy Email Function
    document.getElementById('copy-email-btn').addEventListener('click', () => {
        const email = document.getElementById('owner-email').textContent;
        navigator.clipboard.writeText(email);
        showToast('Email address copied!');
    });
}

function setupCheckoutSummary() {
    const container = document.getElementById('checkout-summary-list');
    container.innerHTML = cart.map(i => `
        <div style="display:flex; justify-content:space-between; font-size:0.85rem; margin-bottom:6px;">
            <span>${i.album} (x${i.qty})</span>
            <span>$${(i.price * i.qty).toFixed(2)}</span>
        </div>
    `).join('');

    const sub = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const ship = 2.00;
    document.getElementById('co-subtotal').textContent = `$${sub.toFixed(2)}`;
    document.getElementById('co-shipping').textContent = `$${ship.toFixed(2)}`;
    document.getElementById('co-total').textContent = `$${(sub + ship).toFixed(2)}`;
}

// --- 13. TOAST SYSTEM ---
function showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}