/* ================= HERO IMAGE ================= */

document.getElementById("heroImage").src =
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop";

/* ================= SAMPLE PRODUCTS ================= */

if (!localStorage.getItem("cart")) {

    const sampleCart = [

        {
            id: 1,
            name: "Elegant Women Dress",
            category: "Women Fashion",
            price: 95.50,
            quantity: 1,
            image:
                "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1000&auto=format&fit=crop"
        },

        {
            id: 2,
            name: "Premium Winter Sweater",
            category: "Winter Collection",
            price: 120.00,
            quantity: 1,
            image:
                "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1000&auto=format&fit=crop"
        }

    ];

    localStorage.setItem(
        "cart",
        JSON.stringify(sampleCart)
    );

}

/* ================= ELEMENTS ================= */

const cartItems =
    document.getElementById("cartItems");

const subtotal =
    document.getElementById("subtotal");

const tax =
    document.getElementById("tax");

const total =
    document.getElementById("total");

const cartCount =
    document.getElementById("cartCount");

const emptyCart =
    document.getElementById("emptyCart");

const popup =
    document.getElementById("popup");

const popupTitle =
    document.getElementById("popupTitle");

const popupMessage =
    document.getElementById("popupMessage");

const closePopup =
    document.getElementById("closePopup");

/* ================= POPUP ================= */

function showPopup(title, message) {

    popupTitle.innerText = title;

    popupMessage.innerText = message;

    popup.classList.add("active");

}

closePopup.addEventListener("click", () => {

    popup.classList.remove("active");

});

/* ================= GET CART ================= */

function getCart() {

    return JSON.parse(
        localStorage.getItem("cart")
    ) || [];

}

/* ================= SAVE CART ================= */

function saveCart(cart) {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

}

/* ================= RENDER CART ================= */

function renderCart() {

    const cart = getCart();

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        emptyCart.style.display = "block";

        subtotal.innerText = "$0.00";
        tax.innerText = "$0.00";
        total.innerText = "$0.00";

        cartCount.innerText = "0 Items";

        return;

    }

    emptyCart.style.display = "none";

    let subtotalValue = 0;

    cart.forEach((item) => {

        subtotalValue +=
            item.price * item.quantity;

        cartItems.innerHTML += `

        <div class="cart-item">

            <img src="${item.image}" alt="Product">

            <div class="item-details">

                <h3>${item.name}</h3>

                <p>${item.category}</p>

                <div class="price">
                    $${item.price.toFixed(2)}
                </div>

                <div class="quantity-box">

                    <button class="quantity-btn"
                        onclick="decreaseQuantity(${item.id})">
                        -
                    </button>

                    <span class="quantity-number">
                        ${item.quantity}
                    </span>

                    <button class="quantity-btn"
                        onclick="increaseQuantity(${item.id})">
                        +
                    </button>

                </div>

                <button class="remove-btn"
                    onclick="removeItem(${item.id})">

                    Remove Item

                </button>

            </div>

        </div>

        `;

    });

    const taxValue =
        subtotalValue * 0.05;

    const shippingValue =
        subtotalValue > 0 ? 10 : 0;

    const totalValue =
        subtotalValue +
        taxValue +
        shippingValue;

    subtotal.innerText =
        "$" + subtotalValue.toFixed(2);

    tax.innerText =
        "$" + taxValue.toFixed(2);

    total.innerText =
        "$" + totalValue.toFixed(2);

    cartCount.innerText =
        cart.length + " Items";

}

/* ================= QUANTITY ================= */

function increaseQuantity(id) {

    const cart = getCart();

    const item = cart.find(
        (product) => product.id === id
    );

    item.quantity++;

    saveCart(cart);

    renderCart();

}

function decreaseQuantity(id) {

    const cart = getCart();

    const item = cart.find(
        (product) => product.id === id
    );

    if (item.quantity > 1) {

        item.quantity--;

    }

    saveCart(cart);

    renderCart();

}

/* ================= REMOVE ITEM ================= */

function removeItem(id) {

    let cart = getCart();

    cart =
        cart.filter(
            (product) => product.id !== id
        );

    saveCart(cart);

    renderCart();

    showPopup(
        "Item Removed",
        "Product removed from your cart."
    );

}

/* ================= CHECKOUT ================= */

document.getElementById("checkoutBtn")
    .addEventListener("click", () => {

        const cart = getCart();

        if (cart.length === 0) {

            showPopup(
                "Cart Empty",
                "Please add products before checkout."
            );

            return;

        }

        showPopup(
            "Order Successful",
            "Your order has been placed successfully!"
        );

        localStorage.removeItem("cart");

        renderCart();

    });

/* ================= INITIAL LOAD ================= */

renderCart();