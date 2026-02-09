const products = {
    1: {
        name: "Apple iPhone 14",
        price: "₹79,999",
        img: "iphone.jpg",
        desc: "128GB ROM | A15 Bionic | 12MP Camera"
    },
    2: {
        name: "Samsung S23 Ultra",
        price: "₹45,999",
        img: "sumsung.jpg",
        desc: "200MP Camera | Snapdragon 8 Gen 2"
    },
    3: {
        name: "Vivo V60e",
        price: "₹1,11,999",
        img: "vivo.jpg",
        desc: "AMOLED Display | Fast Charging"
    }
};

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

if (products[id]) {
    const p = products[id];
    document.getElementById("productDetails").innerHTML = `
        <img src="${p.img}" style="width:250px">
        <h2>${p.name}</h2>
        <p style="color:green;font-size:18px;">${p.price}</p>
        <p>${p.desc}</p>

        <button 
         style="background:#fb641b;color:white;padding:10px;width:100%;margin-top:10px;border:none;cursor:pointer;"
         onclick="buyNow('${p.name}','${p.price}')">
        Buy Now</button>
    `;
}
  
function buyNow(name,price){
    localStorage.setItem("buyProduct",JSON.stringify({name,price}));
    window.location.href="checkout.html";
}