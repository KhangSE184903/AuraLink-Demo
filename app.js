/* ============================================
   NFC Portal: AuraLink — App Logic
   SPA Navigation, Animations & Interactions
   ============================================ */

// ── Product Data ──
const products = [
  {
    id: 1, name: 'Móc khóa Thạch Anh Tím',
    desc: 'Tăng trực giác, thanh lọc năng lượng tiêu cực.',
    price: '250.000đ', priceNum: 250000,
    category: 'menh-thuy', badge: 'NFC ENABLED',
    img: 'images/product-amethyst.png'
  },
  {
    id: 2, name: 'Ngọc Bích Hộ Mệnh',
    desc: 'Bảo vệ, tài lộc và vượng khí cho gia chủ.',
    price: '450.000đ', priceNum: 450000,
    category: 'menh-moc', badge: 'NFC ENABLED',
    img: 'images/product-aquamarine.png'
  },
  {
    id: 3, name: 'Móc khóa Aquamarine',
    desc: 'Thanh lọc tâm trí, bình an và sáng suốt.',
    price: '320.000đ', priceNum: 320000,
    category: 'menh-thuy', badge: 'NFC ENABLED',
    img: 'images/product-aquamarine.png'
  },
  {
    id: 4, name: 'Thạch Anh Vàng Citrine',
    desc: 'Thu hút tài lộc, năng lượng dương tích cực.',
    price: '290.000đ', priceNum: 290000,
    category: 'menh-kim', badge: 'NFC ENABLED',
    img: 'images/hero-crystal.png'
  },
  {
    id: 5, name: 'Đá Mắt Hổ May Mắn',
    desc: 'Quyết đoán, tự tin và bảo vệ chủ nhân.',
    price: '280.000đ', priceNum: 280000,
    category: 'menh-kim', badge: 'BÁN CHẠY',
    img: 'images/product-amethyst.png'
  },
  {
    id: 6, name: 'Thạch Anh Hồng Tình Duyên',
    desc: 'Thu hút tình yêu, hàn gắn tổn thương.',
    price: '260.000đ', priceNum: 260000,
    category: 'menh-thuy', badge: 'NFC ENABLED',
    img: 'images/product-aquamarine.png'
  },
  {
    id: 7, name: 'Obsidian Hắc Diện',
    desc: 'Phong thủy mạnh, chống năng lượng xấu.',
    price: '350.000đ', priceNum: 350000,
    category: 'menh-moc', badge: 'NFC ENABLED',
    img: 'images/hero-crystal.png'
  },
  {
    id: 8, name: 'Labradorite Ánh Cầu Vồng',
    desc: 'Khai mở con mắt thứ ba, tăng trực giác.',
    price: '380.000đ', priceNum: 380000,
    category: 'menh-kim', badge: 'MỚI',
    img: 'images/product-amethyst.png'
  }
];

const tarotReadings = [
  {
    past: { symbol: '🗝️', name: 'Chìa Khóa', msg: 'Quá khứ đã mở ra những cánh cửa quan trọng.' },
    present: { symbol: '⚡', name: 'Sức Mạnh', msg: 'Bạn đang ở đỉnh cao năng lượng.' },
    future: { symbol: '🌟', name: 'Ngôi Sao', msg: 'Một hành trình mới đầy may mắn đang chờ đón.' }
  },
  {
    past: { symbol: '🌊', name: 'Dòng Chảy', msg: 'Những thay đổi lớn đã định hình con đường.' },
    present: { symbol: '🔥', name: 'Ngọn Lửa', msg: 'Đam mê và sáng tạo đang bùng cháy.' },
    future: { symbol: '🌈', name: 'Cầu Vồng', msg: 'Sự hài hòa sẽ đến sau mọi khó khăn.' }
  },
  {
    past: { symbol: '🍃', name: 'Chiếc Lá', msg: 'Sự buông bỏ đã mang lại bình yên.' },
    present: { symbol: '💎', name: 'Kim Cương', msg: 'Giá trị thật sự đang tỏa sáng.' },
    future: { symbol: '🕊️', name: 'Chim Bồ Câu', msg: 'Hòa bình và tình yêu sẽ ngập tràn.' }
  }
];

// ── State ──
let currentPage = 'home';
let currentCategory = 'all';
let cart = [];

// ── Initialize ──
document.addEventListener('DOMContentLoaded', () => {
  renderProducts('homeProducts', products.slice(0, 4));
  renderProducts('shopProducts', products);
  initParticles();
  initScrollReveal();
});

// ── SPA Navigation ──
function navigateTo(page) {
  if (page === currentPage) return;

  const oldPage = document.getElementById(`page-${currentPage}`);
  const newPage = document.getElementById(`page-${page}`);

  if (!newPage) return;

  // Animate out
  oldPage.style.animation = 'slideOut 0.3s ease forwards';

  setTimeout(() => {
    oldPage.classList.remove('active');
    oldPage.style.animation = '';

    newPage.classList.add('active');
    newPage.style.animation = 'slideIn 0.4s ease forwards';

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    currentPage = page;
    updateNav();

    // Re-trigger scroll reveals on new page
    setTimeout(() => {
      initScrollReveal();
      newPage.style.animation = '';
    }, 500);
  }, 300);
}

function updateNav() {
  // Update mobile bottom nav
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.toggle('active', item.dataset.page === currentPage);
  });

  // Update desktop sidebar
  document.querySelectorAll('.sidebar-item').forEach(item => {
    item.classList.toggle('active', item.dataset.page === currentPage);
  });

  // Update desktop topbar title
  const titles = {
    home: 'Trang chủ',
    shop: 'Cửa hàng AuraLink',
    tarot: 'Thánh Đường Tarot',
    nfc: 'Cổng Kết Nối NFC',
    checkout: 'Thanh Toán Bình An',
    success: 'Hoàn Tất'
  };
  const topbarTitle = document.getElementById('topbarTitle');
  if (topbarTitle) {
    topbarTitle.textContent = titles[currentPage] || 'AuraLink';
  }
}

// ── Render Products ──
function renderProducts(containerId, prods) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = prods.map(p => `
    <div class="product-card" onclick="viewProduct(${p.id})" data-category="${p.category}">
      <span class="card-badge">${p.badge}</span>
      <img src="${p.img}" alt="${p.name}" onerror="this.style.background='linear-gradient(135deg, #6B21A8, #2D033B)'; this.style.height='140px'">
      <div class="card-info">
        <h4>${p.name}</h4>
        <p class="card-desc">${p.desc}</p>
      </div>
      <div class="card-footer">
        <span class="price">${p.price}</span>
        <button class="add-btn" onclick="event.stopPropagation(); addToCart(${p.id})" title="Thêm vào giỏ">+</button>
      </div>
    </div>
  `).join('');
}

// ── Category Filter ──
function selectCategory(btn) {
  document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  currentCategory = btn.dataset.cat;
  filterProducts();
}

function filterProducts() {
  const search = document.getElementById('searchInput')?.value.toLowerCase() || '';
  let filtered = products;

  if (currentCategory !== 'all') {
    filtered = filtered.filter(p => p.category === currentCategory);
  }

  if (search) {
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(search) ||
      p.desc.toLowerCase().includes(search)
    );
  }

  renderProducts('shopProducts', filtered);
}

function loadMoreProducts() {
  showToast('🔄 Đang tải thêm sản phẩm...');
  const btn = document.getElementById('loadMoreBtn');
  btn.textContent = '⏳ Đang tải...';

  setTimeout(() => {
    const moreProducts = products.map(p => ({
      ...p,
      id: p.id + 100,
      name: p.name + ' Pro',
      price: (p.priceNum + 100000).toLocaleString('vi-VN') + 'đ'
    }));

    const container = document.getElementById('shopProducts');
    container.innerHTML += moreProducts.map(p => `
      <div class="product-card" onclick="viewProduct(${p.id})" data-category="${p.category}">
        <span class="card-badge">${p.badge}</span>
        <img src="${p.img}" alt="${p.name}" onerror="this.style.background='linear-gradient(135deg, #6B21A8, #2D033B)'; this.style.height='140px'">
        <div class="card-info">
          <h4>${p.name}</h4>
          <p class="card-desc">${p.desc}</p>
        </div>
        <div class="card-footer">
          <span class="price">${p.price}</span>
          <button class="add-btn" onclick="event.stopPropagation(); addToCart(${p.id})" title="Thêm vào giỏ">+</button>
        </div>
      </div>
    `).join('');

    btn.textContent = 'Đã tải hết sản phẩm ✓';
    btn.disabled = true;
    btn.style.opacity = '0.5';
  }, 1500);
}

// ── Cart ──
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  cart.push(product);
  showToast(`✨ Đã thêm "${product.name}" vào giỏ!`);

  // Animate the nav badge
  const navCart = document.querySelector('.nav-item[data-page="checkout"]');
  if (navCart) {
    navCart.classList.add('has-badge');
    navCart.style.animation = 'none';
    navCart.offsetHeight; // trigger reflow
    navCart.style.animation = '';
  }
}

function viewProduct(productId) {
  const product = products.find(p => p.id === productId);
  if (product) {
    showToast(`💎 ${product.name} — ${product.price}`);
  }
}

// ── Tarot ──
function startTarotReading() {
  showToast('🔮 Đang kết nối năng lượng vũ trụ...');

  const cards = document.querySelectorAll('.tarot-card');
  const reading = tarotReadings[Math.floor(Math.random() * tarotReadings.length)];

  cards.forEach((card, i) => {
    setTimeout(() => {
      card.classList.add('revealed');
      const positions = ['past', 'present', 'future'];
      const data = reading[positions[i]];
      card.querySelector('.card-symbol').textContent = data.symbol;
      card.querySelector('.card-label').textContent = data.name;
    }, (i + 1) * 600);
  });

  setTimeout(() => {
    const result = document.getElementById('tarotResult');
    result.innerHTML = `
      <div style="text-align: center; padding: 10px 0;">
        <h3 style="font-family: var(--font-display); color: var(--gold); margin-bottom: 16px;">✨ Kết quả trải bài</h3>
        <div style="display: flex; flex-direction: column; gap: 12px; text-align: left;">
          <div style="display: flex; gap: 10px; align-items: flex-start;">
            <span style="font-size: 1.5rem;">${reading.past.symbol}</span>
            <div>
              <h4 style="font-size: 0.82rem; color: var(--gold);">Quá Khứ — ${reading.past.name}</h4>
              <p style="font-size: 0.75rem; color: var(--text-secondary);">${reading.past.msg}</p>
            </div>
          </div>
          <div style="display: flex; gap: 10px; align-items: flex-start;">
            <span style="font-size: 1.5rem;">${reading.present.symbol}</span>
            <div>
              <h4 style="font-size: 0.82rem; color: var(--gold);">Hiện Tại — ${reading.present.name}</h4>
              <p style="font-size: 0.75rem; color: var(--text-secondary);">${reading.present.msg}</p>
            </div>
          </div>
          <div style="display: flex; gap: 10px; align-items: flex-start;">
            <span style="font-size: 1.5rem;">${reading.future.symbol}</span>
            <div>
              <h4 style="font-size: 0.82rem; color: var(--gold);">Tương Lai — ${reading.future.name}</h4>
              <p style="font-size: 0.75rem; color: var(--text-secondary);">${reading.future.msg}</p>
            </div>
          </div>
        </div>
        <button class="btn btn-purple" style="margin-top: 16px;" onclick="resetTarot()">🔮 Trải bài lại</button>
      </div>
    `;

    // Update cosmic message
    const messages = [
      '"Vũ trụ luôn lắng nghe — hãy mở lòng đón nhận..."',
      '"Mỗi viên đá là một câu chuyện, hãy để chúng kể cho bạn..."',
      '"Năng lượng tích cực đang tìm đến bạn, hãy kiên nhẫn..."',
      '"Trực giác là ngôn ngữ của linh hồn, hãy tin tưởng nó..."'
    ];
    const msgEl = document.querySelector('#tarotMessage p:last-child');
    if (msgEl) {
      msgEl.textContent = messages[Math.floor(Math.random() * messages.length)];
    }
  }, 2500);
}

function resetTarot() {
  const cards = document.querySelectorAll('.tarot-card');
  const symbols = ['🌙', '⭐', '☀️'];
  const labels = ['QUÁ KHỨ', 'HIỆN TẠI', 'TƯƠNG LAI'];

  cards.forEach((card, i) => {
    card.classList.remove('revealed');
    card.querySelector('.card-symbol').textContent = symbols[i];
    card.querySelector('.card-label').textContent = labels[i];
  });

  const result = document.getElementById('tarotResult');
  result.innerHTML = `
    <div style="text-align: center; padding: 20px 0;">
      <p style="color: var(--text-secondary); font-size: 0.82rem;">Vui lòng chạm NFC trên móc khóa AuraLink<br>hoặc đăng nhập tài khoản VIP để bắt đầu.</p>
      <div style="display: flex; gap: 12px; justify-content: center; margin-top: 16px;">
        <button class="btn btn-outline" onclick="showToast('✅ Đăng nhập thành công!')">Đăng nhập</button>
        <button class="btn btn-purple" onclick="startTarotReading()">🔮 Quét NFC</button>
      </div>
    </div>
  `;
}

function revealTarotCard(card, index) {
  if (!card.classList.contains('revealed')) {
    card.style.animation = 'cardReveal 0.6s ease forwards';
    card.classList.add('revealed');
    showToast('🃏 Lá bài đã được lật!');
  }
}

// ── NFC Simulation ──
function simulateNFC() {
  const btn = event.target;
  btn.textContent = '📡 Đang quét...';
  btn.disabled = true;

  // Pulse animation on crystal
  const crystal = document.querySelector('.nfc-crystal-container');
  if (crystal) {
    crystal.style.animation = 'tapBreath 0.5s ease-in-out 6';
  }

  showToast('📡 Đang kết nối NFC...');

  setTimeout(() => {
    showToast('✅ Kết nối thành công! Tarot Premium đã kích hoạt!');
    btn.textContent = '✅ Đã kết nối thành công';
    btn.style.background = 'linear-gradient(135deg, #059669, #10b981)';
    btn.classList.remove('glow');

    if (crystal) crystal.style.animation = '';

    // Show success state
    setTimeout(() => {
      btn.textContent = '📡 Mô phỏng Quét NFC';
      btn.style.background = '';
      btn.disabled = false;
      btn.classList.add('glow');
    }, 3000);
  }, 3000);
}

// ── Payment ──
function selectPayment(option) {
  document.querySelectorAll('.payment-option').forEach(o => o.classList.remove('selected'));
  option.classList.add('selected');
}

function processPayment() {
  const btn = event.target;
  btn.textContent = '⏳ Đang xử lý...';
  btn.disabled = true;

  showToast('💳 Đang xử lý thanh toán...');

  setTimeout(() => {
    // Show confetti
    createConfetti();
    navigateTo('success');
    btn.textContent = 'Thanh Toán Ngay →';
    btn.disabled = false;
  }, 2000);
}

// ── Toast ──
function showToast(message) {
  const toast = document.getElementById('toast');
  const msgEl = document.getElementById('toastMsg');
  msgEl.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

// ── Floating Particles ──
function initParticles() {
  const container = document.getElementById('bgParticles');
  const colors = ['rgba(212, 175, 55, 0.3)', 'rgba(168, 85, 247, 0.3)', 'rgba(255, 255, 255, 0.2)'];

  for (let i = 0; i < 20; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    const size = Math.random() * 4 + 1;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.background = colors[Math.floor(Math.random() * colors.length)];
    particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
    particle.style.animationDelay = (Math.random() * 10) + 's';
    container.appendChild(particle);
  }
}

// ── Scroll Reveal ──
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  reveals.forEach(el => observer.observe(el));
}

// ── Confetti ──
function createConfetti() {
  const colors = ['#D4AF37', '#A855F7', '#F0D060', '#7B2FBE', '#FFFFFF'];
  for (let i = 0; i < 50; i++) {
    const confetti = document.createElement('div');
    confetti.classList.add('confetti-piece');
    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.width = (Math.random() * 8 + 4) + 'px';
    confetti.style.height = (Math.random() * 8 + 4) + 'px';
    confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.animationDuration = (Math.random() * 2 + 1.5) + 's';
    confetti.style.animationDelay = (Math.random() * 0.5) + 's';
    confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    document.body.appendChild(confetti);

    setTimeout(() => confetti.remove(), 4000);
  }
}
