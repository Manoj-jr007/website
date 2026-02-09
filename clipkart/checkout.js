const data = JSON.parse(localStorage.getItem("buyProduct"));

if (data) {
    document.getElementById("checkoutBox").innerHTML = `
        <h2>Checkout</h2>
        <p><strong>Product:</strong> ${data.name}</p>
        <p><strong>Price:</strong> ${data.price}</p>

        <button onclick="placeOrder()"
            style="background:#2874f0;color:white;padding:10px;width:100%;border:none;">
            Place Order
        </button>
    `;
}

function placeOrder() {
    alert("🎉 Order placed successfully!");
    localStorage.removeItem("buyProduct");
    window.location.href = "index.html";
}