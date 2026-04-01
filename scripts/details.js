const params = new URLSearchParams(window.location.search);
const productId = params.get('id');
let currentProduct = null;

const url = `https://fakestoreapi.com/products/${productId}`;

fetch(url)
    .then(res => res.json())
    .then(product => {
        currentProduct = product;
        const detailsDiv = document.getElementById("productDetails");
        // EK GÖREV: Ürün resmini de ekledim
        detailsDiv.innerHTML = `
            <h2>${product.title}</h2>
            <img src="${product.image}" alt="${product.title}">
            <p>${product.description}</p>
            <p><strong>Price: $${product.price}</strong></p>
        `;
    });

document.getElementById("addToCartBtn").addEventListener("click", () => {
    const qty = parseInt(document.getElementById("quantity").value);
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const cartItem = {
        id: currentProduct.id,
        title: currentProduct.title,
        price: currentProduct.price,
        qty: qty
    };

    cart.push(cartItem);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product added to cart!");
});