// Get form and input elements
const form = document.getElementById('registrationForm');
const fullName = document.getElementById('fullName');
const email = document.getElementById('email');
const phone = document.getElementById('phone');
const zipCode = document.getElementById('zipCode');
const dob = document.getElementById('dob');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');
const terms = document.getElementById('terms');
const genderRadios = document.querySelectorAll('input[name="gender"]');

// Get error message elements
const fullNameError = document.getElementById('fullNameError');
const emailError = document.getElementById('emailError');
const phoneError = document.getElementById('phoneError');
const zipCodeError = document.getElementById('zipCodeError');
const dobError = document.getElementById('dobError');
const passwordError = document.getElementById('passwordError');
const confirmPasswordError = document.getElementById('confirmPasswordError');
const termsError = document.getElementById('termsError');
const genderError = document.getElementById('genderError');

// Success Modal elements
const successModal = document.getElementById('successModal');
const closeModal = document.getElementById('closeModal');

// Regular Expressions for validation
const nameRegex = /^[a-zA-Z\s]{4,}$/;
const emailRegex = /^[a-zA-Z0-9._%+-]+@kpriet\.ac\.in$/;
const phoneRegex = /^(\+91-)?\d{10}$/;
const zipCodeRegex = /^\d{6}$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

// --- UTILITY FUNCTIONS ---
/**
 * Displays an error message for a given field.
 * @param {HTMLElement} inputEl - The input element.
 * @param {HTMLElement} errorEl - The error message element.
 * @param {string} message - The error message to display.
 */
function showError(inputEl, errorEl, message) {
    errorEl.textContent = message;
    errorEl.style.display = 'block';
    inputEl.classList.add('input-error');
    inputEl.classList.remove('input-success');
}

/**
 * Hides the error message and shows a success state for a given field.
 * @param {HTMLElement} inputEl - The input element.
 * @param {HTMLElement} errorEl - The error message element.
 */
function showSuccess(inputEl, errorEl) {
    errorEl.textContent = '';
    errorEl.style.display = 'none';
    inputEl.classList.add('input-success');
    inputEl.classList.remove('input-error');
}

// --- VALIDATION FUNCTIONS ---

// Validate Full Name
function validateFullName() {
    if (!nameRegex.test(fullName.value.trim())) {
        showError(fullName, fullNameError, 'Full name must be at least 4 characters and contain only letters and spaces.');
        return false;
    }
    showSuccess(fullName, fullNameError);
    return true;
}

// Validate Email
function validateEmail() {
    if (!emailRegex.test(email.value.trim())) {
        showError(email, emailError, 'Please enter a valid KPRIET email address (e.g., yourname@kpriet.ac.in).');
        return false;
    }
    showSuccess(email, emailError);
    return true;
}

// Validate Phone Number
function validatePhone() {
    if (!phoneRegex.test(phone.value.trim())) {
        showError(phone, phoneError, 'Please enter a valid phone number (e.g., 9876543210 or +91-9876543210).');
        return false;
    }
    showSuccess(phone, phoneError);
    return true;
}

// Validate Zip Code
function validateZipCode() {
    if (!zipCodeRegex.test(zipCode.value.trim())) {
        showError(zipCode, zipCodeError, 'Zip code must be exactly 6 digits.');
        return false;
    }
    showSuccess(zipCode, zipCodeError);
    return true;
}

// Validate Date of Birth (Age >= 18)
function validateDOB() {
    const dobValue = dob.value;
    if (!dobValue) {
        showError(dob, dobError, 'Date of birth is required.');
        return false;
    }
    const birthDate = new Date(dobValue);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDifference = today.getMonth() - birthDate.getMonth();
    if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    if (age < 18) {
        showError(dob, dobError, 'You must be at least 18 years old.');
        return false;
    }
    showSuccess(dob, dobError);
    return true;
}

// Validate Password
function validatePassword() {
    if (!passwordRegex.test(password.value)) {
        showError(password, passwordError, 'Password must be at least 8 characters, with one uppercase, one lowercase, one digit, and one special character.');
        return false;
    }
    showSuccess(password, passwordError);
    return true;
}

// Validate Confirm Password
function validateConfirmPassword() {
    if (password.value !== confirmPassword.value || confirmPassword.value === '') {
        showError(confirmPassword, confirmPasswordError, 'Passwords do not match.');
        return false;
    }
    showSuccess(confirmPassword, confirmPasswordError);
    return true;
}

// Validate Gender
function validateGender() {
    const isChecked = Array.from(genderRadios).some(radio => radio.checked);
    if (!isChecked) {
        genderError.textContent = 'Please select your gender.';
        genderError.style.display = 'block';
        return false;
    }
    genderError.style.display = 'none';
    return true;
}

// Validate Terms and Conditions
function validateTerms() {
    if (!terms.checked) {
        termsError.textContent = 'You must accept the terms and conditions.';
        termsError.style.display = 'block';
        return false;
    }
    termsError.style.display = 'none';
    return true;
}

// --- EVENT LISTENERS ---

// Add real-time validation on input
fullName.addEventListener('input', validateFullName);
email.addEventListener('input', validateEmail);
phone.addEventListener('input', validatePhone);
zipCode.addEventListener('input', validateZipCode);
dob.addEventListener('input', validateDOB);
password.addEventListener('input', validatePassword);
confirmPassword.addEventListener('input', validateConfirmPassword);
terms.addEventListener('change', validateTerms);
genderRadios.forEach(radio => radio.addEventListener('change', validateGender));


// Handle form submission
form.addEventListener('submit', (event) => {
    // Prevent the default form submission
    event.preventDefault();

    // Run all validation functions
    const isFullNameValid = validateFullName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    const isZipCodeValid = validateZipCode();
    const isDobValid = validateDOB();
    const isPasswordValid = validatePassword();
    const isConfirmPasswordValid = validateConfirmPassword();
    const isGenderValid = validateGender();
    const isTermsValid = validateTerms();

    // Check if the entire form is valid
    if (isFullNameValid && isEmailValid && isPhoneValid && isZipCodeValid && isDobValid && isPasswordValid && isConfirmPasswordValid && isGenderValid && isTermsValid) {
        // If valid, show success message
        successModal.classList.remove('hidden');
    }
});

// Close the success modal
closeModal.addEventListener('click', () => {
    successModal.classList.add('hidden');
    form.reset(); // Reset the form fields
    // Remove success/error styling from all inputs
    const inputs = form.querySelectorAll('input');
    inputs.forEach(input => {
        input.classList.remove('input-success', 'input-error');
    });
});
