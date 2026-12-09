// CONTACT FORM VALIDATION


const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

console.log(formFeedback);

if (contactForm && formFeedback) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Check whether all fields are valid
        if (!contactForm.checkValidity()) {

            formFeedback.textContent =
                "Please fill in all fields with a valid email address.";

            formFeedback.className = "form-feedback error";

            contactForm.reportValidity();

        } else {

            formFeedback.textContent =
                "Thank you! Your message has been submitted successfully.";

            formFeedback.className = "form-feedback success";

            contactForm.reset();

        }

    });

}

// DARK MODE / LIGHT MODE TOGGLE

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "☀️ Light Mode";
    } else {
        themeToggle.textContent = "🌙 Dark Mode";
    }

});