let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartTable = document.getElementById("cartTable");

function renderCart() {
    cartTable.innerHTML = "";
    let total = 0;

    cart.forEach((product, index) => {
        const subtotal = product.price * product.qty;
        total += subtotal;

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${product.title}</td>
            <td>$${product.price}</td>
            <td><input type="number" value="${product.qty}" data-index="${index}" class="qty-input"></td>
            <td>$${subtotal.toFixed(2)}</td>
            <td><button class="remove" data-index="${index}">Remove</button></td>
        `;
        cartTable.appendChild(row);
    });

    // EK GÖREV: Toplam tutarı hesaplama
    document.getElementById("total").innerText = `Total: $${total.toFixed(2)}`;
    setupEventListeners();
}

function setupEventListeners() {
    // Silme butonu
    document.querySelectorAll(".remove").forEach(btn => {
        btn.onclick = (e) => {
            const index = e.target.dataset.index;
            cart.splice(index, 1);
            saveAndRefresh();
        };
    });

    // Miktar değiştirme
    document.querySelectorAll(".qty-input").forEach(input => {
        input.onchange = (e) => {
            const index = e.target.dataset.index;
            cart[index].qty = parseInt(e.target.value);
            saveAndRefresh();
        };
    });
}

function saveAndRefresh() {
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
}

renderCart();