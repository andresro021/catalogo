const products = [
    { id: 1, name: "Azure Collagen Serum", image: "azure_collagen.jpg" },
    { id: 2, name: "Bronze Glow Drops", image: "bronze_glow_drops.jpg" },
    { id: 3, name: "Effaclar Serum", image: "effaclar_serum.jpg" },
    { id: 4, name: "Eye Cream", image: "eye_cream.jpg" },
    { id: 5, name: "Hyaluronic Acid", image: "hyaluronic.jpg" },
    { id: 6, name: "Hyaluronic Collagen", image: "hyaluronic_collagen.jpg" },
    { id: 7, name: "Premium Lashes", image: "lashes.jpg" },
    { id: 8, name: "L'Oreal Hyaluron", image: "loreal_hyaluron.jpg" },
    { id: 9, name: "L'Oreal Revitalift", image: "loreal_revitalift.jpg" },
    { id: 10, name: "L'Oreal Revitalift Eye Cream", image: "loreal_revitalift_eye_cream.jpg" },
    { id: 11, name: "L'Oreal Wrinkle Expert", image: "loreal_wrinkle.jpg" },
    { id: 12, name: "Pore Purifying Mask", image: "pore_purifying.jpg" },
    { id: 13, name: "Rice Cream", image: "rice_cream.jpg" },
    { id: 14, name: "Rice Foam Cleanser", image: "rice_foam_cleanser.jpg" },
    { id: 15, name: "Rice Niacinamide", image: "rice_niacinamide.jpg" },
    { id: 16, name: "Serum Hydratant", image: "serum_hydratant.jpg" },
    { id: 17, name: "StriVectin Eye Concentrate", image: "strivectin_eye_concentrate.jpg" }
];

let cart = [];

// Renderizar productos en la página principal
const renderProducts = () => {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = '';
    
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/250?text=Imagen+No+Encontrada'">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <button class="add-to-cart" onclick="addToCart(${product.id})">Agregar al Carrito</button>
            </div>
        `;
        grid.appendChild(card);
    });
};

// Agregar al carrito
const addToCart = (productId) => {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartUI();
    openCart();
};

// Cambiar cantidad
const changeQuantity = (productId, delta) => {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== productId);
        }
        updateCartUI();
    }
};

// Eliminar item
const removeItem = (productId) => {
    cart = cart.filter(i => i.id !== productId);
    updateCartUI();
};

// Actualizar Interfaz del Carrito
const updateCartUI = () => {
    const cartItems = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    
    // Actualizar contador
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Renderizar items
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align:center; color:#757575; margin-top:2rem;">Tu carrito está vacío.</p>';
        return;
    }
    
    cart.forEach(item => {
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/60?text=IMG'">
            <div class="cart-item-details">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="changeQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
                    <button class="remove-item" onclick="removeItem(${item.id})" title="Eliminar"><i class="fa-solid fa-trash"></i></button>
                </div>
            </div>
        `;
        cartItems.appendChild(div);
    });
};

// Funciones del Sidebar (Abrir/Cerrar)
const openCart = () => document.body.classList.add('cart-active');
const closeCart = () => document.body.classList.remove('cart-active');

document.getElementById('cart-icon').addEventListener('click', openCart);
document.getElementById('close-cart').addEventListener('click', closeCart);
document.getElementById('cart-overlay').addEventListener('click', closeCart);

// Checkout via WhatsApp
document.getElementById('checkout-btn').addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Por favor agrega productos al carrito primero.');
        return;
    }
    
    const phoneNumber = '573022613839';
    let message = '¡Hola! Me gustaría hacer el siguiente pedido:\n\n';
    
    cart.forEach(item => {
        message += `▪ ${item.quantity}x ${item.name}\n`;
    });
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
});

// Inicializar
renderProducts();
updateCartUI();
