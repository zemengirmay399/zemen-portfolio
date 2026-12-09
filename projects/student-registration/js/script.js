const form = document.getElementById("registrationForm");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    successMessage.classList.remove("d-none");
    form.reset();

    setTimeout(function() {
        successMessage.classList.add("d-none");
    }, 5000);
});