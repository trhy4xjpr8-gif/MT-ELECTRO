const products = [
    {
        id: 1,
        name: "Panneau solaire",
        price: 899000,
        img: "image/panneau.jfif",
        category: "Électroménager"
    },
    {
        id: 2,
        name: "Téléphone",
        price: 1499000,
        img: "image/iPhone.jfif",
        category: "Télévision"
    },
    {
        id: 3,
        name: "Ordinateur Portable Dell XPS 14",
        price: 1299000,
        img: "image/ordi.jfif",
        category: "Ordinateur"
    },
    {
        id: 4,
        name: "Réfrigérateur LG InstaView",
        price: 1199000,
        img: "image/images.jfif",
        category: "Électroménager"
    },
    {
        id: 5,
        name: "Télévision Samsung QLED 55\"",
        price: 799000,
        img: "image/tl vs.jfif",
        category: "Télévision"
    },
    {
        id: 6,
        name: "Ordinateur Portable Lenovo Yoga",
        price: 899000,
        img: "image/pt.jfif",
        category: "Ordinateur"
    }
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);
    if (existing) existing.quantity++;
    else cart.push({...product, quantity: 1});
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert(product.name + " ajouté au panier !");
}

function updateCartCount() {
    document.getElementById('cart-count').textContent = cart.reduce((a, b) => a + b.quantity, 0);
}

function renderProducts(containerId, limit = null) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    const toShow = limit ? products.slice(0, limit) : products;
    
    toShow.forEach(product => {
        const div = document.createElement('div');
        div.className = 'product-card';
        div.innerHTML = `
            <img src="${product.img}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p class="price">${product.price.toLocaleString('fr-FR')} FCFA</p>
            <button onclick="addToCart(${product.id})">Ajouter au panier</button>
        `;
        container.appendChild(div);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('featured-products')) {
        renderProducts('featured-products', 6);
    }
    if (document.getElementById('all-products')) {
        renderProducts('all-products');
    }
    updateCartCount();
});