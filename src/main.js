import './style.css';
import { Home } from './pages/home.js';
import { Shop } from './pages/shop.js';
import { Tarot } from './pages/tarot.js';
import { Nfc } from './pages/nfc.js';
import { Cart } from './pages/cart.js';
import { Login } from './pages/login.js';
import { Register } from './pages/register.js';
import { Navbar, Footer, BottomNav, setupNavEvents } from './components/layout.js';
import { initMagicDust } from './components/particles.js';

// --- App State ---
window.App = {
    user: JSON.parse(localStorage.getItem('auralink_user')) || null,
    cart: JSON.parse(localStorage.getItem('auralink_cart')) || [],
    save() {
        localStorage.setItem('auralink_user', JSON.stringify(this.user));
        localStorage.setItem('auralink_cart', JSON.stringify(this.cart));
        updateCartBadge();
    }
};

// --- Premium Toast System ---
window.showToast = (msg, type = 'success') => {
    const toast = document.getElementById('toast');
    if (!toast) return;

    const icons = {
        success: '✅',
        info: '🔮',
        warning: '⚠️',
        cart: '🛒',
        nfc: '📡',
        tarot: '✨'
    };

    const icon = icons[type] || icons.success;

    toast.innerHTML = `
    <div class="toast-body">
      <div class="toast-icon ${type}">
        <span>${icon}</span>
      </div>
      <span class="toast-text">${msg}</span>
    </div>
    <div class="toast-progress">
      <div class="toast-progress-bar"></div>
    </div>
  `;

    // Reset animation
    toast.classList.remove('show');
    void toast.offsetWidth; // Force reflow
    toast.classList.add('show');

    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => {
        toast.classList.remove('show');
    }, 3200);
};

// --- Cart Badge ---
function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    if (badge) {
        const count = window.App.cart.length;
        badge.textContent = count;
        badge.style.display = count > 0 ? 'flex' : 'none';
    }
}
window.updateCartBadge = updateCartBadge;

// --- Router ---
const routes = {
    '/': Home,
    '/shop': Shop,
    '/tarot': Tarot,
    '/nfc': Nfc,
    '/cart': Cart,
    '/login': Login,
    '/register': Register,
};

function router() {
    const app = document.getElementById('app');
    let rawPath = location.hash.slice(1) || '/';
    // Strip query params for route matching but keep them for the page
    let path = rawPath.split('?')[0].toLowerCase();

    const page = routes[path] || Home;

    // Fade transition
    app.style.opacity = '0';
    app.style.transform = 'translateY(8px)';

    setTimeout(() => {
        app.innerHTML = page.render();
        if (page.afterRender) page.afterRender();

        window.scrollTo({ top: 0, behavior: 'smooth' });

        requestAnimationFrame(() => {
            app.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
            app.style.opacity = '1';
            app.style.transform = 'translateY(0)';
        });
    }, 180);
}

// --- Init ---
document.addEventListener('DOMContentLoaded', () => {
    // Render layout
    document.getElementById('navbar').innerHTML = Navbar.render();
    document.getElementById('footer').innerHTML = Footer.render();

    // Inject bottom nav  
    const bottomNavEl = document.createElement('div');
    bottomNavEl.innerHTML = BottomNav.render();
    document.body.appendChild(bottomNavEl.firstElementChild);

    setupNavEvents();
    updateCartBadge();

    // Init canvas-based magic dust particles
    initMagicDust();

    // Router
    window.addEventListener('hashchange', router);
    router();
});
