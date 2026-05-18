/* ================= HERO IMAGES ================= */

document.getElementById("heroImage").src =
"https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200&auto=format&fit=crop";

document.getElementById("bannerImage").src =
"https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200&auto=format&fit=crop";

/* ================= OFFER DATA ================= */

const offers = [

{
    image:
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop",

    title:"Luxury Women Collection",

    description:
    "Elegant premium outfits crafted for modern fashion lovers with timeless style.",

    oldPrice:"$220",

    newPrice:"$110",

    discount:"50% OFF"
},

{
    image:
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop",

    title:"Premium Streetwear",

    description:
    "Modern oversized street fashion designed with luxury comfort and confidence.",

    oldPrice:"$180",

    newPrice:"$99",

    discount:"45% OFF"
},

{
    image:
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop",

    title:"Designer Accessories",

    description:
    "Upgrade your style with premium handbags, jewellery, and elegant accessories.",

    oldPrice:"$150",

    newPrice:"$75",

    discount:"50% OFF"
},

{
    image:
    "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=1200&auto=format&fit=crop",

    title:"Minimal Fashion Edition",

    description:
    "Luxury minimal collections inspired by modern simplicity and elegance.",

    oldPrice:"$200",

    newPrice:"$120",

    discount:"40% OFF"
},

{
    image:
    "https://images.unsplash.com/photo-1503342394128-c104d54dba01?q=80&w=1200&auto=format&fit=crop",

    title:"Winter Premium Collection",

    description:
    "Stay warm and stylish with premium seasonal collections and trending looks.",

    oldPrice:"$240",

    newPrice:"$145",

    discount:"35% OFF"
},

{
    image:
    "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200&auto=format&fit=crop",

    title:"Modern Casual Collection",

    description:
    "Smart casual outfits designed for comfort, confidence, and everyday elegance.",

    oldPrice:"$190",

    newPrice:"$95",

    discount:"50% OFF"
}

];

/* ================= RENDER OFFERS ================= */

const offersContainer =
document.getElementById("offersContainer");

function renderOffers(){

    offers.forEach((offer,index)=>{

        offersContainer.innerHTML += `

        <div class="offer-card">

            <div class="offer-image">

                <img src="${offer.image}" alt="Offer">

                <div class="discount-tag">
                    ${offer.discount}
                </div>

            </div>

            <div class="offer-content">

                <h3>
                    ${offer.title}
                </h3>

                <p>
                    ${offer.description}
                </p>

                <div class="price-box">

                    <span class="old-price">
                        ${offer.oldPrice}
                    </span>

                    <span class="new-price">
                        ${offer.newPrice}
                    </span>

                </div>

                <button onclick="addToCart(${index})">
                    Add To Cart
                </button>

            </div>

        </div>

        `;

    });

}

renderOffers();

/* ================= ADD TO CART ================= */

function addToCart(index){

    let cart =
    JSON.parse(localStorage.getItem("cart"))
    || [];

    const offer = offers[index];

    cart.push({

        id:Date.now(),

        name:offer.title,

        category:"Hot Offers",

        price:parseFloat(
            offer.newPrice.replace("$","")
        ),

        quantity:1,

        image:offer.image

    });

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    showPopup(
        "Added To Cart",
        offer.title + " added successfully!"
    );

}

/* ================= HERO BUTTON ================= */

document.getElementById("shopNowBtn")
.addEventListener("click",()=>{

    document.querySelector(".offers-section")
    .scrollIntoView({
        behavior:"smooth"
    });

});

/* ================= COUNTDOWN TIMER ================= */

const endDate =
new Date().getTime() + (3 * 24 * 60 * 60 * 1000);

function updateTimer(){

    const now =
    new Date().getTime();

    const distance =
    endDate - now;

    const days =
    Math.floor(distance / (1000*60*60*24));

    const hours =
    Math.floor((distance % (1000*60*60*24))
    / (1000*60*60));

    const minutes =
    Math.floor((distance % (1000*60*60))
    / (1000*60));

    const seconds =
    Math.floor((distance % (1000*60))
    / 1000);

    document.getElementById("days")
    .innerText = days;

    document.getElementById("hours")
    .innerText = hours;

    document.getElementById("minutes")
    .innerText = minutes;

    document.getElementById("seconds")
    .innerText = seconds;

}

setInterval(updateTimer,1000);

/* ================= NEWSLETTER ================= */

document.getElementById("subscribeBtn")
.addEventListener("click",()=>{

    const email =
    document.getElementById("newsletterEmail")
    .value.trim();

    if(email === ""){

        showPopup(
            "Email Required",
            "Please enter your email address."
        );

        return;
    }

    if(
        !email.includes("@") ||
        !email.includes(".")
    ){

        showPopup(
            "Invalid Email",
            "Please enter a valid email."
        );

        return;
    }

    showPopup(
        "Subscribed",
        "You subscribed successfully!"
    );

    document.getElementById(
        "newsletterEmail"
    ).value = "";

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