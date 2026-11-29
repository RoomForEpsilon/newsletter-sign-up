const subscribeForm = document.querySelector(".subscribe-form");
subscribeForm.addEventListener("submit", (e) => {
    e.preventDefault();
    /* Toggling the pages that are displayed */
    togglePages();

    /* Writing the email */
    const emailForm = new FormData(subscribeForm);
    const userEmail = emailForm.get("user-email-address");
    const submittedEmailAddress = document.querySelector(".submitted-email-address");
    submittedEmailAddress.innerText = userEmail;
});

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
}

