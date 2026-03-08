export const Navbar = {
  render: () => {
    return `
      <div class="nav-container container">
        <a href="#/" class="nav-brand">
          <div class="nav-brand-icon">🔮</div>
          AuraLink
        </a>
        <div class="nav-links">
          <a href="#/" class="nav-link" data-page="/">Trang Chủ</a>
          <a href="#/shop" class="nav-link" data-page="/shop">Cửa Hàng</a>
          <a href="#/tarot" class="nav-link" data-page="/tarot">Tarot Premium</a>
          <a href="#/nfc" class="nav-link" data-page="/nfc">Cổng NFC</a>
        </div>
        <div class="nav-actions">
          <a href="#/cart" class="cart-icon" title="Giỏ hàng">
            🛒 <span class="cart-badge" id="cartBadge" style="display:none">0</span>
          </a>
          <a href="#/login" class="btn btn-outline btn-sm" id="authBtn">Đăng nhập</a>
        </div>
      </div>
    `;
  }
};

export const BottomNav = {
  render: () => {
    return `
      <nav class="bottom-nav" id="bottomNav">
        <a href="#/" class="bottom-nav-item active" data-page="/">
          <span class="nav-icon">🏠</span>
          <span>Trang chủ</span>
        </a>
        <a href="#/shop" class="bottom-nav-item" data-page="/shop">
          <span class="nav-icon">💎</span>
          <span>Cửa hàng</span>
        </a>
        <a href="#/tarot" class="bottom-nav-item" data-page="/tarot">
          <span class="nav-icon">🔮</span>
          <span>Tarot</span>
        </a>
        <a href="#/nfc" class="bottom-nav-item" data-page="/nfc">
          <span class="nav-icon">📡</span>
          <span>NFC</span>
        </a>
        <a href="#/login" class="bottom-nav-item" data-page="/login">
          <span class="nav-icon">👤</span>
          <span>Cá nhân</span>
        </a>
      </nav>
    `;
  }
};

export const Footer = {
  render: () => {
    return `
      <div class="container" style="padding: 40px 0; border-top: 1px solid rgba(255,255,255,0.05); margin-top: 60px;">
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px;">
          <div>
            <span style="font-family: var(--font-display); font-size: 1.4rem; color: var(--gold-primary); font-weight: 700;">🔮 AuraLink</span>
            <p style="color: var(--text-muted); font-size: 0.8rem; margin-top: 4px;">Năng Lượng Đá Quý & Công Nghệ Tương Lai</p>
          </div>
          <div style="text-align: right;">
            <p style="color: var(--text-muted); font-size: 0.8rem;">&copy; 2026 AuraLink</p>
          </div>
        </div>
      </div>
    `;
  }
};

export function setupNavEvents() {
  // Update auth button on page load
  updateAuthButton();

  // Update active link on hash change  
  function updateActiveNav() {
    const path = (location.hash.slice(1) || '/').split('?')[0];

    // Desktop nav links
    document.querySelectorAll('.nav-link').forEach(link => {
      const linkPage = link.dataset.page;
      if (linkPage === path) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Bottom nav items
    document.querySelectorAll('.bottom-nav-item').forEach(item => {
      const itemPage = item.dataset.page;
      if (itemPage === path) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
  }

  window.addEventListener('hashchange', () => {
    updateActiveNav();
    updateAuthButton();
  });

  updateActiveNav();
}

function updateAuthButton() {
  const authBtn = document.getElementById('authBtn');
  if (!authBtn) return;

  if (window.App && window.App.user) {
    const name = window.App.user.name;
    authBtn.textContent = name;
    authBtn.href = '#/login';
  } else {
    authBtn.textContent = 'Đăng nhập';
    authBtn.href = '#/login';
  }
}
