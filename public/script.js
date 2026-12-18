// All Products Data
const allProducts = [
    // Combat Sports
    {
        id: 1,
        name: 'Cortex Elite Boxing Gloves',
        category: 'Combat Sports',
        rating: 4.9,
        image: 'images/boxing-gloves.jpg',
        description: 'Expertly handcrafted from premium cowhide leather. High-density latex rubber and layered foam provide proactive knuckle protection with full wrist-to-knuckle cushioning.',
        fullDescription: 'Expertly handcrafted from premium cowhide leather with high-density latex rubber padding. Multiple layers of foam provide complete knuckle and wrist protection. Perfect for training and competition.',
        specifications: ['Premium Cowhide Leather', 'High-Density Latex Rubber', 'Full Wrist Support', 'Professional Grade'],
        badge: 'Best Seller'
    },
    {
        id: 2,
        name: 'Titan MMA Grappling Gloves',
        category: 'Combat Sports',
        rating: 4.8,
        image: 'images/heavy-bag-mitts.jpg',
        description: 'Crafted from premium Maya Hide leather with triple-layered shock-resistant padding. Palm-O open palm design ensures superior grip and ventilation for maximum control.',
        fullDescription: 'Premium Maya Hide leather with advanced triple-layer shock-resistant padding for exceptional durability. Open palm design provides superior grip and ventilation during intense training sessions.',
        specifications: ['Maya Hide Leather', 'Triple-Layered Padding', 'Open Palm Design', 'Enhanced Ventilation'],
        badge: null
    },
    {
        id: 3,
        name: 'Dragon Pro Boxing Gloves',
        category: 'Combat Sports',
        rating: 4.9,
        image: 'images/boxing-gloves.jpg',
        description: 'Premium Super Skin combat leather exterior with advanced Tri-Korta 1 Mould construction. Polygonal Fusion Foam and Sponge X padding absorb high-impact strikes.',
        fullDescription: 'Premium Super Skin combat leather with advanced Tri-Korta Mould construction for superior impact absorption. Multi-layered Polygonal Fusion Foam ensures maximum protection.',
        specifications: ['Super Skin Leather', 'Tri-Korta Mould', 'Polygonal Fusion Foam', 'High-Impact Protection'],
        badge: 'Premium'
    },
    {
        id: 4,
        name: 'CarbonFlex Pro Hand Wraps',
        category: 'Combat Sports',
        rating: 4.7,
        image: 'images/apparel.jpg',
        description: 'Extra-thick carbon fibre woven fabric with 4.5-metre extended length for exceptional wrist support. Secure thumb loop and integrated elastic blend for a customized wrap.',
        fullDescription: 'Extra-thick carbon fibre woven fabric providing superior wrist support and protection. Extended 4.5-metre length with secure thumb loop for perfect wrist alignment.',
        specifications: ['Carbon Fibre Fabric', '4.5m Length', 'Thumb Loop', 'Elastic Blend'],
        badge: null
    },
    {
        id: 5,
        name: 'Focus Pads StrikeMaster',
        category: 'Combat Sports',
        rating: 4.9,
        image: 'images/focus-pads.jpg',
        description: 'Crafted from premium Maya Hide Lorme Skin with Polygonal Fusion Mould for superior impact absorption. EZ-Grip technology and Quick-EZ straps ensure perfect wrist alignment.',
        fullDescription: 'Premium Maya Hide Lorme Skin construction with Polygonal Fusion Mould for superior shock absorption and durability. EZ-Grip technology ensures perfect hand positioning.',
        specifications: ['Maya Hide Lorme Skin', 'Polygonal Fusion Mould', 'EZ-Grip Technology', 'Quick-EZ Straps'],
        badge: 'Best Seller'
    },
    // Protective Gear
    {
        id: 6,
        name: 'Apex Elite Head Guard',
        category: 'Protective Gear',
        rating: 4.9,
        image: 'images/knee-pads.jpg',
        description: 'Multi-layered padding with Supremo Shock Equilibrium Foam and EVA-LUTION sheets. Breathable dazzle fabric lining keeps you cool during intense sessions. Quick-EZ straps for secure fit.',
        fullDescription: 'Multi-layered protective padding with advanced shock absorption technology. Breathable dazzle fabric lining prevents sweat buildup. Quick-EZ straps ensure secure and comfortable fit.',
        specifications: ['Multi-Layer Padding', 'Shock Absorption', 'Breathable Lining', 'Quick-EZ Straps'],
        badge: 'Top Rated'
    },
    {
        id: 7,
        name: 'Vortex Pro Shin & Instep Guards',
        category: 'Protective Gear',
        rating: 4.8,
        image: 'images/shin-guards.jpg',
        description: 'Maya Hide leather exterior with advanced IMF moulded foam absorbs heavy strikes. Polygonal fusion padding enhances shock distribution with adjustable hook-and-loop closure.',
        fullDescription: 'Premium Maya Hide leather with advanced IMF moulded foam technology. Polygonal fusion padding distributes impact across the entire surface for maximum protection.',
        specifications: ['Maya Hide Leather', 'IMF Moulded Foam', 'Polygonal Padding', 'Adjustable Closure'],
        badge: null
    },
    {
        id: 8,
        name: 'Strikeshield MMA Shin Guards',
        category: 'Protective Gear',
        rating: 4.8,
        image: 'images/shin-guards.jpg',
        description: 'Multi-layered foam with integrated gel layer to absorb impact. Carbon fiber fabric ensures long-lasting performance with moisture-management lining.',
        fullDescription: 'Multi-layered foam construction with integrated gel layer for superior impact absorption. Carbon fiber reinforcement ensures durability and long-lasting performance.',
        specifications: ['Multi-Layer Foam', 'Gel Layer', 'Carbon Fiber', 'Moisture Management'],
        badge: null
    },
    {
        id: 9,
        name: 'Elite Combat Chest Guard',
        category: 'Protective Gear',
        rating: 4.7,
        image: 'images/leg-guards.jpg',
        description: 'Tear-resistant Kalix Skin Maya Hide Leather with Sponge X padding. Shock Dispersion Sheet and EVA-LUTION padding provide maximum protection with adjustable straps.',
        fullDescription: 'Tear-resistant Kalix Skin Maya Hide Leather with advanced Sponge X padding technology. Multiple layers of shock absorption for complete chest protection.',
        specifications: ['Kalix Skin Leather', 'Sponge X Padding', 'Shock Dispersion', 'Adjustable Straps'],
        badge: null
    },
    {
        id: 10,
        name: 'Vanguard Head Guard',
        category: 'Protective Gear',
        rating: 4.8,
        image: 'images/knee-pads.jpg',
        description: 'Premium Maya Hide leather with Polygonal Fusion Foam impact absorption. Lightweight polymer face grill provides extra protection without adding bulk.',
        fullDescription: 'Premium Maya Hide leather construction with Polygonal Fusion Foam technology. Lightweight polymer face grill provides additional protection while maintaining comfort.',
        specifications: ['Maya Hide Leather', 'Polygonal Fusion Foam', 'Polymer Face Grill', 'Lightweight'],
        badge: null
    },
    // Sports Apparel
    {
        id: 11,
        name: 'Apex Elite Rash Guard',
        category: 'Sports Apparel',
        rating: 4.9,
        image: 'images/apparel.jpg',
        description: 'Performance-driven compression fit with 83% polyester and 17% spandex blend. Lightweight, breathable, and fast-drying with anatomically tailored design for precise body-contouring fit.',
        fullDescription: 'High-performance compression fit with optimized polyester and spandex blend. Moisture-wicking technology keeps you dry during intense training. Anatomically tailored for perfect fit.',
        specifications: ['83% Polyester / 17% Spandex', 'Moisture-Wicking', 'Compression Fit', 'Fast-Drying'],
        badge: 'New'
    },
    {
        id: 12,
        name: 'Apex MMA Training Shorts',
        category: 'Sports Apparel',
        rating: 4.8,
        image: 'images/shorts.jpg',
        description: 'Durable performance polyester with 2% spandex for lasting comfort. Drawstring waistband, reinforced 3-ply stitching, dedicated pocket for gum shield, and anti-microbial treatment.',
        fullDescription: 'Durable performance polyester with premium 2% spandex blend. Reinforced 3-ply stitching ensures longevity. Includes gum shield pocket and anti-microbial treatment.',
        specifications: ['Performance Polyester', '2% Spandex', '3-Ply Stitching', 'Anti-Microbial'],
        badge: 'Best Seller'
    },
    // Fitness Equipment
    {
        id: 13,
        name: 'ImpactMaster MMA Kicking Pad',
        category: 'Fitness Equipment',
        rating: 4.9,
        image: 'images/focus-pads.jpg',
        description: 'Combines Gel and Supremo-Shock Foam for double cushioning and superior shock absorption. Ergonomic curved design with reinforced nylon handles provides precise positioning and control.',
        fullDescription: 'Dual-layer gel and foam construction for exceptional shock absorption. Ergonomic curved design with reinforced nylon handles for trainer comfort and precise control.',
        specifications: ['Gel & Foam Cushioning', 'Ergonomic Design', 'Nylon Handles', 'Shock Absorption'],
        badge: 'Best Seller'
    },
    {
        id: 14,
        name: 'Shooter MMA Sparring Gloves',
        category: 'Fitness Equipment',
        rating: 4.8,
        image: 'images/boxing-gloves.jpg',
        description: 'Built from durable Maya Hide leather with Polygonal Fusion Mold and EVA-LUTION sheets. Open-palm design keeps hands cool and sweat-free with Quick-EZ hook-and-loop straps.',
        fullDescription: 'Premium Maya Hide leather with advanced Polygonal Fusion Mold technology. Open-palm design provides excellent ventilation. Quick-EZ straps for secure fit.',
        specifications: ['Maya Hide Leather', 'Polygonal Fusion Mold', 'Open-Palm Design', 'Quick-EZ Straps'],
        badge: null
    },
    {
        id: 15,
        name: 'Apex Youth Boxing Gloves',
        category: 'Fitness Equipment',
        rating: 4.7,
        image: 'images/boxing-gloves.jpg',
        description: 'Crafted from ConvEX Skin Combat Leather sized at 10oz for athletes up to 14 years old. Multiple layers of shock-resistant EVA padding with nylon mesh palms and antimicrobial lining.',
        fullDescription: 'Premium ConvEX Skin Combat Leather in 10oz size for young athletes. Multiple layers of shock-resistant EVA padding with antimicrobial lining for durability.',
        specifications: ['ConvEX Skin Leather', '10oz Size', 'EVA Padding', 'Nylon Mesh Palms'],
        badge: null
    }
];

// Render products by category
function renderProducts(containerId, categoryName) {
    const container = document.getElementById(containerId);
    const products = allProducts.filter(p => p.category === categoryName);
    
    container.innerHTML = products.map(product => `
        <div class="product-card" onclick="goToProduct(${product.id})">
            ${product.badge ? `<span class="badge">${product.badge}</span>` : ''}
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-rating">
                    <div>
                        ${[...Array(5)].map((_, i) => `
                            <span class="star" style="display: inline-block; color: ${i < Math.floor(product.rating) ? '#fbbf24' : '#4b5563'};">★</span>
                        `).join('')}
                    </div>
                    <span style="color: #9ca3af; font-size: 0.875rem;">(${product.rating})</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Navigate to product detail page
function goToProduct(productId) {
    window.location.href = `product-detail.html?id=${productId}`;
}

// Initialize products on page load
document.addEventListener('DOMContentLoaded', () => {
    renderProducts('combatProducts', 'Combat Sports');
    renderProducts('protectiveProducts', 'Protective Gear');
    renderProducts('apparelProducts', 'Sports Apparel');
    renderProducts('fitnessProducts', 'Fitness Equipment');

    // Mobile menu toggle
    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Close mobile menu on link click
    const mobileLinks = mobileMenu ? mobileMenu.querySelectorAll('a') : [];
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });
});

// Get URL parameter
function getUrlParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

// Export for use in other pages
window.goToProduct = goToProduct;
window.getUrlParam = getUrlParam;
window.allProducts = allProducts;
