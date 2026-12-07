'use strict';

// Preserve an existing analytics queue, if one is already present.
window.dataLayer = window.dataLayer || [];

const form = document.getElementById('signup-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const successMessage = document.getElementById('success-message');
const submitButton = form.querySelector('button[type="submit"]');
const signupCard = document.getElementById('signup');
const signupView = document.getElementById('signup-view');
const signupSuccess = document.getElementById('signup-success');
const welcomeHeading = document.getElementById('welcome-heading');
const welcomeName = document.getElementById('welcome-name');
const logoutButton = document.getElementById('logout-button');

function showError(input, message) {
    document.getElementById(`${input.id}-error`).textContent = message;
    if (message) {
        input.setAttribute('aria-invalid', 'true');
    } else {
        input.removeAttribute('aria-invalid');
    }
}

function validateName() {
    return nameInput.value.trim() ? '' : 'Please enter your name.';
}

function validateEmail() {
    const email = emailInput.value.trim();
    if (!email) {
        return 'Please enter your email address.';
    }
    // Native email validity plus a dotted domain for this public signup form.
    if (!emailInput.validity.valid || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return 'Please enter a valid email address.';
    }
    return '';
}

function handleSubmit(event) {
    event.preventDefault();
    successMessage.textContent = '';

    const nameError = validateName();
    const emailError = validateEmail();
    showError(nameInput, nameError);
    showError(emailInput, emailError);

    if (nameError || emailError) {
        (nameError ? nameInput : emailInput).focus();
        return;
    }

    const name = nameInput.value.trim();
    signupCard.style.minHeight = `${Math.ceil(signupCard.getBoundingClientRect().height)}px`;
    window.dataLayer.push({event: "generate_lead", plan: "starter"});
    form.reset();
    welcomeName.textContent = name;
    signupView.hidden = true;
    signupSuccess.hidden = false;
    successMessage.textContent = 'Success! Your signup is complete.';
    welcomeHeading.focus();
}

form.addEventListener('submit', handleSubmit);

logoutButton.addEventListener('click', () => {
    signupSuccess.hidden = true;
    signupView.hidden = false;
    successMessage.textContent = '';
    welcomeName.textContent = '';
    signupCard.style.minHeight = '';
    nameInput.focus();
});

// Revalidate previously invalid fields as the user corrects them.
for (const [input, validate] of [[nameInput, validateName], [emailInput, validateEmail]]) {
    input.addEventListener('input', () => {
        successMessage.textContent = '';
        if (input.hasAttribute('aria-invalid')) {
            showError(input, validate());
        }
    });
}

submitButton.disabled = false;
