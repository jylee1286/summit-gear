// ===== PRODUCT DATA =====
const products = [
    {
        id: 1,
        title: "Alpine Pro Tent",
        category: "tents",
        price: 449,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Crect fill='%23F0EBE3' width='400' height='400'/%3E%3Cpath fill='%231A3A52' d='M100 300 L200 100 L300 300 Z'/%3E%3Cpath fill='%23D4631D' opacity='0.7' d='M150 300 L200 180 L250 300 Z'/%3E%3C/svg%3E",
        badge: "Bestseller",
        description: "4-season tent engineered for extreme conditions. Double-wall construction with reinforced poles."
    },
    {
        id: 2,
        title: "Summit 65L Backpack",
        category: "backpacks",
        price: 289,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Crect fill='%23F0EBE3' width='400' height='400'/%3E%3Crect fill='%231A3A52' x='120' y='80' width='160' height='240' rx='15'/%3E%3Crect fill='%23D4631D' x='140' y='100' width='120' height='40' rx='5'/%3E%3C/svg%3E",
        badge: null,
        description: "Premium backpack with adjustable torso, ventilated back panel, and integrated rain cover."
    },
    {
        id: 3,
        title: "Down Sleeping Bag -20°F",
        category: "sleeping",
        price: 379,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Crect fill='%23F0EBE3' width='400' height='400'/%3E%3Cellipse fill='%23D4631D' cx='200' cy='200' rx='140' ry='180'/%3E%3Cellipse fill='%231A3A52' opacity='0.3' cx='200' cy='200' rx='100' ry='140'/%3E%3C/svg%3E",
        badge: "New",
        description: "800-fill down insulation rated to -20°F. Mummy-style with draft collar and hood."
    },
    {
        id: 4,
        title: "Trail Runner Jacket",
        category: "apparel",
        price: 189,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Crect fill='%23F0EBE3' width='400' height='400'/%3E%3Cpath fill='%231A3A52' d='M150 100 Q200 120 250 100 L260 300 Q200 320 140 300 Z'/%3E%3Crect fill='%23D4631D' x='180' y='150' width='40' height='100' rx='5'/%3E%3C/svg%3E",
        badge: null,
        description: "Waterproof breathable shell with pit zips and adjustable hood. 3-layer Gore-Tex."
    },
    {
        id: 5,
        title: "Expedition Base Camp",
        category: "tents",
        price: 849,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Crect fill='%23F0EBE3' width='400' height='400'/%3E%3Cpath fill='%231A3A52' d='M80 280 L200 80 L320 280 Z'/%3E%3Crect fill='%23D4631D' opacity='0.8' x='140' y='220' width='120' height='60'/%3E%3C/svg%3E",
        badge: "Pro",
        description: "6-person expedition tent with vestibule. Built for harsh mountain conditions."
    },
    {
        id: 6,
        title: "Daypack 25L",
        category: "backpacks",
        price: 129,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Crect fill='%23F0EBE3' width='400' height='400'/%3E%3Crect fill='%23D4631D' x='130' y='100' width='140' height='200' rx='12'/%3E%3Crect fill='%231A3A52' x='150' y='120' width='100' height='30' rx='5'/%3E%3C/svg%3E",
        badge: null,
        description: "Lightweight daypack perfect for short hikes. Hydration compatible with multiple pockets."
    },
    {
        id: 7,
        title: "Ultralight Sleeping Pad",
        category: "sleeping",
        price: 149,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Crect fill='%23F0EBE3' width='400' height='400'/%3E%3Crect fill='%231A3A52' x='80' y='150' width='240' height='100' rx='8'/%3E%3Cline x1='120' y1='150' x2='120' y2='250' stroke='%23D4631D' stroke-width='2'/%3E%3C/svg%3E",
        badge: null,
        description: "R-value 4.5 insulated pad. Packs down to 10x4 inches. Self-inflating design."
    },
    {
        id: 8,
        title: "Mountain Pants",
        category: "apparel",
        price: 159,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Crect fill='%23F0EBE3' width='400' height='400'/%3E%3Cpath fill='%231A3A52' d='M140 100 L180 100 L170 300 L130 300 Z'/%3E%3Cpath fill='%231A3A52' d='M220 100 L260 100 L270 300 L230 300 Z'/%3E%3C/svg%3E",
        badge: null,
        description: "Technical softshell pants with articulated knees and reinforced cuffs."
    },
    {
        id: 9,
        title: "Solo Bivy Shelter",
        category: "tents",
        price: 219,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Crect fill='%23F0EBE3' width='400' height='400'/%3E%3Cellipse fill='%23D4631D' cx='200' cy='220' rx='150' ry='80'/%3E%3Cpath fill='%231A3A52' opacity='0.5' d='M100 220 Q200 160 300 220'/%3E%3C/svg%3E",
        badge: null,
        description: "Minimalist bivy sack for ultralight adventures. Waterproof and breathable."
    }
];

// ===== STATE =====
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentFilter = 'all';
let currentProduct = null;

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
    setupEventListeners();
});

// ===== RENDER PRODUCTS =====
function renderProducts(filter = 'all') {
    const grid = document.getElementById('productsGrid');
    const filteredProducts = filter === 'all' 
        ? products 
        : products.filter(p => p.category === filter);
    
    grid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image-wrapper">
                <img src="${product.image}" alt="${product.title}" class="product-image">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-title">${product.title}</h3>
                <div class="product-rating">
                    <div class="stars">★★★★★</div>
                    <span class="review-count">(${Math.floor(Math.random() * 200 + 50)} reviews)</span>
                </div>
                <div class="product-price">$${product.price}</div>
            </div>
        </div>
    `).join('');
    
    // Add click listeners
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', () => {
            const productId = parseInt(card.dataset.id);
            openProductModal(productId);
        });
    });
}

// ===== CATEGORY FILTER =====
function setupEventListeners() {
    // Category pills
    document.querySelectorAll('.pill').forEach(pill => {
        pill.addEventListener('click', () => {
            document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            const category = pill.dataset.category;
            renderProducts(category);
        });
    });
    
    // Modal close
    document.querySelector('.modal-overlay').addEventListener('click', closeProductModal);
    document.querySelector('.modal-close').addEventListener('click', closeProductModal);
    
    // Add to cart from modal
    document.getElementById('addToCartBtn').addEventListener('click', () => {
        if (currentProduct) {
            addToCart(currentProduct);
            closeProductModal();
        }
    });
    
    // Cart toggle
    document.querySelector('.cart-toggle').addEventListener('click', toggleCart);
    document.querySelector('.cart-close').addEventListener('click', toggleCart);
    document.getElementById('cartOverlay').addEventListener('click', toggleCart);
    
    // Size/color selection in modal
    document.querySelectorAll('.size-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
    
    document.querySelectorAll('.color-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}

// ===== PRODUCT MODAL =====
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    currentProduct = product;
    
    document.getElementById('modalImage').src = product.image;
    document.getElementById('modalTitle').textContent = product.title;
    document.getElementById('modalPrice').textContent = `$${product.price}`;
    document.getElementById('modalDescription').textContent = product.description;
    
    document.getElementById('productModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProductModal() {
    document.getElementById('productModal').classList.remove('active');
    document.body.style.overflow = '';
    currentProduct = null;
}

// ===== CART FUNCTIONS =====
function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1,
            size: 'M',
            color: 'Navy'
        });
    }
    
    saveCart();
    updateCartUI();
    showCartSidebar();
    
    // Animate cart icon
    const cartIcon = document.querySelector('.cart-toggle');
    cartIcon.style.transform = 'scale(1.2)';
    setTimeout(() => {
        cartIcon.style.transform = 'scale(1)';
    }, 200);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
        updateCartUI();
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartUI() {
    // Update cart count badge
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelector('.cart-count').textContent = totalItems || '';
    
    // Update cart sidebar
    const cartItemsContainer = document.getElementById('cartItems');
    const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="cart-empty">
                <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                    <circle cx="40" cy="40" r="38" stroke="#E0E0E0" stroke-width="2"/>
                    <path d="M25 30H28L33 55H50L55 35H35" stroke="#E0E0E0" stroke-width="2" stroke-linecap="round"/>
                </svg>
                <p>Your cart is empty</p>
            </div>
        `;
        document.querySelector('.cart-footer button').disabled = true;
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.title}">
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-meta">${item.size} · ${item.color}</div>
                    <div class="cart-item-footer">
                        <div class="cart-item-quantity">
                            <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                            <span>${item.quantity}</span>
                            <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        </div>
                        <div class="cart-item-price">$${item.price * item.quantity}</div>
                    </div>
                </div>
            </div>
        `).join('');
        document.querySelector('.cart-footer button').disabled = false;
    }
    
    document.querySelector('.cart-total').textContent = `$${cartTotal.toFixed(2)}`;
}

function toggleCart() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');
    
    sidebar.classList.toggle('active');
    overlay.classList.toggle('active');
    
    if (sidebar.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

function showCartSidebar() {
    document.getElementById('cartSidebar').classList.add('active');
    document.getElementById('cartOverlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#' || !href) return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeProductModal();
        if (document.getElementById('cartSidebar').classList.contains('active')) {
            toggleCart();
        }
    }
});

// ===== PARALLAX HERO =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.3}px)`;
        hero.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
    }
});

// ===== PRODUCT CARDS STAGGER REVEAL =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 80);
            cardObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe products when rendered
function observeProducts() {
    document.querySelectorAll('.product-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(40px)';
        card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        cardObserver.observe(card);
    });
}

// Call after rendering
const originalRender = renderProducts;
renderProducts = function(filter) {
    originalRender(filter);
    setTimeout(observeProducts, 50);
};

// ===== CONSOLE BRANDING =====
console.log('%c SUMMIT GEAR ', 'background: #1A3A52; color: white; font-size: 16px; padding: 10px; font-weight: bold;');
console.log('Built for the wild 🏔️');
