// Product Dataset
const toysData = [
    {
        id: 1,
        name: "Magic Building Blocks",
        category: "building",
        description: "Enhance spatial thinking and creative structure design.",
        price: 19.99,
        originalPrice: 29.99,
        rating: 4.8,
        reviews: 124,
        badge: "Sale",
        image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=500&q=80",
        age: "3-8 Years",
        material: "Non-toxic ABS Plastic",
        size: "Standard Set (120 pcs)",
        isNew: false
    },
    {
        id: 2,
        name: "Super Racing Car",
        category: "cars",
        description: "High-speed remote controlled racing car with tough tires.",
        price: 24.99,
        originalPrice: 34.99,
        rating: 4.9,
        reviews: 98,
        badge: "Best Seller",
        image: "https://images.unsplash.com/photo-1594786948148-d301ebfe8365?auto=format&fit=crop&w=500&q=80",
        age: "5-12 Years",
        material: "Metal & Durable Resin",
        size: "1:18 Scale",
        isNew: true
    },
    {
        id: 3,
        name: "Cute Teddy Bear",
        category: "stuffed",
        description: "Super soft cuddly companion for bedtime and comforting hugs.",
        price: 15.99,
        originalPrice: 22.99,
        rating: 5.0,
        reviews: 215,
        badge: "Favorite",
        image: "https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=500&q=80",
        age: "All Ages",
        material: "Plush Cotton",
        size: "40cm Height",
        isNew: false
    },
    {
        id: 4,
        name: "Smart Robot Friend",
        category: "robots",
        description: "Interactive voice-controlled robot companion with LED expressions.",
        price: 39.99,
        originalPrice: 59.99,
        rating: 4.7,
        reviews: 84,
        badge: "Hot",
        image: "https://images.unsplash.com/photo-1546776310-eef45dd6d63c?auto=format&fit=crop&w=500&q=80",
        age: "6-12 Years",
        material: "Electronic & Eco-Plastic",
        size: "25cm Tall",
        isNew: true
    },
    {
        id: 5,
        name: "Color Puzzle Set",
        category: "puzzles",
        description: "Engaging wooden jigsaw puzzle to develop visual recognition.",
        price: 12.99,
        originalPrice: 18.99,
        rating: 4.6,
        reviews: 62,
        badge: "Sale",
        image: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=500&q=80",
        age: "2-5 Years",
        material: "Natural Wood",
        size: "30x20 cm Board",
        isNew: false
    },
    {
        id: 6,
        name: "Mini Kitchen Play Set",
        category: "pretend",
        description: "Realistic cooking play set equipped with mini pots and utensils.",
        price: 29.99,
        originalPrice: 39.99,
        rating: 4.9,
        reviews: 140,
        badge: "Favorite",
        image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=500&q=80",
        age: "3-7 Years",
        material: "Safe Child-Friendly Plastic",
        size: "Compact Tabletop",
        isNew: false
    },
    {
        id: 7,
        name: "Creative Art Box",
        category: "arts",
        description: "Complete watercolor and coloring kit for young Picassos.",
        price: 18.99,
        originalPrice: 25.00,
        rating: 4.8,
        reviews: 93,
        badge: "New",
        image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=500&q=80",
        age: "4+ Years",
        material: "Non-toxic Paints & Pastels",
        size: "64-Piece Art Set",
        isNew: true
    },
    {
        id: 8,
        name: "Dinosaur Adventure Set",
        category: "electronic",
        description: "Roaring walking dinosaur figure with realistic lights and audio.",
        price: 27.99,
        originalPrice: 35.99,
        rating: 4.7,
        reviews: 77,
        badge: "Sale",
        image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=500&q=80",
        age: "4-9 Years",
        material: "Rubber & Electronic Parts",
        size: "45cm Length",
        isNew: true
    }
];

// App State
let cart = JSON.parse(localStorage.getItem('toyland_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('toyland_wishlist')) || [];
let currentCategoryFilter = 'all';

// DOM Elements
const productGrid = document.getElementById('product-grid');
const newProductGrid = document.getElementById('new-product-grid');
const cartCount = document.getElementById('cart-count');
const wishlistCount = document.getElementById('wishlist-count');
const cartDrawer = document.getElementById('cart-drawer');
const cartToggleBtn = document.getElementById('cart-toggle-btn');
const closeCartBtn = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartSubtotal = document.getElementById('cart-subtotal');
const cartShipping = document.getElementById('cart-shipping');
const cartTotal = document.getElementById('cart-total');
const cartItemCountLabel = document.getElementById('cart-item-count');
const checkoutBtn = document.getElementById('checkout-btn');
const sortSelect = document.getElementById('sort-select');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const mobileMenu = document.getElementById('mobile-menu');
const hamburger = document.getElementById('hamburger');
const mobileClose = document.getElementById('mobile-close');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(toysData, productGrid);
    renderProducts(toysData.filter(t => t.isNew), newProductGrid);
    updateBadgeCounts();
    renderCartItems();
    initCountdown();
    setupEventListeners();
});

// Toast System
function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Render Products
function renderProducts(items, container) {
    if (!container) return;
    container.innerHTML = '';

    if (items.length === 0) {
        container.innerHTML = `<p style="grid-column: 1/-1; text-align:center; padding: 30px;">No toys found matching your criteria.</p>`;
        return;
    }

    items.forEach(toy => {
        const isWishlisted = wishlist.some(item => item.id === toy.id);
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-img-box" onclick="openProductModal(${toy.id})">
                <span class="badge-tag">${toy.badge}</span>
                <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="event.stopPropagation(); toggleWishlist(${toy.id})">
                    <i class="fa-${isWishlisted ? 'solid' : 'regular'} fa-heart"></i>
                </button>
                <img src="${toy.image}" alt="${toy.name}">
            </div>
            <div class="product-info">
                <h3 class="product-name" onclick="openProductModal(${toy.id})">${toy.name}</h3>
                <p class="product-desc">${toy.description}</p>
                <div class="product-rating">
                    ⭐ ${toy.rating} <span>(${toy.reviews})</span>
                </div>
                <div class="product-pricing">
                    <span class="current-price">$${toy.price.toFixed(2)}</span>
                    <span class="original-price">$${toy.originalPrice.toFixed(2)}</span>
                </div>
                <div class="product-actions">
                    <button class="btn btn-secondary" onclick="addToCart(${toy.id})">Add to Cart</button>
                    <button class="btn btn-primary" onclick="buyNow(${toy.id})">Buy Now</button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// Cart Logic
function addToCart(id) {
    const toy = toysData.find(t => t.id === id);
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...toy, quantity: 1 });
    }
    saveAndRefreshCart();
    showToast(`Added ${toy.name} to cart!`, 'success');
}

function updateQuantity(id, change) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
    }
    saveAndRefreshCart();
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    saveAndRefreshCart();
    showToast('Item removed from cart.');
}

function saveAndRefreshCart() {
    localStorage.setItem('toyland_cart', JSON.stringify(cart));
    renderCartItems();
    updateBadgeCounts();
}

function renderCartItems() {
    cartItemsContainer.innerHTML = '';
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p style="text-align: center; color: var(--gray-dark); margin-top: 40px;">Your cart is empty.</p>`;
        cartSubtotal.textContent = '$0.00';
        cartTotal.textContent = '$5.00';
        cartItemCountLabel.textContent = '0';
        return;
    }

    let subtotal = 0;
    let totalItems = 0;

    cart.forEach(item => {
        subtotal += item.price * item.quantity;
        totalItems += item.quantity;

        const cartItemEl = document.createElement('div');
        cartItemEl.className = 'cart-item';
        cartItemEl.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="quantity-controls">
                    <button onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})"><i class="fa-solid fa-trash"></i></button>
        `;
        cartItemsContainer.appendChild(cartItemEl);
    });

    const shipping = subtotal > 50 || subtotal === 0 ? 0 : 5.00;
    const finalTotal = subtotal + shipping;

    cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    cartShipping.textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
    cartTotal.textContent = `$${finalTotal.toFixed(2)}`;
    cartItemCountLabel.textContent = totalItems;
}

// Wishlist Logic
function toggleWishlist(id) {
    const toy = toysData.find(t => t.id === id);
    const index = wishlist.findIndex(item => item.id === id);

    if (index > -1) {
        wishlist.splice(index, 1);
        showToast(`Removed ${toy.name} from wishlist.`);
    } else {
        wishlist.push(toy);
        showToast(`Added ${toy.name} to wishlist!`, 'success');
    }

    localStorage.setItem('toyland_wishlist', JSON.stringify(wishlist));
    updateBadgeCounts();
    renderProducts(toysData, productGrid);
    renderProducts(toysData.filter(t => t.isNew), newProductGrid);
}

function updateBadgeCounts() {
    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    wishlistCount.textContent = wishlist.length;
}

// Buy Now Shortcut
function buyNow(id) {
    addToCart(id);
    cartDrawer.classList.add('active');
}

// Product Details Modal
function openProductModal(id) {
    const toy = toysData.find(t => t.id === id);
    const modal = document.getElementById('product-modal');
    const detailsContainer = document.getElementById('modal-product-details');

    detailsContainer.innerHTML = `
        <div class="modal-product-layout">
            <div class="modal-img-col">
                <img src="${toy.image}" alt="${toy.name}">
            </div>
            <div class="modal-info-col">
                <span class="badge-tag" style="position:relative; top:0; left:0; display:inline-block; margin-bottom:10px;">${toy.badge}</span>
                <h2>${toy.name}</h2>
                <div class="product-rating">⭐ ${toy.rating} <span>(${toy.reviews} customer reviews)</span></div>
                <div class="product-pricing" style="margin-top: 10px;">
                    <span class="current-price">$${toy.price.toFixed(2)}</span>
                    <span class="original-price">$${toy.originalPrice.toFixed(2)}</span>
                </div>
                <p style="margin: 15px 0; color: var(--gray-dark);">${toy.description}</p>
                <ul style="font-size: 14px; margin-bottom: 20px; display: flex; flex-direction: column; gap: 5px;">
                    <li><strong>Age Group:</strong> ${toy.age}</li>
                    <li><strong>Materials:</strong> ${toy.material}</li>
                    <li><strong>Size:</strong> ${toy.size}</li>
                    <li><strong>Delivery:</strong> Ships within 24 hours</li>
                </ul>
                <div class="product-actions">
                    <button class="btn btn-secondary" onclick="addToCart(${toy.id}); closeModal();">Add to Cart</button>
                    <button class="btn btn-primary" onclick="buyNow(${toy.id}); closeModal();">Buy Now</button>
                </div>
            </div>
        </div>
    `;
    modal.classList.add('active');
}

function closeModal() {
    document.getElementById('product-modal').classList.remove('active');
}

// Countdown Timer Setup
function initCountdown() {
    let timeInSeconds = 2 * 24 * 60 * 60 + 14 * 60 * 60 + 35 * 60;
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minsEl = document.getElementById('mins');
    const secsEl = document.getElementById('secs');

    setInterval(() => {
        if (timeInSeconds <= 0) return;
        timeInSeconds--;

        const d = Math.floor(timeInSeconds / (3600 * 24));
        const h = Math.floor((timeInSeconds % (3600 * 24)) / 3600);
        const m = Math.floor((timeInSeconds % 3600) / 60);
        const s = timeInSeconds % 60;

        if (daysEl) daysEl.textContent = String(d).padStart(2, '0');
        if (hoursEl) hoursEl.textContent = String(h).padStart(2, '0');
        if (minsEl) minsEl.textContent = String(m).padStart(2, '0');
        if (secsEl) secsEl.textContent = String(s).padStart(2, '0');
    }, 1000);
}

// Event Listeners Setup
function setupEventListeners() {
    // Cart Drawer Toggles
    cartToggleBtn.addEventListener('click', (e) => {
        e.preventDefault();
        cartDrawer.classList.add('active');
    });
    closeCartBtn.addEventListener('click', () => cartDrawer.classList.remove('active'));

    // Mobile Menu Toggles
    hamburger.addEventListener('click', () => mobileMenu.classList.add('active'));
    mobileClose.addEventListener('click', () => mobileMenu.classList.remove('active'));
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => mobileMenu.classList.remove('active'));
    });

    // Close Modals via X or Backdrop
    document.getElementById('close-modal').addEventListener('click', closeModal);
    document.getElementById('product-modal').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeModal();
    });

    // Checkout Drawer/Modal handling
    const checkoutModal = document.getElementById('checkout-modal');
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('Your cart is empty!', 'error');
            return;
        }
        cartDrawer.classList.remove('active');
        checkoutModal.classList.add('active');
    });
    document.getElementById('close-checkout-modal').addEventListener('click', () => {
        checkoutModal.classList.remove('active');
    });

    // Handle Checkout Form Submission
    document.getElementById('checkout-form').addEventListener('submit', (e) => {
        e.preventDefault();
        checkoutModal.classList.remove('active');
        cart = [];
        saveAndRefreshCart();
        showToast('🎉 Order placed successfully! Thank you for shopping with TOYLAND.', 'success');
    });

    // Newsletter Submission
    document.getElementById('newsletter-form').addEventListener('submit', (e) => {
        e.preventDefault();
        e.target.reset();
        showToast('🎉 Subscribed successfully! Check your inbox for your 10% off code.', 'success');
    });

    // Category Filtering
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const cat = card.getAttribute('data-category');
            currentCategoryFilter = cat;
            const filtered = toysData.filter(t => t.category === cat);
            renderProducts(filtered, productGrid);
            document.getElementById('best-sellers').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Sorting functionality
    sortSelect.addEventListener('change', (e) => {
        let val = e.target.value;
        let sorted = [...toysData];
        if (val === 'low-high') sorted.sort((a, b) => a.price - b.price);
        else if (val === 'high-low') sorted.sort((a, b) => b.price - a.price);
        else if (val === 'rating') sorted.sort((a, b) => b.rating - a.rating);
        else if (val === 'newest') sorted.sort((a, b) => b.isNew === a.isNew ? 0 : a.isNew ? -1 : 1);
        renderProducts(sorted, productGrid);
    });

    // Search functionality
    const performSearch = () => {
        const query = searchInput.value.toLowerCase().trim();
        if (!query) {
            renderProducts(toysData, productGrid);
            return;
        }
        const results = toysData.filter(t => t.name.toLowerCase().includes(query) || t.description.toLowerCase().includes(query));
        renderProducts(results, productGrid);
        document.getElementById('best-sellers').scrollIntoView({ behavior: 'smooth' });
    };

    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') performSearch();
    });
}