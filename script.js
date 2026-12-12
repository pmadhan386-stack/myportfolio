
// ================================
// CONTACT FORM
// ================================

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const submitButton = document.getElementById("sendBtn");

        const formData = {
            name: document.getElementById("name").value.trim(),
            email: document.getElementById("email").value.trim(),
            subject: document.getElementById("subject").value.trim(),
            message: document.getElementById("message").value.trim()
        };

        if (!formData.name || !formData.email || !formData.message) {
            formStatus.textContent = "Please fill in all required fields.";
            formStatus.style.color = "red";
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        formStatus.textContent = "";

        try {

            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Unable to send message.");
            }

            formStatus.textContent = result.message;
            formStatus.style.color = "green";

            contactForm.reset();

        } catch (error) {

            console.error("Contact form error:", error);

            formStatus.textContent =
                error.message || "Server error. Please try again.";

            formStatus.style.color = "red";

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = "Send Message ↗";

        }

    });

}


// ================================
// SCROLL REVEAL ANIMATION
// ================================

const revealElements = document.querySelectorAll(
    ".about-content, .skill-item, .project-card, .contact-container"
);

revealElements.forEach(element => {
    element.style.opacity = "0";
    element.style.transform = "translateY(35px)";
    element.style.transition = "all 0.8s ease";
});

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    observer.observe(element);
});


// ================================
// NAVIGATION CLICK EFFECT
// ================================

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(link => {

    link.addEventListener("click", function () {

        navigationLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});


// ================================
// BUTTON CLICK EFFECT
// ================================

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {

    button.addEventListener("click", function () {

        this.style.transform = "scale(0.96)";

        setTimeout(() => {
            this.style.transform = "";
        }, 150);

    });

});

console.log("Portfolio JavaScript loaded successfully!");
