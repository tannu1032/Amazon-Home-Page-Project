const products = [
{
    id:1,
    name:"Wireless Headphones",
    price:2999,
    image:"https://www.boat-lifestyle.com/cdn/shop/files/Artboard2_b4d30e02-00f0-4b78-82c0-07440c4cc5f0_1800x.png?v=1752731162"
},
{
    id:2,
    name:"Smart Watch",
    price:4999,
    image:"https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/watch-compare-s11-202509_FMT_WHH?wid=296&hei=296&fmt=jpeg&qlt=90"
},
{
    id:3,
    name:"Laptop",
    price:54999,
    image:"https://m.media-amazon.com/images/I/61MGsq1ZVaL._AC_UF894,1000_QL80_.jpg"
},
{
    id:4,
    name:"Gaming Mouse",
    price:1499,
    image:"https://rukminim2.flixcart.com/image/480/640/ky1vl3k0/mouse/m/q/m/2-4ghz-rechargeable-wireless-gaming-mouse-x8-professional-gaming-original-imagad723mv9vxyz.jpeg?q=90"
},
{
    id:5,
    name:"Bluetooth Speaker",
    price:1999,
    image:"https://shop.zebronics.com/cdn/shop/files/Zeb-Axon-200--pic-1.jpg?v=1734502510&width=2000"
},
{
    id:6,
    name:"Mechanical Keyboard",
    price:2499,
    image:"https://m.media-amazon.com/images/I/61P7MvyRbUL._AC_UF1000,1000_QL80_.jpg"
},
{
    id:7,
    name:"Smartphone",
    price:24999,
    image:"https://images.samsung.com/is/image/samsung/assets/in/explore/brand/latest-samsung-smartphones-launched-in-india/M55-5G-720x540_2.jpg?$720_N_JPG$"
}
];

let cartCount = 0;

function displayProducts(productList){
    const container =
        document.getElementById("productContainer");

    container.innerHTML = "";

    if(productList.length === 0){
        container.innerHTML =
        "<h2>No products found.</h2>";
        return;
    }

    productList.forEach(product => {
        container.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <div class="price">₹${product.price}</div>
                <button onclick="addToCart('${product.name}')">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

function addToCart(productName){
    cartCount++;
    document.getElementById("cartCount").textContent =
        cartCount;

    alert(productName + " added to cart!");
}

function searchProducts(){
    const value =
        document.getElementById("searchInput")
        .value
        .toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(value)
    );

    displayProducts(filtered);
}

document
.getElementById("searchInput")
.addEventListener("keyup", searchProducts);

displayProducts(products);