/* ================= HERO IMAGE ================= */

document.getElementById("heroImage").src =
    "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200&auto=format&fit=crop";

/* ================= ABOUT IMAGE ================= */

document.getElementById("aboutImage").src =
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200&auto=format&fit=crop";

/* ================= TEAM IMAGES ================= */

document.getElementById("team1").src =
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1000&auto=format&fit=crop";

document.getElementById("team2").src =
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1000&auto=format&fit=crop";

document.getElementById("team3").src =
    "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=1000&auto=format&fit=crop";

/* ================= NEWSLETTER BUTTON ================= */

const subscribeButton = document.querySelector(".newsletter-box button");

subscribeButton.addEventListener("click", () => {

    const input = document.querySelector(".newsletter-box input");

    if (input.value.trim() === "") {

        alert("Please enter your email address!");

    } else {

        alert("Thank you for subscribing to The Mart!");

        input.value = "";
    }

});