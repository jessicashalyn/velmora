/* ================= PRODUCTS ================= */

const products = [

    {
        id:1,
        name:"Premium Leather Jacket",
        category:"jackets",
        price:120,
        image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:2,
        name:"Casual White Shirt",
        category:"shirts",
        price:45,
        image:"https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:3,
        name:"Luxury Wrist Watch",
        category:"watches",
        price:180,
        image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:4,
        name:"Premium Hoodie",
        category:"hoodies",
        price:65,
        image:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:5,
        name:"Running Shoes",
        category:"shoes",
        price:95,
        image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:6,
        name:"Classic Sunglasses",
        category:"accessories",
        price:35,
        image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:7,
        name:"Black Denim Jacket",
        category:"jackets",
        price:110,
        image:"https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:8,
        name:"Formal Blue Shirt",
        category:"shirts",
        price:55,
        image:"https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:9,
        name:"Luxury Sneakers",
        category:"shoes",
        price:130,
        image:"https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:10,
        name:"Smart Watch Pro",
        category:"watches",
        price:210,
        image:"https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?q=80&w=1200&auto=format&fit=crop"
    }

];

/* ================= ELEMENTS ================= */

const productList =
document.getElementById("productList");

const categoryFilter =
document.getElementById("categoryFilter");

const searchBar =
document.getElementById("searchBar");

/* ================= DISPLAY PRODUCTS ================= */

function displayProducts(filteredProducts){

    productList.innerHTML = "";

    filteredProducts.forEach(product => {

        const card =
        document.createElement("div");

        card.classList.add("product-card");

        card.innerHTML = `

            <img src="${product.image}" alt="${product.name}">

            <div class="product-content">

                <h3>${product.name}</h3>

                <p class="category">
                    ${product.category}
                </p>

                <div class="price">
                    $${product.price}
                </div>

                <div class="buttons">

                    <button
                        class="btn shop-btn"
                        onclick='buyNow(${JSON.stringify(product)})'
                    >
                        Shop Now
                    </button>

                    <button
                        class="btn cart-btn"
                        onclick='addToCart(${JSON.stringify(product)})'
                    >
                        Add To Cart
                    </button>

                    <button
                        class="btn wishlist-btn"
                        onclick='addToWishlist(${JSON.stringify(product)})'
                    >
                        Wishlist
                    </button>

                </div>

            </div>

        `;

        productList.appendChild(card);

    });

}

/* ================= INITIAL DISPLAY ================= */

displayProducts(products);

/* ================= CATEGORY FILTER ================= */

categoryFilter.addEventListener("change",()=>{

    const selected =
    categoryFilter.value;

    if(selected === "all"){

        displayProducts(products);

    }else{

        const filtered =
        products.filter(

            product =>
            product.category === selected

        );

        displayProducts(filtered);

    }

});

/* ================= SEARCH ================= */

searchBar.addEventListener("input",()=>{

    const query =
    searchBar.value.toLowerCase();

    const filtered =
    products.filter(product =>

        product.name
        .toLowerCase()
        .includes(query)

    );

    displayProducts(filtered);

});

/* ================= SHOP NOW ================= */

function buyNow(product){

    localStorage.setItem(

        "selectedProduct",

        JSON.stringify(product)

    );

    window.location.href =
    "shopnow.html";

}

/* ================= ADD TO CART ================= */

function addToCart(product){

    let cart =

    JSON.parse(
        localStorage.getItem("cart")
    ) || [];

    cart.push(product);

    localStorage.setItem(

        "cart",

        JSON.stringify(cart)

    );

    window.location.href =
    "cart.html";

}

/* ================= WISHLIST ================= */

function addToWishlist(product){

    let wishlist =

    JSON.parse(
        localStorage.getItem("wishlist")
    ) || [];

    wishlist.push(product);

    localStorage.setItem(

        "wishlist",

        JSON.stringify(wishlist)

    );

    window.location.href =
    "wishlist.html";

}