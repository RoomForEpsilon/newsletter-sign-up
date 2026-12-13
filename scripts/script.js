
const subscribeForm = document.querySelector(".subscribe-form");

subscribeForm.addEventListener("submit", (e) => {
    e.preventDefault();
    /* Checking if email is valid */
    if (isEmailValid()) {

        /* Writing the email */
        const emailForm = new FormData(subscribeForm);
        const userEmail = emailForm.get("user-email-address-input");
        const submittedEmailAddress = document.querySelector(".submitted-email-address");
        submittedEmailAddress.innerText = userEmail;

        togglePages();

    }
});

function isEmailValid() {
    const userEmailInput = document.getElementById("user-email-input");
    if (userEmailInput.validity.typeMismatch || userEmailInput.validity.valueMissing) {
        userEmailInput.setCustomValidity("Enter a valid email");
        userEmailInput.setAttribute("aria-invalid", "true");
       
        if (document.querySelector(".valid-email-label") === null) {

            const errorMessage = document.createElement("span");
            errorMessage.innerText = "Valid email required";
            errorMessage.classList.add("valid-email-label");
            errorMessage.classList.add("text-preset-2");
            errorMessage.setAttribute("id", "email-error-message");

            userEmailInput.setAttribute("aria-describedby", "email-error-message");


            const emailLabelContainer = document.querySelector(".email-label-container");
            emailLabelContainer.appendChild(errorMessage);
        }

        userEmailInput.focus();
        return false;

    } else {

        userEmailInput.setCustomValidity("");
        userEmailInput.removeAttribute("aria-invalid");
        userEmailInput.removeAttribute("aria-describedby");
        const errorMessage = document.getElementById("email-error-message");
        if (errorMessage !== null) {
            errorMessage.remove(); 
        }
        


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

