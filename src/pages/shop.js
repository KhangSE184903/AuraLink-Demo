const products = [
  { id: 1, name: 'Móc khóa Thạch Anh Tím', desc: 'Tăng trực giác, thanh lọc năng lượng tiêu cực.', price: 250000, category: 'Thủy', img: '/images/product-amethyst.png', hot: true },
  { id: 2, name: 'Ngọc Bích Hộ Mệnh', desc: 'Bảo vệ, tài lộc và vượng khí cho gia chủ.', price: 450000, category: 'Mộc', img: '/images/product-aquamarine.png' },
  { id: 3, name: 'Móc khóa Aquamarine', desc: 'Thanh lọc tâm trí, bình an và sáng suốt.', price: 320000, category: 'Thủy', img: '/images/product-aquamarine.png', hot: true },
  { id: 4, name: 'Thạch Anh Vàng Citrine', desc: 'Thu hút tài lộc, năng lượng dương tích cực.', price: 290000, category: 'Kim', img: '/images/hero-crystal.png', hot: true },
  { id: 5, name: 'Đá Mắt Hổ May Mắn', desc: 'Quyết đoán, tự tin và bảo vệ chủ nhân.', price: 280000, category: 'Thổ', img: '/images/product-amethyst.png', hot: true },
  { id: 6, name: 'Thạch Anh Hồng Tình Duyên', desc: 'Thu hút tình yêu, hàn gắn tổn thương.', price: 260000, category: 'Hỏa', img: '/images/product-aquamarine.png' },
  { id: 7, name: 'Obsidian Hắc Diện', desc: 'Phong thủy mạnh, chống năng lượng xấu.', price: 350000, category: 'Mộc', img: '/images/hero-crystal.png' },
  { id: 8, name: 'Labradorite Huyền Bí', desc: 'Khai mở con mắt thứ ba, tăng trực giác.', price: 380000, category: 'Kim', img: '/images/product-amethyst.png' },
  { id: 9, name: 'Đá Garnet Nhiệt Huyết', desc: 'Tăng cường sinh lực, bổ huyết.', price: 310000, category: 'Hỏa', img: '/images/product-aquamarine.png' },
  { id: 10, name: 'Đá Jasper Thổ Địa', desc: 'Ổn định tâm trí, gắn kết với đất.', price: 240000, category: 'Thổ', img: '/images/hero-crystal.png' },
  { id: 11, name: 'Đá Fluorite Trí Tuệ', desc: 'Tập trung trí óc, sáng tạo.', price: 270000, category: 'Kim', img: '/images/product-amethyst.png' },
  { id: 12, name: 'Đá Carnelian Hoạt Lực', desc: 'Tự tin, sáng tạo, tràn năng lượng.', price: 255000, category: 'Hỏa', img: '/images/product-aquamarine.png' },
];

// Make products accessible globally for cart
window._products = products;

const categoryColors = {
  'Kim': { color: '#f5c542', bg: 'rgba(245,197,66,0.08)' },
  'Mộc': { color: '#4ade80', bg: 'rgba(74,222,128,0.08)' },
  'Thủy': { color: '#60a5fa', bg: 'rgba(96,165,250,0.08)' },
  'Hỏa': { color: '#ef4444', bg: 'rgba(239,68,68,0.1)' },
  'Thổ': { color: '#a0522d', bg: 'rgba(160,82,45,0.12)' },
};

function renderProductCard(p) {
  const cc = categoryColors[p.category] || { color: '#a78bfa', bg: 'rgba(168,85,247,0.08)' };
  return `
    <div class="glass-card product-card">
      <div class="product-img-wrap">
        <span class="nfc-badge">NFC ENABLED</span>${p.hot ? '<span class="hot-badge">Bán chạy</span>' : ''}
        <img src="${p.img}" alt="${p.name}" onerror="this.style.display='none'" />
      </div>
      <div class="product-info">
        <div style="margin-bottom: 4px;">
          <span style="display: inline-flex; align-items: center; font-size: 0.65rem; color: ${cc.color}; background: ${cc.bg}; padding: 3px 8px; border-radius: 6px; letter-spacing: 0.3px; text-transform: uppercase; font-weight: 500; border: 1px solid ${cc.color}22;">
            ${p.category}
          </span>
        </div>
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.desc}</div>
      </div>
      <div class="product-footer">
        <span class="product-price">${p.price.toLocaleString('vi-VN')}₫</span>
        <button class="add-btn add-to-cart-btn" data-id="${p.id}" title="Thêm vào giỏ">+</button>
      </div>
    </div>
  `;
}

export const Shop = {
  render: () => {
    return `
      <div class="container fade-in" style="padding-top: 32px;">
        <div style="text-align: center; margin-bottom: 24px;">
          <h2 style="margin-bottom: 0;">Cửa Hàng Đá Phong Thủy</h2>
        </div>

        <!-- Search + Filters merged -->
        <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center; margin-bottom: 24px; padding: 14px 18px; border-radius: 14px; background: rgba(255,255,255,0.05); border: 1px solid rgba(212,175,55,0.15);">
          <div style="flex: 1; min-width: 220px; position: relative;">
            <span style="position: absolute; left: 14px; top: 50%; transform: translateY(-50%); font-size: 1rem;">🔍</span>
            <input type="text" placeholder="Tìm kiếm sản phẩm..." id="shop-search" style="width: 100%; padding: 10px 14px 10px 40px; border-radius: 10px; border: 1px solid rgba(212,175,55,0.25); background: rgba(0,0,0,0.25); color: var(--text-primary); font-size: 0.9rem; outline: none; transition: border-color 0.3s;" onfocus="this.style.borderColor='rgba(212,175,55,0.6)'" onblur="this.style.borderColor='rgba(212,175,55,0.25)'" />
          </div>
          <div style="display: flex; gap: 6px; flex-wrap: wrap;" id="category-filters">
            <button class="filter-pill active" data-cat="all">Tất cả</button>
            <button class="filter-pill" data-cat="Kim" style="display:inline-flex;align-items:center;gap:5px;"><span style="width:6px;height:6px;border-radius:50%;background:#f5c542;flex-shrink:0;"></span>Kim</button>
            <button class="filter-pill" data-cat="Mộc" style="display:inline-flex;align-items:center;gap:5px;"><span style="width:6px;height:6px;border-radius:50%;background:#4ade80;flex-shrink:0;"></span>Mộc</button>
            <button class="filter-pill" data-cat="Thủy" style="display:inline-flex;align-items:center;gap:5px;"><span style="width:6px;height:6px;border-radius:50%;background:#60a5fa;flex-shrink:0;"></span>Thủy</button>
            <button class="filter-pill" data-cat="Hỏa" style="display:inline-flex;align-items:center;gap:5px;"><span style="width:6px;height:6px;border-radius:50%;background:#ef4444;flex-shrink:0;"></span>Hỏa</button>
            <button class="filter-pill" data-cat="Thổ" style="display:inline-flex;align-items:center;gap:5px;"><span style="width:6px;height:6px;border-radius:50%;background:#a0522d;flex-shrink:0;"></span>Thổ</button>
          </div>
          <span style="font-size: 0.75rem; color: var(--text-muted); white-space: nowrap;" id="product-count"></span>
        </div>

        <div class="grid grid-cols-4" id="shop-grid"></div>
      </div>
    `;
  },
  afterRender: () => {
    const grid = document.getElementById('shop-grid');
    const filters = document.querySelectorAll('.filter-pill');
    const searchInput = document.getElementById('shop-search');
    const countLabel = document.getElementById('product-count');

    // Remove Vietnamese diacritics for accent-insensitive search
    function removeDiacritics(str) {
      return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D');
    }

    const renderProducts = (cat, searchTerm = '') => {
      let filtered = cat === 'all' ? [...products] : products.filter(p => p.category === cat);

      if (searchTerm) {
        const term = removeDiacritics(searchTerm.toLowerCase());
        filtered = filtered.filter(p =>
          removeDiacritics(p.name.toLowerCase()).includes(term) ||
          removeDiacritics(p.desc.toLowerCase()).includes(term) ||
          removeDiacritics(p.category.toLowerCase()).includes(term)
        );
      }

      grid.innerHTML = filtered.map(renderProductCard).join('');
      countLabel.textContent = `${filtered.length} sản phẩm`;

      // Attach add-to-cart
      document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (!window.App || !window.App.user) {
            window.showToast('Vui lòng đăng nhập để thêm sản phẩm vào giỏ hàng!', 'warning');
            setTimeout(() => { window.location.hash = '#/login'; }, 1000);
            return;
          }
          const id = parseInt(e.target.dataset.id);
          const product = products.find(p => p.id === id);
          window.App.cart.push({ ...product });
          window.App.save();
          if (window.updateCartBadge) window.updateCartBadge();
          window.showToast(`Đã thêm ${product.name} vào giỏ hàng`, 'cart');

          // Micro-animation on button
          e.target.style.transform = 'scale(1.3)';
          setTimeout(() => e.target.style.transform = '', 200);
        });
      });
    };

    renderProducts('all');

    // Filter click
    filters.forEach(btn => {
      btn.addEventListener('click', () => {
        filters.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderProducts(btn.dataset.cat, searchInput.value);
      });
    });

    // Search
    searchInput.addEventListener('input', () => {
      const activeCat = document.querySelector('.filter-pill.active')?.dataset.cat || 'all';
      renderProducts(activeCat, searchInput.value);
    });
  }
};
