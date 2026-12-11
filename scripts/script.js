
const subscribeForm = document.querySelector(".subscribe-form");

subscribeForm.addEventListener("submit", (e) => {
    e.preventDefault();
    /* Checking if email is valid */
    if (isEmailValid()) {
        togglePages();

        /* Writing the email */
        const emailForm = new FormData(subscribeForm);
        const userEmail = emailForm.get("user-email-address-input");
        const submittedEmailAddress = document.querySelector(".submitted-email-address");
        submittedEmailAddress.innerText = userEmail;
    }
    console.log("Submit ended");
});

function isEmailValid() {
    const userEmailInput = document.getElementById("user-email-input");
    if (userEmailInput.validity.typeMismatch || userEmailInput.validity.valueMissing) {
        userEmailInput.setCustomValidity("Enter a valid email");
       
        if (document.querySelector(".valid-email-label") === null) {

            const newLabel = document.createElement("label");
            newLabel.innerText = "Valid email required";
            newLabel.classList.add("valid-email-label");
            newLabel.classList.add("text-preset-2");
            newLabel.setAttribute("for", "user-email-input");

            const emailLabelContainer = document.querySelector(".email-label-container");
            emailLabelContainer.appendChild(newLabel);
        }
        return false;

    } else {
        userEmailInput.setCustomValidity("");
        return true;
    }
}

const dismissButton = document.querySelector(".dismiss-button");
dismissButton.addEventListener("click", (e) => {
    e.preventDefault();
    togglePages(); 
});

function togglePages() {
    const successMessageContainer = document.querySelector(".success-message-container");
    const isHidden = successMessageContainer.hidden;
    successMessageContainer.toggleAttribute("hidden", !isHidden);
    const signUpFormContainer = document.querySelector(".sign-up-form-container");
    signUpFormContainer.toggleAttribute("hidden", isHidden);
    const submitButton = document.querySelector(".submit-button");
    const successHeading = document.querySelector(".success-message-container h1");
        isHidden ? successHeading.focus() : submitButton.focus();
}

