// ===== STORE DATABASE =====
const stores = [
    // Retail
    {
        id: 1,
        name: "Fashion Forward",
        category: "Retail",
        icon: "👗",
        location: "North Wing, Level 1, Store 101",
        coordinates: { x: 200, y: 150 },
        hours: "10:00 AM - 9:00 PM",
        phone: "(555) 123-1001",
        description: "Contemporary clothing and accessories for men and women.",
        specialty: "Designer fashion and trendy outfits"
    },
    {
        id: 2,
        name: "Tech Hub",
        category: "Retail",
        icon: "💻",
        location: "North Wing, Level 1, Store 105",
        coordinates: { x: 350, y: 180 },
        hours: "10:00 AM - 9:30 PM",
        phone: "(555) 123-1002",
        description: "Latest electronics, gadgets, and tech accessories.",
        specialty: "Smartphones, laptops, and smart home devices"
    },
    {
        id: 3,
        name: "Beauty & Wellness",
        category: "Retail",
        icon: "💄",
        location: "North Wing, Level 1, Store 108",
        coordinates: { x: 500, y: 160 },
        hours: "10:00 AM - 9:00 PM",
        phone: "(555) 123-1003",
        description: "Premium cosmetics, skincare, and wellness products.",
        specialty: "Luxury brands and organic beauty products"
    },
    {
        id: 4,
        name: "SportZone",
        category: "Retail",
        icon: "⚽",
        location: "North Wing, Level 1, Store 112",
        coordinates: { x: 650, y: 170 },
        hours: "10:00 AM - 10:00 PM",
        phone: "(555) 123-1004",
        description: "Athletic wear, equipment, and fitness accessories.",
        specialty: "Running shoes, sportswear, and gym equipment"
    },
    {
        id: 5,
        name: "Bookworm Paradise",
        category: "Retail",
        icon: "📚",
        location: "South Wing, Level 1, Store 201",
        coordinates: { x: 200, y: 350 },
        hours: "9:00 AM - 8:00 PM",
        phone: "(555) 123-1005",
        description: "New releases, bestsellers, and rare books.",
        specialty: "Fiction, non-fiction, and children's books"
    },
    {
        id: 6,
        name: "Home Essentials",
        category: "Retail",
        icon: "🏠",
        location: "South Wing, Level 1, Store 205",
        coordinates: { x: 350, y: 380 },
        hours: "10:00 AM - 9:00 PM",
        phone: "(555) 123-1006",
        description: "Furniture, decor, and household items.",
        specialty: "Modern furniture and home accessories"
    },

    // Dining
    {
        id: 7,
        name: "Pizza Palace",
        category: "Dining",
        icon: "🍕",
        location: "Food Court, Level 1",
        coordinates: { x: 500, y: 300 },
        hours: "11:00 AM - 10:00 PM",
        phone: "(555) 555-1001",
        description: "Authentic Italian pizza and pasta.",
        specialty: "Handmade dough and traditional recipes"
    },
    {
        id: 8,
        name: "Burger Bliss",
        category: "Dining",
        icon: "🍔",
        location: "Food Court, Level 1",
        coordinates: { x: 550, y: 340 },
        hours: "10:30 AM - 10:00 PM",
        phone: "(555) 555-1002",
        description: "Premium burgers and hand-cut fries.",
        specialty: "Gourmet burgers with fresh ingredients"
    },
    {
        id: 9,
        name: "Sushi Sensation",
        category: "Dining",
        icon: "🍣",
        location: "Level 2, Dining Area",
        coordinates: { x: 700, y: 280 },
        hours: "11:00 AM - 9:30 PM",
        phone: "(555) 555-1003",
        description: "Fresh sushi rolls and Japanese cuisine.",
        specialty: "Authentic sushi prepared by expert chefs"
    },
    {
        id: 10,
        name: "Taco Fiesta",
        category: "Dining",
        icon: "🌮",
        location: "Food Court, Level 1",
        coordinates: { x: 600, y: 310 },
        hours: "10:00 AM - 10:00 PM",
        phone: "(555) 555-1004",
        description: "Traditional Mexican street food.",
        specialty: "Authentic tacos and fresh ingredients"
    },
    {
        id: 11,
        name: "Café Aroma",
        category: "Dining",
        icon: "☕",
        location: "Level 1, Central Area",
        coordinates: { x: 450, y: 450 },
        hours: "7:00 AM - 9:00 PM",
        phone: "(555) 555-1005",
        description: "Specialty coffee and pastries.",
        specialty: "Artisan coffee and homemade baked goods"
    },

    // Entertainment
    {
        id: 12,
        name: "Cineplex Deluxe",
        category: "Entertainment",
        icon: "🎬",
        location: "Level 2, North Wing",
        coordinates: { x: 200, y: 500 },
        hours: "10:00 AM - Midnight",
        phone: "(555) 888-1001",
        description: "Movie theater with premium seating.",
        specialty: "IMAX and 3D screenings"
    },
    {
        id: 13,
        name: "Game Arena",
        category: "Entertainment",
        icon: "🎮",
        location: "Level 2, Entertainment Wing",
        coordinates: { x: 400, y: 550 },
        hours: "10:00 AM - 11:00 PM",
        phone: "(555) 888-1002",
        description: "Video gaming and virtual reality experiences.",
        specialty: "Latest VR games and arcade machines"
    },
    {
        id: 14,
        name: "Family Fun Zone",
        category: "Entertainment",
        icon: "🎪",
        location: "Level 1, South Wing",
        coordinates: { x: 700, y: 450 },
        hours: "10:00 AM - 8:00 PM",
        phone: "(555) 888-1003",
        description: "Indoor activities and entertainment for families.",
        specialty: "Bowling, mini golf, and arcade games"
    },

    // Services
    {
        id: 15,
        name: "Hair Studio Pro",
        category: "Services",
        icon: "💇",
        location: "Level 2, South Wing",
        coordinates: { x: 300, y: 600 },
        hours: "10:00 AM - 8:00 PM",
        phone: "(555) 777-1001",
        description: "Professional hair cutting and styling.",
        specialty: "Advanced treatments and color services"
    },
    {
        id: 16,
        name: "Wellness Spa",
        category: "Services",
        icon: "🧖",
        location: "Level 2, Services Wing",
        coordinates: { x: 500, y: 620 },
        hours: "10:00 AM - 9:00 PM",
        phone: "(555) 777-1002",
        description: "Massage and spa treatments.",
        specialty: "Relaxation and therapeutic services"
    },
    {
        id: 17,
        name: "Phone Repair Center",
        category: "Services",
        icon: "📱",
        location: "Level 1, North Wing",
        coordinates: { x: 150, y: 250 },
        hours: "10:00 AM - 8:00 PM",
        phone: "(555) 777-1003",
        description: "Mobile phone repair and accessories.",
        specialty: "Screen repair and battery replacement"
    },
    {
        id: 18,
        name: "Travel Agency",
        category: "Services",
        icon: "✈️",
        location: "Level 1, Central",
        coordinates: { x: 500, y: 200 },
        hours: "10:00 AM - 6:00 PM",
        phone: "(555) 777-1004",
        description: "Travel planning and booking services.",
        specialty: "Vacation packages and flight bookings"
    },
];

const categories = [
    { name: "Retail", icon: "🛍️" },
    { name: "Dining", icon: "🍽️" },
    { name: "Entertainment", icon: "🎉" },
    { name: "Services", icon: "🔧" }
];

// ===== STATE MANAGEMENT =====
const app = {
    currentView: 'home',
    currentCategory: null,
    selectedStore: null,
    filteredStores: [...stores]
};

// ===== DOM ELEMENTS =====
const views = {
    home: document.getElementById('homeView'),
    directory: document.getElementById('directoryView'),
    map: document.getElementById('mapView'),
    search: document.getElementById('searchView'),
    category: document.getElementById('categoryView'),
    details: document.getElementById('detailsView')
};

const buttons = {
    home: document.getElementById('homeBtn'),
    browse: document.getElementById('browseBtn'),
    map: document.getElementById('mapBtn'),
    search: document.getElementById('searchBtn'),
    category: document.getElementById('categoryBtn')
};

// ===== VIEW MANAGEMENT =====
function switchView(viewName) {
    // Hide all views
    Object.values(views).forEach(view => view.classList.remove('active'));

    // Show target view
    if (views[viewName]) {
        views[viewName].classList.add('active');
        app.currentView = viewName;

        // Show/hide home button
        buttons.home.classList.toggle('visible', viewName !== 'home');
    }
}

// ===== EVENT LISTENERS =====
buttons.home.addEventListener('click', () => {
    switchView('home');
    app.currentCategory = null;
    app.selectedStore = null;
});

buttons.browse.addEventListener('click', () => {
    switchView('directory');
    renderDirectory();
});

buttons.map.addEventListener('click', () => {
    switchView('map');
    renderMap();
});

buttons.search.addEventListener('click', () => {
    switchView('search');
    document.getElementById('searchInput').focus();
});

buttons.category.addEventListener('click', () => {
    switchView('category');
    renderCategories();
});

// ===== DIRECTORY VIEW =====
function renderDirectory() {
    const directoryList = document.getElementById('directoryList');
    const searchInput = document.getElementById('directorySearch');

    const displayStores = app.filteredStores.length > 0 ? app.filteredStores : stores;

    if (displayStores.length === 0) {
        directoryList.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <div class="empty-state-icon">📭</div>
                <div class="empty-state-text">No stores found</div>
                <div class="empty-state-subtext">Try adjusting your search</div>
            </div>
        `;
        return;
    }

    directoryList.innerHTML = displayStores.map(store => createStoreCard(store)).join('');
    addCardListeners(directoryList);

    // Directory search filter
    searchInput.value = '';
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const cards = directoryList.querySelectorAll('.store-card');
        cards.forEach(card => {
            const text = card.textContent.toLowerCase();
            card.style.display = text.includes(query) ? '' : 'none';
        });
    });
}

function createStoreCard(store) {
    return `
        <div class="store-card" data-store-id="${store.id}">
            <div class="store-card-header">
                <div class="store-card-icon">${store.icon}</div>
                <div>
                    <div class="store-card-title">${store.name}</div>
                    <div class="store-card-category">${store.category}</div>
                </div>
            </div>
            <div class="store-card-content">
                <div class="store-card-location">📍 ${store.location}</div>
                <div class="store-card-hours">🕐 ${store.hours}</div>
                <div class="store-card-action">
                    <button class="view-details-btn">View Details</button>
                </div>
            </div>
        </div>
    `;
}

function addCardListeners(container) {
    container.querySelectorAll('.store-card').forEach(card => {
        card.addEventListener('click', () => {
            const storeId = parseInt(card.dataset.storeId);
            const store = stores.find(s => s.id === storeId);
            if (store) {
                showStoreDetails(store);
            }
        });
    });
}

// ===== MAP VIEW =====
function renderMap() {
    const storeMarkers = document.getElementById('storeMarkers');
    storeMarkers.innerHTML = '';

    const categoryColors = {
        'Retail': '#00b7af',
        'Dining': '#ff6b6b',
        'Entertainment': '#4ecdc4',
        'Services': '#ffd93d'
    };

    stores.forEach(store => {
        const color = categoryColors[store.category] || '#00b7af';
        const marker = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        marker.setAttribute('class', 'store-marker');
        marker.setAttribute('data-store-id', store.id);

        marker.innerHTML = `
            <circle cx="${store.coordinates.x}" cy="${store.coordinates.y}" r="10" fill="${color}" stroke="white" stroke-width="2"/>
            <text x="${store.coordinates.x}" y="${store.coordinates.y + 25}" text-anchor="middle">${store.icon}</text>
        `;

        marker.addEventListener('click', () => {
            showStoreDetails(store);
        });

        storeMarkers.appendChild(marker);
    });
}

// ===== SEARCH VIEW =====
document.getElementById('searchInput')?.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    const searchResults = document.getElementById('searchResults');

    if (query.length === 0) {
        searchResults.innerHTML = '';
        return;
    }

    const results = stores.filter(store =>
        store.name.toLowerCase().includes(query) ||
        store.category.toLowerCase().includes(query) ||
        store.specialty.toLowerCase().includes(query)
    );

    if (results.length === 0) {
        searchResults.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <div class="empty-state-icon">🔍</div>
                <div class="empty-state-text">No results found</div>
                <div class="empty-state-subtext">Try different search terms</div>
            </div>
        `;
        return;
    }

    searchResults.innerHTML = results.map(store => createStoreCard(store)).join('');
    addCardListeners(searchResults);
});

// ===== CATEGORY VIEW =====
function renderCategories() {
    const categoryGrid = document.getElementById('categoryGrid');
    categoryGrid.innerHTML = categories.map(cat => `
        <button class="category-btn" data-category="${cat.name}">
            <span class="category-icon">${cat.icon}</span>
            <span>${cat.name}</span>
        </button>
    `).join('');

    categoryGrid.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const categoryName = btn.dataset.category;
            app.currentCategory = categoryName;
            app.filteredStores = stores.filter(s => s.category === categoryName);
            switchView('directory');
            renderDirectory();
        });
    });
}

// ===== STORE DETAILS VIEW =====
function showStoreDetails(store) {
    app.selectedStore = store;
    switchView('details');

    const detailsContainer = document.getElementById('storeDetails');
    const categoryColors = {
        'Retail': '#00b7af',
        'Dining': '#ff6b6b',
        'Entertainment': '#4ecdc4',
        'Services': '#ffd93d'
    };
    const bgColor = categoryColors[store.category] || '#00b7af';

    detailsContainer.innerHTML = `
        <div class="details-header">
            <div class="details-icon">${store.icon}</div>
            <div class="details-title-section">
                <div class="details-category">${store.category}</div>
                <h2>${store.name}</h2>
            </div>
        </div>

        <div class="details-info">
            <div class="detail-row">
                <div class="detail-icon">📍</div>
                <div class="detail-content">
                    <div class="detail-label">Location</div>
                    <div class="detail-value">${store.location}</div>
                </div>
            </div>

            <div class="detail-row">
                <div class="detail-icon">🕐</div>
                <div class="detail-content">
                    <div class="detail-label">Hours</div>
                    <div class="detail-value">${store.hours}</div>
                </div>
            </div>

            <div class="detail-row">
                <div class="detail-icon">📞</div>
                <div class="detail-content">
                    <div class="detail-label">Phone</div>
                    <div class="detail-value">${store.phone}</div>
                </div>
            </div>

            <div class="detail-row">
                <div class="detail-icon">⭐</div>
                <div class="detail-content">
                    <div class="detail-label">Specialty</div>
                    <div class="detail-value">${store.specialty}</div>
                </div>
            </div>
        </div>

        <div class="details-description">
            ${store.description}
        </div>

        <div class="details-actions">
            <button class="action-btn primary" id="getDirectionsBtn">🗺️ Get Directions</button>
            <button class="action-btn secondary" id="callBtn">📞 Call Store</button>
        </div>
    `;

    // Add action listeners
    document.getElementById('getDirectionsBtn').addEventListener('click', () => {
        showDirections(store);
    });

    document.getElementById('callBtn').addEventListener('click', () => {
        alert(`Dialing: ${store.phone}`);
    });
}

// ===== DIRECTIONS VIEW =====
function showDirections(store) {
    const detailsContainer = document.getElementById('storeDetails');

    // Calculate simple directions from main entrance (500, 400)
    const entranceX = 500;
    const entranceY = 400;
    const storeX = store.coordinates.x;
    const storeY = store.coordinates.y;

    const dx = storeX - entranceX;
    const dy = storeY - entranceY;

    let direction = '';
    let distance = '';

    if (Math.abs(dx) > Math.abs(dy)) {
        direction = dx > 0 ? 'Go RIGHT' : 'Go LEFT';
    } else {
        direction = dy > 0 ? 'Go DOWN' : 'Go UP';
    }

    const steps = Math.round(Math.max(Math.abs(dx), Math.abs(dy)) / 100);
    distance = `about ${steps} steps`;

    detailsContainer.innerHTML = `
        <div class="details-header">
            <div class="details-icon">🗺️</div>
            <div class="details-title-section">
                <div class="details-category">Directions</div>
                <h2>${store.name}</h2>
            </div>
        </div>

        <div class="directions-info" style="text-align: center; padding: 30px 0;">
            <div style="font-size: 28px; font-weight: 700; color: var(--primary); margin-bottom: 20px;">
                ${direction}
            </div>
            <div style="font-size: 18px; color: var(--secondary); margin-bottom: 30px;">
                ${distance}
            </div>
            <div style="background: var(--bg-light); padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                <div style="font-size: 14px; color: var(--secondary); margin-bottom: 10px;">Starting from Main Entrance</div>
                <div style="font-size: 14px; color: var(--dark);">📍 Location: ${store.location}</div>
            </div>
        </div>

        <div class="details-actions">
            <button class="action-btn primary" id="backToDetailsBtn" style="grid-column: 1 / -1;">Back to Details</button>
        </div>
    `;

    document.getElementById('backToDetailsBtn').addEventListener('click', () => {
        showStoreDetails(store);
    });
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    switchView('home');
});
