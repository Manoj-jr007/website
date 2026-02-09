let cart = [];
function addToCart(product){
    cart.push(product);
    alert(product+" added to cart");
}



// Cart button click
document.querySelector(".cart-btn").addEventListener("click", function () {
    if (cart.length === 0) {
        alert("Cart is empty 😢");
    } else {
        alert("Cart Items:\n\n" + cart.join("\n"));
    }
});

// Search function
function searchproduct() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let cards = document.getElementsByClassName("product-card");

    for (let i = 0; i < cards.length; i++) {
        let name = cards[i].getElementsByClassName("product-name")[0].innerText.toLowerCase();

        if (name.includes(input)) {
            cards[i].style.display = "block";
        } else {
            cards[i].style.display = "none";
        }
    }
}
 function openProduct(id){
    window.location.herf="product.html?id=1";
 }