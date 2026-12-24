
// JAVADNF PORTFOLIO

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (event) {
        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Current year in footer
const footerText = document.querySelector(".footer-bottom p");

if (footerText) {
    footerText.textContent =
        `© ${new Date().getFullYear()} JAVADNF. All rights reserved.`;
}

// Contact button
const contactButton = document.querySelector(
    '.contact-card .primary-btn'
);

if (contactButton) {
    contactButton.addEventListener("click", function () {
        console.log("Contact button clicked!");
    });
}

// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    ".section-label, .section h2, .about-text, .skill-card, .project-card, .contact-card"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            revealObserver.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});

// CONTACT FORM
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("clientName").value;
        const email = document.getElementById("clientEmail").value;
        const project = document.getElementById("projectType").value;
        const message = document.getElementById("projectMessage").value;

        const subject = encodeURIComponent("New Project Inquiry - JAVADNF");

        const body = encodeURIComponent(
            "Name: " + name + "\n" +
            "Email: " + email + "\n" +
            "Project Type: " + project + "\n\n" +
            "Message:\n" + message
        );

        window.location.href =
            "mailto:javadimani635@gmail.com?subject=" +
            subject + "&body=" + body;
    });
}
