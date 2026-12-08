const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const accountMessage = document.getElementById('account-message');

if (loginForm) {
    loginForm.addEventListener('submit', event => {
        event.preventDefault();

        accountMessage.textContent =
            'Demo login completed successfully!';

        accountMessage.style.color = 'green';

        loginForm.reset();
    });
}

if (registerForm) {
    registerForm.addEventListener('submit', event => {
        event.preventDefault();

        const password =
            document.getElementById('password').value;

        const confirmPassword =
            document.getElementById('confirmPassword').value;

        if (password !== confirmPassword) {
            accountMessage.textContent =
                'Passwords do not match.';

            accountMessage.style.color = 'red';

            return;
        }

        accountMessage.textContent =
            'Demo registration completed successfully!';

        accountMessage.style.color = 'green';

        registerForm.reset();
    });
}