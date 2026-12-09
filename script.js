
// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

// CLOSE MENU AFTER CLICKING A LINK
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
    });
});

// DARK AND LIGHT MODE
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        themeToggle.textContent = "☾";
    } else {
        themeToggle.textContent = "☀";
    }
});

// COLOR THEME CHANGING
const colors = [
    ["#a855f7", "#38bdf8"],
    ["#3b82f6", "#06b6d4"],
    ["#22c55e", "#14b8a6"],
    ["#ec4899", "#f97316"]
];

let colorIndex = 0;

document.querySelector(".logo").addEventListener("click", (event) => {
    event.preventDefault();

    colorIndex = (colorIndex + 1) % colors.length;

    document.documentElement.style.setProperty("--accent", colors[colorIndex][0]);
    document.documentElement.style.setProperty("--accent2", colors[colorIndex][1]);

    document.querySelector("#home").scrollIntoView({ behavior: "smooth" });
});

// TYPING ANIMATION
const words = [
    "Python Programming",
    "Web Development",
    "Data Analytics",
    "Problem Solving"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typingElement = document.getElementById("typing");

function typeEffect() {
    const currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingElement.textContent = currentWord.substring(0, charIndex);

    let speed = deleting ? 55 : 100;

    if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        speed = 1200;
    } else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();

// SCROLL REVEAL ANIMATION
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");

            // Animate skill bars when visible
            entry.target.querySelectorAll(".skill-level span").forEach(bar => {
                bar.style.transform = "scaleX(1)";
            });

            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach(element => {
    revealObserver.observe(element);
});

// ACTIVE NAVIGATION LINK
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navItems.forEach(link => {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === "#" + entry.target.id
                );
            });
        }
    });
}, { threshold: 0.35 });

sections.forEach(section => {
    sectionObserver.observe(section);
});

// CONTACT FORM - OPENS EMAIL APPLICATION
document.getElementById("contactForm").addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    const receiver = "yourmail@gmail.com";

    const body =
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;

    const mailURL =
        `mailto:${receiver}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailURL;
});
