/* ================= PRODUCTS ================= */

const products = [

    {
        id:1,
        name:"Luxury Evening Dress",
        category:"dresses",
        price:180,
        image:"https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:2,
        name:"Elegant High Heels",
        category:"heels",
        price:95,
        image:"https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:3,
        name:"Premium Handbag",
        category:"bags",
        price:140,
        image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:4,
        name:"Luxury Perfume",
        category:"perfumes",
        price:85,
        image:"https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:5,
        name:"Diamond Jewellery Set",
        category:"jewellery",
        price:240,
        image:"https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:6,
        name:"Luxury Makeup Kit",
        category:"beauty",
        price:65,
        image:"https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:7,
        name:"Pink Fashion Dress",
        category:"dresses",
        price:160,
        image:"https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:8,
        name:"Classic Leather Bag",
        category:"bags",
        price:130,
        image:"https://images.unsplash.com/photo-1594223274512-ad4803739b7c?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:9,
        name:"Luxury Gold Heels",
        category:"heels",
        price:120,
        image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:10,
        name:"Beauty Essentials Pack",
        category:"beauty",
        price:75,
        image:"https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:11,
        name:"Royal Necklace Collection",
        category:"jewellery",
        price:320,
        image:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:12,
        name:"Floral Summer Dress",
        category:"dresses",
        price:145,
        image:"https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200&auto=format&fit=crop"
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

        top:700,

        behavior:"smooth"

    });

});