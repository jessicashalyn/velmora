/* ================= HERO IMAGES ================= */

document.getElementById("heroImage").src =
"https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200&auto=format&fit=crop";

document.getElementById("featuredImage").src =
"https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200&auto=format&fit=crop";

/* ================= BLOG DATA ================= */

const blogs = [

{
    image:
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop",

    date:"APRIL 12, 2026",

    title:"Top 10 Fashion Trends To Watch This Season",

    description:
    "Discover the newest runway-inspired looks transforming the fashion industry this year."
},

{
    image:
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop",

    date:"APRIL 18, 2026",

    title:"Luxury Streetwear Is Taking Over Modern Fashion",

    description:
    "Explore how premium streetwear blends comfort and elegance into everyday lifestyle."
},

{
    image:
    "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=1200&auto=format&fit=crop",

    date:"APRIL 22, 2026",

    title:"Minimal Style With Maximum Confidence",

    description:
    "Learn how modern minimal fashion creates timeless elegance with simple combinations."
},

{
    image:
    "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200&auto=format&fit=crop",

    date:"APRIL 26, 2026",

    title:"The Rise Of Sustainable Fashion Brands",

    description:
    "Eco-friendly collections are reshaping the future of global fashion industries."
},

{
    image:
    "https://images.unsplash.com/photo-1503342394128-c104d54dba01?q=80&w=1200&auto=format&fit=crop",

    date:"MAY 01, 2026",

    title:"Why Oversized Fashion Still Dominates 2026",

    description:
    "Oversized fits continue to influence street style and premium fashion collections."
},

{
    image:
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop",

    date:"MAY 05, 2026",

    title:"Fashion Accessories That Complete Your Look",

    description:
    "From jewellery to handbags, accessories define personality and elegance."
}

];

/* ================= RENDER BLOGS ================= */

const blogContainer =
document.getElementById("blogContainer");

function renderBlogs(blogArray){

    blogContainer.innerHTML = "";

    blogArray.forEach((blog)=>{

        blogContainer.innerHTML += `

        <div class="blog-card">

            <img src="${blog.image}" alt="Blog">

            <div class="blog-content">

                <div class="blog-date">
                    ${blog.date}
                </div>

                <h3>
                    ${blog.title}
                </h3>

                <p>
                    ${blog.description}
                </p>

                <button class="read-btn">
                    Read More
                </button>

            </div>

        </div>

        `;

    });

}

renderBlogs(blogs);

/* ================= SEARCH FUNCTION ================= */

const searchInput =
document.getElementById("searchInput");

const searchBtn =
document.getElementById("searchBtn");

searchBtn.addEventListener("click", ()=>{

    const searchValue =
    searchInput.value.toLowerCase();

    const filteredBlogs =
    blogs.filter((blog)=>

        blog.title.toLowerCase().includes(searchValue)

    );

    renderBlogs(filteredBlogs);

});

/* ================= HERO BUTTON ================= */

document.getElementById("exploreBtn")
.addEventListener("click", ()=>{

    document.querySelector(".blog-section")
    .scrollIntoView({
        behavior:"smooth"
    });

});

/* ================= NEWSLETTER ================= */

const subscribeBtn =
document.getElementById("subscribeBtn");

subscribeBtn.addEventListener("click", ()=>{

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
        "Thank you for subscribing to The Mart!"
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

closePopup.addEventListener("click", ()=>{

    popup.classList.remove("active");

});

/* ================= READ MORE BUTTON ================= */

document.addEventListener("click",(event)=>{

    if(event.target.classList.contains("read-btn")){

        showPopup(
            "Fashion Article",
            "Full article page will be connected dynamically."
        );

    }

});