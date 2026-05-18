/* ================= PRODUCT DATA ================= */

const products = [

    {
        id:1,
        name:"Diamond Royal Necklace",
        category:"necklace",
        price:320,
        image:"https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:2,
        name:"Luxury Gold Ring",
        category:"ring",
        price:210,
        image:"https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:3,
        name:"Elegant Diamond Bracelet",
        category:"bracelet",
        price:280,
        image:"https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:4,
        name:"Pearl Luxury Earrings",
        category:"earrings",
        price:160,
        image:"https://images.unsplash.com/photo-1635767798638-3e25273a8236?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:5,
        name:"Rose Gold Watch",
        category:"watch",
        price:390,
        image:"https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:6,
        name:"Princess Diamond Ring",
        category:"ring",
        price:450,
        image:"https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:7,
        name:"Silver Crystal Necklace",
        category:"necklace",
        price:290,
        image:"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:8,
        name:"Luxury Charm Bracelet",
        category:"bracelet",
        price:240,
        image:"https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:9,
        name:"Diamond Drop Earrings",
        category:"earrings",
        price:175,
        image:"https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:10,
        name:"Classic Luxury Watch",
        category:"watch",
        price:520,
        image:"https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:11,
        name:"Emerald Royal Necklace",
        category:"necklace",
        price:610,
        image:"https://images.unsplash.com/photo-1611085583191-a3b181a88401?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:12,
        name:"Golden Infinity Ring",
        category:"ring",
        price:260,
        image:"https://images.unsplash.com/photo-1603974372039-adc49044b6bd?q=80&w=1200&auto=format&fit=crop"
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

            <img
            src="${product.image}"
            alt="${product.name}">

            <div class="product-content">

                <h3>
                    ${product.name}
                </h3>

                <p class="category">
                    ${product.category}
                </p>

                <div class="price">
                    $${product.price}
                </div>

                <div class="buttons">

                    <button
                    class="btn shop-btn"
                    onclick='buyNow(${JSON.stringify(product)})'>

                        Shop Now

                    </button>

                    <button
                    class="btn cart-btn"
                    onclick='addToCart(${JSON.stringify(product)})'>

                        Add To Cart

                    </button>

                    <button
                    class="btn wishlist-btn"
                    onclick='addToWishlist(${JSON.stringify(product)})'>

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

/* ================= FILTER ================= */

categoryFilter.addEventListener("change",()=>{

    const selected =
    categoryFilter.value;

    if(selected === "all"){

        displayProducts(products);

    }else{

        const filtered =
        products.filter(product =>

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

/* ================= CART ================= */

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

/* ================= HERO BUTTON ================= */

document
.querySelector(".hero-btn")
.addEventListener("click",()=>{

    window.scrollTo({

        top:850,

        behavior:"smooth"

    });

});