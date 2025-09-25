document.addEventListener("DOMContentLoaded", () => {
    const products = [
        { name: "White T-Shirt", desc: "Stylish white t-shirt made from 100% cotton.", size: "S, M, L, XL", color: "White", price: "$25", img: "images/tshirt1.jpg" },
        { name: "Black T-Shirt", desc: "Comfortable black hoodie, soft fabric.", size: "M, L, XL", color: "Black", price: "$40", img: "images/tshirt2.jpg" },
        { name: "Black T-Shirt", desc: "Cool Black t-shirt for casual style.", size: "S, M, L", color: "Black", price: "$30", img: "images/tshirt3.jpg" },
        { name: "Green T-Shirt", desc: "Warm Green hoodie, perfect for winter.", size: "M, L, XL", color: "Green", price: "$45", img: "images/hoodifemale05.jpg" }
    ];

    let current = 0;

    const productImg = document.getElementById("productImg");
    const productName = document.getElementById("productName");
    const productDesc = document.getElementById("productDesc");
    const productPrice = document.getElementById("productPrice");
    const productChart = document.querySelector(".product-chart");

    function showProduct(index) {
        const p = products[index];
        productImg.src = p.img;
        productName.innerText = p.name;
        productDesc.innerText = p.desc;
        productPrice.innerText = p.price;
        productChart.innerHTML = `<p>Sizes: ${p.size}</p><p>Color: ${p.color}</p>`;
    }

    document.getElementById("next").addEventListener("click", () => {
        current = (current + 1) % products.length;
        showProduct(current);
    });

    document.getElementById("prev").addEventListener("click", () => {
        current = (current - 1 + products.length) % products.length;
        showProduct(current);
    });

    document.getElementById("buyBtn").addEventListener("click", () => {
        alert(`${products[current].name} has been added to your card!`);
    });

    showProduct(current);
});
