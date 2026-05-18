/* ================= HERO IMAGE ================= */

document.getElementById("heroImage").src =
"https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200&auto=format&fit=crop";

document.getElementById("emptyImage").src =
"https://cdn-icons-png.flaticon.com/512/4076/4076549.png";

/* ================= SAMPLE WISHLIST ================= */

/*
You can remove this sample data later.
This is only for demo preview.
*/

if(!localStorage.getItem("wishlist")){

    const sampleWishlist = [

        {
            id:1,

            name:"Luxury Women Dress",

            description:
            "Elegant premium fashion collection designed for modern lifestyle and confidence.",

            price:120,

            image:
            "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop"
        },

        {
            id:2,

            name:"Premium Streetwear Hoodie",

            description:
            "Modern oversized hoodie collection inspired by luxury street fashion.",

            price:95,

            image:
            "https://images.unsplash.com/photo-1503342394128-c104d54dba01?q=80&w=1200&auto=format&fit=crop"
        }

    ];

    localStorage.setItem(
        "wishlist",
        JSON.stringify(sampleWishlist)
    );

}

/* ================= ELEMENTS ================= */

const wishlistContainer =
document.getElementById("wishlistContainer");

const wishlistCount =
document.getElementById("wishlistCount");

const emptyWishlist =
document.getElementById("emptyWishlist");

/* ================= GET WISHLIST ================= */

function getWishlist(){

    return JSON.parse(
        localStorage.getItem("wishlist")
    ) || [];

}

/* ================= SAVE WISHLIST ================= */

function saveWishlist(wishlist){

    localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
    );

}

/* ================= RENDER WISHLIST ================= */

function renderWishlist(){

    const wishlist =
    getWishlist();

    wishlistContainer.innerHTML = "";

    wishlistCount.innerText =
    wishlist.length + " Products";

    if(wishlist.length === 0){

        emptyWishlist.style.display = "block";

        return;

    }

    emptyWishlist.style.display = "none";

    wishlist.forEach((item,index)=>{

        wishlistContainer.innerHTML += `

        <div class="wishlist-card">

            <div class="product-image">

                <img src="${item.image}" alt="Product">

                <div class="wishlist-tag">
                    Wishlist
                </div>

            </div>

            <div class="product-content">

                <h3>
                    ${item.name}
                </h3>

                <p>
                    ${item.description}
                </p>

                <div class="price">
                    $${item.price}
                </div>

                <div class="button-group">

                    <button class="cart-btn"
                        onclick="addToCart(${index})">

                        Add To Cart

                    </button>

                    <button class="remove-btn"
                        onclick="removeWishlist(${index})">

                        Remove

                    </button>

                </div>

            </div>

        </div>

        `;

    });

}

renderWishlist();

/* ================= ADD TO CART ================= */

function addToCart(index){

    const wishlist =
    getWishlist();

    const product =
    wishlist[index];

    let cart =
    JSON.parse(localStorage.getItem("cart"))
    || [];

    cart.push({

        id:Date.now(),

        name:product.name,

        category:"Wishlist Product",

        price:product.price,

        quantity:1,

        image:product.image

    });

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    showPopup(
        "Added To Cart",
        product.name + " added successfully!"
    );

}

/* ================= REMOVE PRODUCT ================= */

function removeWishlist(index){

    let wishlist =
    getWishlist();

    const removedProduct =
    wishlist[index].name;

    wishlist.splice(index,1);

    saveWishlist(wishlist);

    renderWishlist();

    showPopup(
        "Removed",
        removedProduct + " removed from wishlist."
    );

}

/* ================= HERO BUTTON ================= */

document.getElementById("shopBtn")
.addEventListener("click",()=>{

    window.location.href =
    "index.html";

});

/* ================= POPUP ================= */

const popup =
document.getElementById("popup");

const popupTitle =
document.getElementById("popupTitle");

const popupMessage =
document.getElementById("popupMessage");

const closePopup =
document.getElementById("closePopup");

function showPopup(title,message){

    popupTitle.innerText = title;

    popupMessage.innerText = message;

    popup.classList.add("active");

}

closePopup.addEventListener("click",()=>{

    popup.classList.remove("active");

});