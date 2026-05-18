/* =====================================================
   HERO IMAGE
===================================================== */

const heroImage =
document.getElementById("heroImage");

heroImage.src =
"https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1400&auto=format&fit=crop";

/* =====================================================
   GET PRODUCT FROM LOCAL STORAGE
===================================================== */

let selectedProduct =
localStorage.getItem("selectedProduct");

/* =====================================================
   DEFAULT PRODUCT
===================================================== */

const defaultProduct = {

    name: "Luxury Pink Fashion Dress",

    description:
    "Elegant designer fashion crafted for modern luxury lifestyle and premium shopping experience.",

    price: 149,

    image:
    "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200&auto=format&fit=crop"

};

/* =====================================================
   PARSE PRODUCT SAFELY
===================================================== */

try{

    selectedProduct =
    JSON.parse(selectedProduct);

}catch(error){

    selectedProduct = null;

}

/* =====================================================
   IF PRODUCT NOT FOUND
===================================================== */

if(

    !selectedProduct ||

    !selectedProduct.image ||

    !selectedProduct.name ||

    !selectedProduct.price

){

    selectedProduct = defaultProduct;

}

/* =====================================================
   DISPLAY PRODUCT
===================================================== */

const productImage =
document.getElementById("productImage");

const productName =
document.getElementById("productName");

const productDescription =
document.getElementById("productDescription");

const productPrice =
document.getElementById("productPrice");

const summaryAmount =
document.getElementById("summaryAmount");

const totalPayment =
document.getElementById("totalPayment");

/* IMAGE */

productImage.src =
selectedProduct.image;

productImage.alt =
selectedProduct.name;

/* FALLBACK IMAGE */

productImage.onerror = function(){

    this.src =
    "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200&auto=format&fit=crop";

};

/* TEXT */

productName.innerText =
selectedProduct.name;

productDescription.innerText =
selectedProduct.description;

productPrice.innerText =
"$" + selectedProduct.price;

summaryAmount.innerText =
"$" + selectedProduct.price;

totalPayment.innerText =
"$" + selectedProduct.price;

/* =====================================================
   PAYMENT LINK
===================================================== */

const paymentLink =
"https://razorpay.me/@joshjessicashalyn";

/* =====================================================
   POPUP ELEMENTS
===================================================== */

const popup =
document.getElementById("popup");

const popupTitle =
document.getElementById("popupTitle");

const popupMessage =
document.getElementById("popupMessage");

const closePopup =
document.getElementById("closePopup");

/* =====================================================
   SHOW POPUP FUNCTION
===================================================== */

function showPopup(title, message){

    popupTitle.innerText = title;

    popupMessage.innerText = message;

    popup.classList.add("active");

}

/* =====================================================
   PAYMENT BUTTON
===================================================== */

const payNowBtn =
document.getElementById("payNowBtn");

payNowBtn.addEventListener("click", () => {

    /* OPEN PAYMENT PAGE */

    window.open(
        paymentLink,
        "_blank"
    );

    /* SHOW SUCCESS */

    setTimeout(() => {

        showPopup(

            "Payment Successful 🎉",

            "Your payment was completed successfully. Redirecting to Categories Page..."

        );

        /* REDIRECT */

        setTimeout(() => {

            window.location.href =
            "categories.html";

        }, 3000);

    }, 4000);

});

/* =====================================================
   CLOSE POPUP
===================================================== */

closePopup.addEventListener("click", () => {

    popup.classList.remove("active");

});

/* =====================================================
   HERO BUTTON
===================================================== */

const heroBtn =
document.querySelector(".hero-btn");

if(heroBtn){

    heroBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 700,

            behavior: "smooth"

        });

    });

}