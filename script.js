console.log("JavaScript is working!");
alert("Welcome to Fresh Eats!");

// Hamburger Menu Toggle
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("mylinks");

hamburger.addEventListener("click", () => {
    if (menu.style.display === "block") {
        menu.style.display = "none";
    } else {
        menu.style.display = "block";
    }
});

// Smooth scrolling for menu links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
        // optional: close menu on mobile after clicking
        if (window.innerWidth < 768) {
            menu.style.display = "none";
        }
    });
});

/*fade-in animation (triggers animation)*/
const faders = document.querySelectorAll(".fade-in");

function handleFade() {
    faders.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            el.classList.add("show");
        }
    });
}

window.addEventListener("scroll", handleFade);
handleFade(); // run once on page load

