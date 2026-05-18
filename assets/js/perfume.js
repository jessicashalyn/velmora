/* ================= PERFUME PRODUCTS ================= */

const products = [

    {
        id:1,
        name:"Royal Rose Perfume",
        category:"floral",
        price:120,
        image:"https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:2,
        name:"Luxury Gold Essence",
        category:"luxury",
        price:180,
        image:"https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1200&auto=format&fit=crop"
    },

    {
    id:3,
    name:"Oud Arabian Night",
    category:"oud",
    price:220,
    image:"https://images.unsplash.com/photo-1594035910387-fea47794261f?w=500"
},

{
    id:4,
    name:"Fresh Aqua Mist",
    category:"fresh",
    price:95,
    image:"https://images.unsplash.com/photo-1541643600914-78b084683601?w=500"
},
    {
        id:5,
        name:"Classic Noir Fragrance",
        category:"classic",
        price:140,
        image:"https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:6,
        name:"Velvet Floral Bloom",
        category:"floral",
        price:135,
        image:"https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:7,
        name:"Diamond Luxury Perfume",
        category:"luxury",
        price:250,
        image:"https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?q=80&w=1200&auto=format&fit=crop"
    },

    {
    id:8,
    name:"Royal Oud Collection",
    category:"oud",
    price:280,
    image:"https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=500&auto=format&fit=crop&q=80"
},

    {
        id:9,
        name:"Ocean Fresh Spray",
        category:"fresh",
        price:90,
        image:"https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1200&auto=format&fit=crop"
    },

    {
        id:10,
        name:"Elegant Signature Scent",
        category:"classic",
        price:160,
        image:"https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=1200&auto=format&fit=crop"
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