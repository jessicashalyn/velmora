/* ================= HERO IMAGE ================= */

document.getElementById("heroImage").src =
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop";

/* ================= CONTACT IMAGE ================= */

document.getElementById("contactImage").src =
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop";

/* ================= HERO BUTTON ================= */

const contactBtn = document.getElementById("contactBtn");

contactBtn.addEventListener("click", () => {

    document.querySelector(".contact-section")
        .scrollIntoView({
            behavior: "smooth"
        });

});

/* ================= CONTACT FORM ================= */

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const subject = document.getElementById("subject").value.trim();

    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || subject === "" || message === "") {

        alert("Please fill all the fields!");

        return;
    }

    if (!email.includes("@") || !email.includes(".")) {

        alert("Please enter a valid email address!");

        return;
    }

    alert(
        "Thank you " +
        name +
        "! Your message has been sent successfully."
    );

    contactForm.reset();

});

/* ================= FAQ SECTION ================= */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {

    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {

        item.classList.toggle("active");

    });

});

/* ================= NEWSLETTER ================= */

const subscribeBtn = document.getElementById("subscribeBtn");

subscribeBtn.addEventListener("click", () => {

    const email =
        document.getElementById("newsletterEmail").value.trim();

    if (email === "") {

        alert("Please enter your email!");

        return;
    }

    if (!email.includes("@") || !email.includes(".")) {

        alert("Please enter a valid email address!");

        return;
    }

    alert(
        "Thank you for subscribing to The Mart!"
    );

    document.getElementById("newsletterEmail").value = "";

});