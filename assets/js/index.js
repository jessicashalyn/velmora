// ================= PRODUCT DATA =================

const newArrivalsData = [
  {
    title: "Pink Floral Dress",
    brand: "Fashion Hub",
    price: 95,
    oldPrice: 120,
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1000&auto=format&fit=crop"
  },

  {
    title: "Stylish Hand Bag",
    brand: "Luxury Style",
    price: 80,
    oldPrice: 100,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1000&auto=format&fit=crop"
  },

  {
    title: "White Sneakers",
    brand: "Urban Walk",
    price: 65,
    oldPrice: 90,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000&auto=format&fit=crop"
  },

  {
    title: "Rose Gold Watch",
    brand: "Elite Time",
    price: 120,
    oldPrice: 150,
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=1000&auto=format&fit=crop"
  }
];

const topRatedData = [
  {
    title: "Elegant Heels",
    brand: "Fashion Queen",
    price: 70,
    oldPrice: 95,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=1000&auto=format&fit=crop"
  },

  {
    title: "Premium Jacket",
    brand: "Winter Club",
    price: 130,
    oldPrice: 180,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop"
  },

  {
    title: "Beauty Essentials",
    brand: "Glow Up",
    price: 45,
    oldPrice: 60,
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1000&auto=format&fit=crop"
  },

  {
    title: "Luxury Sunglasses",
    brand: "Sun Style",
    price: 50,
    oldPrice: 75,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1000&auto=format&fit=crop"
  }
];

const blogData = [
  {
    title: "Top Fashion Trends 2025",
    desc: "Explore the latest fashion trends dominating this year."
  },

  {
    title: "How To Style Sneakers",
    desc: "Easy outfit ideas to style your favorite sneakers."
  },

  {
    title: "Luxury Watch Collection",
    desc: "Best premium watches every fashion lover must own."
  }
];

// ================= RENDER PRODUCTS =================

function renderProducts(containerId, products){

  const container = document.getElementById(containerId);

  container.innerHTML = products.map(product => `
  
    <div class="product-card">

      <img src="${product.image}" alt="${product.title}">

      <div class="product-info">

        <div class="product-title">${product.title}</div>

        <div class="product-brand">${product.brand}</div>

        <div class="price">
          <span class="current">$${product.price}</span>
          <span class="old">$${product.oldPrice}</span>
        </div>

      </div>

    </div>

  `).join('');
}

// ================= BLOG =================

function renderBlogs(){

  const blogGrid = document.getElementById('blogGrid');

  blogGrid.innerHTML = blogData.map(blog => `

    <div class="blog-card">
      <h3>${blog.title}</h3>
      <p>${blog.desc}</p>
    </div>

  `).join('');
}

// ================= SLIDESHOW =================

const slides = document.querySelectorAll('.slide');

let currentSlide = 0;

function showSlide(index){

  slides.forEach((slide,i)=>{
    slide.classList.remove('active');

    if(i === index){
      slide.classList.add('active');
    }
  });
}

function nextSlide(){

  currentSlide++;

  if(currentSlide >= slides.length){
    currentSlide = 0;
  }

  showSlide(currentSlide);
}

setInterval(nextSlide, 4000);

// ================= COUNTDOWN =================

function startCountdown(){

  let targetDate = new Date();

  targetDate.setDate(targetDate.getDate() + 2);

  function updateTimer(){

    const now = new Date();

    const diff = targetDate - now;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);

    const mins = Math.floor((diff / 1000 / 60) % 60);

    const secs = Math.floor((diff / 1000) % 60);

    document.getElementById('days').innerText = days;
    document.getElementById('hours').innerText = hours;
    document.getElementById('mins').innerText = mins;
    document.getElementById('secs').innerText = secs;
  }

  updateTimer();

  setInterval(updateTimer,1000);
}

startCountdown();

// ================= BUTTON ACTIONS =================

document.getElementById('heroShopBtn').addEventListener('click',()=>{
  alert("Explore our latest fashion collection!");
});

document.getElementById('dealsShopBtn').addEventListener('click',()=>{
  alert("Hot deals activated!");
});

// ================= INITIAL LOAD =================

renderProducts('newArrivalsGrid', newArrivalsData);

renderProducts('topRatedGrid', topRatedData);

renderBlogs();

function buyNow(product){

    localStorage.setItem(

        "selectedProduct",

        JSON.stringify(product)

    );

    window.location.href =
    "shopnow.html";

}