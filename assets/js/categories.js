/* ================= PRODUCTS DATA ================= */

const products = [

  {
    id: 1,
    name: "Laptop",
    category: "electronics",
    img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 2,
    name: "Smartphone",
    category: "electronics",
    img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 3,
    name: "Formal Shirt",
    category: "mens",
    img: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 4,
    name: "Casual Jacket",
    category: "mens",
    img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 5,
    name: "Perfume",
    category: "womens",
    img: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 6,
    name: "Handbag",
    category: "womens",
    img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 7,
    name: "Smart Watch",
    category: "electronics",
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 8,
    name: "Sunglasses",
    category: "mens",
    img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 9,
    name: "Cosmetics",
    category: "womens",
    img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 10,
    name: "Gaming Headset",
    category: "electronics",
    img: "https://images.unsplash.com/photo-1585298723682-7115561c51b7?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 11,
    name: "Leather Shoes",
    category: "mens",
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 12,
    name: "Evening Dress",
    category: "womens",
    img: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 13,
    name: "Camera",
    category: "electronics",
    img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 14,
    name: "Sports T-Shirt",
    category: "mens",
    img: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 15,
    name: "Jewellery Set",
    category: "womens",
    img: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=1200&auto=format&fit=crop"
  }

];

/* ================= HTML ELEMENTS ================= */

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
        src="${product.img}" 
        alt="${product.name}"
        class="product-image"
      >

      <h3>${product.name}</h3>

      <p>
        Category: ${product.category}
      </p>

      <div class="buttons">

        <button 
          class="btn shop-btn"
          onclick='buyNow(${JSON.stringify(product)})'
        >
          Shop Now
        </button>

        <a 
          href="cart.html?id=${product.id}" 
          class="btn cart-btn"
        >
          Add to Cart
        </a>

        <a 
          href="wishlist.html?id=${product.id}" 
          class="btn wishlist-btn"
        >
          Wishlist
        </a>

      </div>

    `;

    productList.appendChild(card);

  });

}

/* ================= INITIAL LOAD ================= */

displayProducts(products);

/* ================= CATEGORY FILTER ================= */

categoryFilter.addEventListener("change", () => {

  const selected =
  categoryFilter.value;

  if(selected === "all"){

    displayProducts(products);

  }else{

    displayProducts(

      products.filter(

        p => p.category === selected

      )

    );

  }

});

/* ================= SEARCH FUNCTION ================= */

searchBar.addEventListener("input", () => {

  const query =
  searchBar.value.toLowerCase();

  displayProducts(

    products.filter(

      p => p.name
      .toLowerCase()
      .includes(query)

    )

  );

});

/* ================= BUY NOW ================= */

function buyNow(product){

  localStorage.setItem(

    "selectedProduct",

    JSON.stringify(product)

  );

  window.location.href =
  "shopnow.html";

}