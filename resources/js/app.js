

import Alpine from 'alpinejs';

window.Alpine = Alpine;

Alpine.start();
const authModal = document.getElementById('auth-modal');
const openAuth = document.getElementById('open-auth');
const closeAuth = document.getElementById('close-auth');

if (authModal && openAuth && closeAuth) {
    openAuth.addEventListener('click', () => {
        authModal.classList.remove('hidden');
        authModal.classList.add('flex');
    });

    closeAuth.addEventListener('click', () => {
        authModal.classList.add('hidden');
        authModal.classList.remove('flex');
    });

    authModal.addEventListener('click', (event) => {
        if (event.target === authModal) {
            authModal.classList.add('hidden');
            authModal.classList.remove('flex');
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            authModal.classList.add('hidden');
            authModal.classList.remove('flex');
        }
    });
}
const loginContainer = document.getElementById('login-form-container');
const registerContainer = document.getElementById('register-form-container');
const showRegister = document.getElementById('show-register');
const showLogin = document.getElementById('show-login');

if (loginContainer && registerContainer && showRegister && showLogin) {
    showRegister.addEventListener('click', () => {
        loginContainer.classList.add('hidden');
        registerContainer.classList.remove('hidden');
    });

    showLogin.addEventListener('click', () => {
        registerContainer.classList.add('hidden');
        loginContainer.classList.remove('hidden');
    });
}
document.addEventListener('click', async (event) => {
    const button = event.target.closest('[data-add-url]');

    if (!button) return;

    event.preventDefault();

    // Для гостей открываем форму авторизации
    if (button.dataset.authenticated === 'false') {
        const redirectInput = document.getElementById('login-redirect-to');

        if (redirectInput) {
            redirectInput.value = window.location.pathname + window.location.search + window.location.hash;
        }

        if (authModal) {
            authModal.classList.remove('hidden');
            authModal.classList.add('flex');
        }
        return;
    }

    const isFavorite = button.dataset.favorite === 'true';

    const url = isFavorite
        ? button.dataset.removeUrl
        : button.dataset.addUrl;

    try {
        const response = await fetch(url, {
            headers: {
                'Accept': 'application/json',
                'X-Requested-With': 'XMLHttpRequest'
            },
            credentials: 'same-origin'
        });

        if (!response.ok) {
            throw new Error('Favorite request failed');
        }

        // Меняем состояние кнопки
        button.dataset.favorite = isFavorite ? 'false' : 'true';
        const wishlistLabel = button.querySelector('.wishlist-label');

        if (wishlistLabel) {
            wishlistLabel.textContent = isFavorite
                ? 'Add to Wishlist'
                : 'Remove from Wishlist';
        }

        // Меняем цвет сердечка
        button.classList.toggle('text-[#a8844d]', !isFavorite);
        button.classList.toggle('text-white', isFavorite);
        button.classList.toggle('hover:text-[#a8844d]', isFavorite);

        // Меняем заливку SVG
        const heart = button.querySelector('svg');
        heart.setAttribute('fill', isFavorite ? 'none' : 'currentColor');

    } catch (error) {
        console.error('Error updating favorites:', error);
    }
});