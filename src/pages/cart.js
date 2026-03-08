export const Cart = {
  render: () => {
    const rawCart = window.App ? window.App.cart : [];
    const user = window.App ? window.App.user : null;
    // Look up phone from registered accounts
    const accounts = JSON.parse(localStorage.getItem('auralink_accounts') || '[]');
    const accountData = user ? accounts.find(a => a.email === user.email) : null;
    const userPhone = accountData && accountData.phone ? accountData.phone : '';

    if (rawCart.length === 0) {
      return `
        <div class="container fade-in" style="padding-top: 80px; text-align: center; min-height: 60vh;">
          <div style="font-size: 4rem; margin-bottom: 16px; opacity: 0.3;">🛒</div>
          <h2 style="margin-bottom: 12px;">Giỏ hàng trống</h2>
          <p style="color: var(--text-secondary); margin-bottom: 24px; font-size: 0.9rem;">Hãy khám phá bộ sưu tập đá phong thủy để tìm viên đá cộng hưởng với bạn.</p>
          <a href="#/shop" class="btn btn-primary">Khám phá cửa hàng →</a>
        </div>
      `;
    }

    // Group cart items by name + price (same product)
    const grouped = [];
    rawCart.forEach(item => {
      const existing = grouped.find(g => g.name === item.name && g.price === item.price);
      if (existing) {
        existing.qty++;
      } else {
        grouped.push({ ...item, qty: 1 });
      }
    });

    const total = rawCart.reduce((sum, item) => sum + item.price, 0);

    return `
      <div class="container fade-in" style="padding-top: 32px;">
        <div style="text-align: center; margin-bottom: 32px;">
          <span class="section-label">🛒 THANH TOÁN BÌNH AN</span>
          <h2 style="margin-bottom: 0;">Xác nhận đơn hàng</h2>
          <p style="color: var(--text-secondary); font-size: 0.85rem; margin-top: 8px;">Kiểm tra thông tin trước khi hoàn tất</p>
        </div>

        <div class="grid grid-cols-2" style="gap: 32px; align-items: start; max-width: 960px; margin: 0 auto;">
          <!-- Left: Order Summary -->
          <div>
            <!-- Products in Cart (grouped) -->
            <div class="glass-card" style="margin-bottom: 16px;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
                <h3 style="margin-bottom: 0; font-family: var(--font-body); font-size: 1rem;">Đơn hàng (${rawCart.length} sản phẩm)</h3>
              </div>
              <div style="display: flex; flex-direction: column; gap: 12px;">
                ${grouped.map((item, idx) => `
                  <div data-product-idx="${idx}" style="display: flex; gap: 12px; align-items: center; padding: 10px; border-radius: 10px; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.04);">
                    <div style="width: 50px; height: 50px; background: rgba(0,0,0,0.3); border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                      <img src="${item.img}" style="max-width: 80%; max-height: 80%;" onerror="this.style.display='none'" />
                    </div>
                    <div style="flex: 1; min-width: 0;">
                      <p style="font-size: 0.85rem; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${item.name}</p>
                      <p style="font-size: 0.7rem; color: var(--text-muted);">Mệnh ${item.category}</p>
                      <!-- Quantity controls -->
                      <div style="display: flex; align-items: center; gap: 8px; margin-top: 6px;">
                        <button class="qty-btn qty-minus" data-idx="${idx}" data-name="${item.name}" data-price="${item.price}" style="width: 26px; height: 26px; border-radius: 6px; border: 1px solid rgba(255,255,255,0.15); background: rgba(255,255,255,0.05); color: var(--text-primary); cursor: pointer; font-size: 0.9rem; display: flex; align-items: center; justify-content: center;">−</button>
                        <span id="qty-display-${idx}" style="font-size: 0.85rem; font-weight: 600; min-width: 20px; text-align: center;">${item.qty}</span>
                        <button class="qty-btn qty-plus" data-idx="${idx}" data-name="${item.name}" data-price="${item.price}" style="width: 26px; height: 26px; border-radius: 6px; border: 1px solid rgba(212,175,55,0.3); background: rgba(212,175,55,0.1); color: var(--gold-primary); cursor: pointer; font-size: 0.9rem; display: flex; align-items: center; justify-content: center;">+</button>
                      </div>
                    </div>
                    <div style="text-align: right; flex-shrink: 0;">
                      <p id="item-total-${idx}" style="color: var(--gold-primary); font-weight: 700; font-size: 0.9rem;">${(item.price * item.qty).toLocaleString('vi-VN')}₫</p>
                      <p id="item-detail-${idx}" style="font-size: 0.68rem; color: var(--text-muted);">${item.qty > 1 ? item.price.toLocaleString('vi-VN') + '₫ x ' + item.qty : ''}</p>
                      <button class="remove-all-btn" data-name="${item.name}" data-price="${item.price}" style="background: none; border: none; color: #ef4444; font-size: 0.75rem; cursor: pointer; margin-top: 2px;">Xóa</button>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- Discount Code -->
            <div class="glass-card" style="margin-bottom: 16px;">
              <h4 style="margin-bottom: 10px; font-family: var(--font-body); font-size: 0.9rem; font-weight: 600;">🎫 Mã giảm giá</h4>
              <div style="display: flex; gap: 8px;">
                <input type="text" id="discount-code" class="form-input" placeholder="Nhập mã giảm giá..." style="flex: 1; margin: 0;" />
                <button id="apply-discount-btn" class="btn btn-primary btn-sm" style="white-space: nowrap; padding: 10px 18px;">Áp dụng</button>
              </div>
              <div id="discount-result" style="margin-top: 8px; font-size: 0.78rem;"></div>
            </div>

            <!-- Pricing Summary -->
            <div class="glass-card" style="border-color: rgba(212,175,55,0.2);">
              <div style="display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 0.85rem;">
                <span style="color: var(--text-muted);">Tạm tính</span>
                <span>${total.toLocaleString('vi-VN')} VND</span>
              </div>
              <div style="display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 0.85rem;">
                <span style="color: var(--text-muted);">Phí vận chuyển</span>
                <span style="color: var(--green-badge);">Miễn phí</span>
              </div>
              <div id="discount-row" style="display: none; justify-content: space-between; margin-bottom: 8px; font-size: 0.85rem;">
                <span style="color: var(--text-muted);">Giảm giá (<span id="discount-code-display"></span>)</span>
                <span style="color: var(--green-badge);" id="discount-amount">-0 VND</span>
              </div>
              <div style="border-top: 1px solid rgba(255,255,255,0.06); margin-top: 12px; padding-top: 12px; display: flex; justify-content: space-between; font-size: 1rem; font-weight: 700;">
                <span>Tổng thanh toán</span>
                <span style="color: var(--gold-light);" id="final-total">${total.toLocaleString('vi-VN')} VND</span>
              </div>
            </div>
          </div>

          <!-- Right: Checkout Form -->
          <div class="glass-card" id="checkout-form-container">
            <h3 style="margin-bottom: 16px; font-family: var(--font-body); font-size: 1rem; font-weight: 600;">Thông tin giao hàng</h3>
            
            <!-- Gift toggle -->
            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 16px; padding: 10px 14px; border-radius: 10px; background: rgba(168,85,247,0.06); border: 1px solid rgba(168,85,247,0.15);">
              <input type="checkbox" id="gift-toggle" style="accent-color: var(--gold-primary);" />
              <label for="gift-toggle" style="font-size: 0.85rem; color: var(--text-secondary); cursor: pointer;">🎁 Mua tặng người khác</label>
            </div>

            <!-- Buyer info (auto-filled, shown when gifting) -->
            <div id="buyer-section" style="display: none; margin-bottom: 16px; padding: 14px; border-radius: 10px; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.06);">
              <h4 style="margin-bottom: 10px; font-size: 0.85rem; color: var(--gold-light);">👤 Người đặt hàng</h4>
              <p style="font-size: 0.82rem; color: var(--text-secondary);">${user ? user.name : ''} — ${user ? user.email : ''}</p>
            </div>

            <div id="recipient-label" style="margin-bottom: 4px;">
              <h4 style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 10px;" id="recipient-title">📍 Thông tin nhận hàng</h4>
            </div>

            <form id="checkout-form">
              <div class="form-group">
                <label class="form-label">Họ và tên người nhận</label>
                <input type="text" class="form-input" id="c-name" required placeholder="Nguyễn Văn An" value="${user ? user.name : ''}" />
              </div>
              <div class="form-group">
                <label class="form-label">Email người nhận</label>
                <input type="email" class="form-input" id="c-email" required placeholder="email@gmail.com" value="${user ? user.email : ''}" />
              </div>
              <div class="form-group">
                <label class="form-label">Số điện thoại người nhận</label>
                <input type="tel" class="form-input" id="c-phone" required placeholder="0912 345 678" value="${userPhone}" />
              </div>
              <div class="form-group">
                <label class="form-label">Địa chỉ nhận hàng</label>
                <input type="text" class="form-input" id="c-address" required placeholder="VD: 123 Nguyễn Huệ, Phường Bến Nghé, Quận 1, TP. HCM" />
                <span id="address-error" style="font-size: 0.72rem; color: #ff6b6b; display: none; margin-top: 4px;"></span>
              </div>

              <!-- Gift message (shown only when gifting) -->
              <div id="gift-message-section" style="display: none;" class="form-group">
                <label class="form-label">💌 Lời nhắn tặng (tùy chọn)</label>
                <textarea id="c-gift-message" class="form-input" rows="2" placeholder="Chúc bạn mọi điều tốt lành..." style="resize: vertical;"></textarea>
              </div>

              <h3 style="margin-bottom: 12px; margin-top: 24px; font-family: var(--font-body); font-size: 1rem; font-weight: 600;">Phương thức thanh toán</h3>
              <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 20px;" id="payment-methods">
                <label class="payment-label active" style="display: flex; gap: 12px; align-items: center; padding: 12px 14px; border: 1px solid rgba(212,175,55,0.3); border-radius: 10px; cursor: pointer; background: rgba(212,175,55,0.04); transition: all 0.3s;">
                  <input type="radio" name="payment" value="bank" checked style="accent-color: var(--gold-primary);" />
                  <span style="font-size: 0.9rem; display: flex; align-items: center; gap: 8px;">🏦 Chuyển khoản ngân hàng</span>
                  <span class="payment-dot" style="margin-left: auto; width: 8px; height: 8px; border-radius: 50%; background: var(--green-badge); transition: opacity 0.3s;"></span>
                </label>
                <label class="payment-label" style="display: flex; gap: 12px; align-items: center; padding: 12px 14px; border: 1px solid rgba(255,255,255,0.06); border-radius: 10px; cursor: pointer; transition: all 0.3s;">
                  <input type="radio" name="payment" value="momo" style="accent-color: var(--gold-primary);" />
                  <span style="font-size: 0.9rem; display: flex; align-items: center; gap: 8px;">
                    <img src="/images/logo-momo.png" alt="MoMo" style="width: 24px; height: 24px; border-radius: 6px; object-fit: cover;" />
                    MoMo
                  </span>
                  <span class="payment-dot" style="margin-left: auto; width: 8px; height: 8px; border-radius: 50%; background: var(--green-badge); opacity: 0; transition: opacity 0.3s;"></span>
                </label>
                <label class="payment-label" style="display: flex; gap: 12px; align-items: center; padding: 12px 14px; border: 1px solid rgba(255,255,255,0.06); border-radius: 10px; cursor: pointer; transition: all 0.3s;">
                  <input type="radio" name="payment" value="vnpay" style="accent-color: var(--gold-primary);" />
                  <span style="font-size: 0.9rem; display: flex; align-items: center; gap: 8px;">
                    <img src="/images/logo-vnpay.png" alt="VNPay" style="width: 24px; height: 24px; border-radius: 6px; object-fit: cover;" />
                    VNPay QR
                  </span>
                  <span class="payment-dot" style="margin-left: auto; width: 8px; height: 8px; border-radius: 50%; background: var(--green-badge); opacity: 0; transition: opacity 0.3s;"></span>
                </label>
              </div>

              <div style="padding: 12px; border-radius: 10px; background: rgba(34,197,94,0.06); border: 1px solid rgba(34,197,94,0.15); margin-bottom: 20px; display: flex; gap: 10px; align-items: start;">
                <span style="font-size: 1rem;">🎁</span>
                <p style="font-size: 0.8rem; color: var(--text-secondary); line-height: 1.5;">Hoàn tất thanh toán để nhận ngay mã định danh NFC và quyền truy cập Tarot trọn đời.</p>
              </div>

              <button type="submit" class="btn btn-primary btn-full btn-lg" id="submit-btn">Thanh Toán Ngay →</button>
            </form>
          </div>
        </div>
      </div>
    `;
  },
  afterRender: () => {
    // ===== GIFT TOGGLE =====
    const giftToggle = document.getElementById('gift-toggle');
    const buyerSection = document.getElementById('buyer-section');
    const giftMessageSection = document.getElementById('gift-message-section');
    const recipientTitle = document.getElementById('recipient-title');
    const nameInput = document.getElementById('c-name');
    const emailInput = document.getElementById('c-email');
    const user = window.App ? window.App.user : null;

    if (giftToggle) {
      giftToggle.addEventListener('change', () => {
        if (giftToggle.checked) {
          buyerSection.style.display = 'block';
          giftMessageSection.style.display = 'block';
          recipientTitle.textContent = '🎁 Thông tin người nhận';
          // Clear fields for new recipient
          nameInput.value = '';
          emailInput.value = '';
          nameInput.placeholder = 'Tên người nhận quà';
          emailInput.placeholder = 'Email người nhận';
        } else {
          buyerSection.style.display = 'none';
          giftMessageSection.style.display = 'none';
          recipientTitle.textContent = '📍 Thông tin nhận hàng';
          // Restore user's info
          nameInput.value = user ? user.name : '';
          emailInput.value = user ? user.email : '';
          nameInput.placeholder = 'Nguyễn Văn An';
          emailInput.placeholder = 'email@gmail.com';
        }
      });
    }

    // ===== INLINE UPDATE HELPER =====
    function updateTotals() {
      const total = window.App.cart.reduce((s, i) => s + i.price, 0);
      const cartCount = window.App.cart.length;
      // Update order header
      const headerH3 = document.querySelector('.glass-card h3');
      if (headerH3 && headerH3.textContent.includes('Đơn hàng')) {
        headerH3.textContent = `Đơn hàng (${cartCount} sản phẩm)`;
      }
      // Update subtotal line 
      const subtotalLine = document.querySelector('#app .glass-card');
      document.querySelectorAll('#app span').forEach(el => {
        const prev = el.previousElementSibling;
        if (prev && prev.textContent && prev.textContent.trim() === 'Tạm tính') {
          el.textContent = total.toLocaleString('vi-VN') + ' VND';
        }
      });
      // Re-calculate discount
      if (appliedDiscount) {
        const discountVal = Math.round(total * appliedDiscount.percent / 100);
        const finalTotal = total - discountVal;
        const da = document.getElementById('discount-amount');
        const ft = document.getElementById('final-total');
        const rd = document.getElementById('discount-result');
        if (da) da.textContent = '-' + discountVal.toLocaleString('vi-VN') + ' VND';
        if (ft) ft.textContent = finalTotal.toLocaleString('vi-VN') + ' VND';
        if (rd) rd.innerHTML = `<span style="color: var(--green-badge);">✓ ${appliedDiscount.label} — Tiết kiệm ${discountVal.toLocaleString('vi-VN')} VND</span>`;
      } else {
        const ft = document.getElementById('final-total');
        if (ft) ft.textContent = total.toLocaleString('vi-VN') + ' VND';
      }
      window.App.save();
    }

    function getQtyForProduct(name, price) {
      return window.App.cart.filter(i => i.name === name && i.price === parseFloat(price)).length;
    }

    // ===== QUANTITY BUTTONS (INLINE) =====
    document.querySelectorAll('.qty-plus').forEach(btn => {
      btn.addEventListener('click', () => {
        const name = btn.dataset.name;
        const price = parseFloat(btn.dataset.price);
        const idx = btn.dataset.idx;
        const product = window.App.cart.find(i => i.name === name && i.price === price);
        if (product) {
          window.App.cart.push({ ...product });
          const newQty = getQtyForProduct(name, price);
          document.getElementById('qty-display-' + idx).textContent = newQty;
          document.getElementById('item-total-' + idx).textContent = (price * newQty).toLocaleString('vi-VN') + '₫';
          document.getElementById('item-detail-' + idx).textContent = price.toLocaleString('vi-VN') + '₫ x ' + newQty;
          updateTotals();
          if (window.updateCartBadge) window.updateCartBadge();
        }
      });
    });

    document.querySelectorAll('.qty-minus').forEach(btn => {
      btn.addEventListener('click', () => {
        const name = btn.dataset.name;
        const price = parseFloat(btn.dataset.price);
        const idx = btn.dataset.idx;
        const cartIdx = window.App.cart.findIndex(i => i.name === name && i.price === price);
        if (cartIdx !== -1) {
          window.App.cart.splice(cartIdx, 1);
          const newQty = getQtyForProduct(name, price);
          if (newQty === 0) {
            const row = document.querySelector(`[data-product-idx="${idx}"]`);
            if (row) row.remove();
            if (window.App.cart.length === 0) { reRender(); return; }
          } else {
            document.getElementById('qty-display-' + idx).textContent = newQty;
            document.getElementById('item-total-' + idx).textContent = (price * newQty).toLocaleString('vi-VN') + '₫';
            document.getElementById('item-detail-' + idx).textContent = newQty > 1 ? price.toLocaleString('vi-VN') + '₫ x ' + newQty : '';
          }
          updateTotals();
          if (window.updateCartBadge) window.updateCartBadge();
        }
      });
    });

    // Remove all of same product
    document.querySelectorAll('.remove-all-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const name = btn.dataset.name;
        const price = parseFloat(btn.dataset.price);
        window.App.cart = window.App.cart.filter(i => !(i.name === name && i.price === price));
        window.App.save();
        if (window.App.cart.length === 0) {
          reRender();
        } else {
          const row = btn.closest('[data-product-idx]');
          if (row) row.remove();
          updateTotals();
        }
        if (window.updateCartBadge) window.updateCartBadge();
        window.showToast('Đã xóa sản phẩm khỏi giỏ hàng', 'info');
      });
    });

    // ===== DISCOUNT CODE =====
    const DISCOUNT_CODES = {
      'AURA10': { percent: 10, label: 'Giảm 10%' },
      'AURA20': { percent: 20, label: 'Giảm 20%' },
      'WELCOME': { percent: 15, label: 'Chào mừng -15%' },
    };
    let appliedDiscount = null;

    function reRender() {
      // Save discount state before re-render
      const savedCode = document.getElementById('discount-code')?.value || '';
      const wasApplied = appliedDiscount !== null;
      if (wasApplied && savedCode) {
        sessionStorage.setItem('auralink_discount', savedCode.toUpperCase());
      }
      // Save form state
      const savedPhone = document.getElementById('c-phone')?.value || '';
      const savedAddress = document.getElementById('c-address')?.value || '';
      const savedGift = document.getElementById('gift-toggle')?.checked || false;
      const savedGiftMsg = document.getElementById('c-gift-message')?.value || '';
      const savedName = document.getElementById('c-name')?.value || '';
      const savedEmail = document.getElementById('c-email')?.value || '';
      sessionStorage.setItem('auralink_cart_form', JSON.stringify({ savedPhone, savedAddress, savedGift, savedGiftMsg, savedName, savedEmail }));

      const scrollY = window.scrollY;
      const app = document.getElementById('app');
      app.innerHTML = Cart.render();
      if (Cart.afterRender) Cart.afterRender();
      requestAnimationFrame(() => window.scrollTo(0, scrollY));
    }

    // Restore discount if saved from previous render
    const savedDiscountCode = sessionStorage.getItem('auralink_discount');
    if (savedDiscountCode && DISCOUNT_CODES[savedDiscountCode]) {
      const codeInput = document.getElementById('discount-code');
      if (codeInput) {
        codeInput.value = savedDiscountCode;
        // Auto-apply
        appliedDiscount = DISCOUNT_CODES[savedDiscountCode];
        const total = window.App.cart.reduce((s, i) => s + i.price, 0);
        const discountVal = Math.round(total * appliedDiscount.percent / 100);
        const finalTotal = total - discountVal;

        const resultDiv = document.getElementById('discount-result');
        const discountRow = document.getElementById('discount-row');
        resultDiv.innerHTML = `<span style="color: var(--green-badge);">✓ ${appliedDiscount.label} — Tiết kiệm ${discountVal.toLocaleString('vi-VN')} VND</span>`;
        discountRow.style.display = 'flex';
        document.getElementById('discount-code-display').textContent = savedDiscountCode;
        document.getElementById('discount-amount').textContent = '-' + discountVal.toLocaleString('vi-VN') + ' VND';
        document.getElementById('final-total').textContent = finalTotal.toLocaleString('vi-VN') + ' VND';

        codeInput.disabled = true;
        const applyBtnRestore = document.getElementById('apply-discount-btn');
        applyBtnRestore.textContent = '✓ Đã áp dụng';
        applyBtnRestore.disabled = true;
        applyBtnRestore.style.background = 'rgba(34,197,94,0.2)';
        applyBtnRestore.style.color = 'var(--green-badge)';
      }
    }

    // Restore form state
    const savedForm = sessionStorage.getItem('auralink_cart_form');
    if (savedForm) {
      try {
        const f = JSON.parse(savedForm);
        if (f.savedPhone) document.getElementById('c-phone').value = f.savedPhone;
        if (f.savedAddress) document.getElementById('c-address').value = f.savedAddress;
        if (f.savedName) document.getElementById('c-name').value = f.savedName;
        if (f.savedEmail) document.getElementById('c-email').value = f.savedEmail;
        if (f.savedGift && giftToggle) {
          giftToggle.checked = true;
          giftToggle.dispatchEvent(new Event('change'));
          if (f.savedGiftMsg) document.getElementById('c-gift-message').value = f.savedGiftMsg;
          // Re-apply saved name/email for gift recipient
          if (f.savedName) document.getElementById('c-name').value = f.savedName;
          if (f.savedEmail) document.getElementById('c-email').value = f.savedEmail;
        }
        sessionStorage.removeItem('auralink_cart_form');
      } catch (e) { }
    }

    const applyBtn = document.getElementById('apply-discount-btn');
    if (applyBtn) {
      applyBtn.addEventListener('click', () => {
        const codeInput = document.getElementById('discount-code');
        const code = codeInput.value.trim().toUpperCase();
        const resultDiv = document.getElementById('discount-result');
        const discountRow = document.getElementById('discount-row');

        if (!code) {
          resultDiv.innerHTML = '<span style="color: #ff6b6b;">Vui lòng nhập mã giảm giá</span>';
          return;
        }

        if (DISCOUNT_CODES[code]) {
          appliedDiscount = DISCOUNT_CODES[code];
          sessionStorage.setItem('auralink_discount', code);
          const total = window.App.cart.reduce((s, i) => s + i.price, 0);
          const discountVal = Math.round(total * appliedDiscount.percent / 100);
          const finalTotal = total - discountVal;

          resultDiv.innerHTML = `<span style="color: var(--green-badge);">✓ ${appliedDiscount.label} — Tiết kiệm ${discountVal.toLocaleString('vi-VN')} VND</span>`;
          discountRow.style.display = 'flex';
          document.getElementById('discount-code-display').textContent = code;
          document.getElementById('discount-amount').textContent = '-' + discountVal.toLocaleString('vi-VN') + ' VND';
          document.getElementById('final-total').textContent = finalTotal.toLocaleString('vi-VN') + ' VND';

          codeInput.disabled = true;
          applyBtn.textContent = '✓ Đã áp dụng';
          applyBtn.disabled = true;
          applyBtn.style.background = 'rgba(34,197,94,0.2)';
          applyBtn.style.color = 'var(--green-badge)';
        } else {
          resultDiv.innerHTML = '<span style="color: #ff6b6b;">❌ Mã giảm giá không hợp lệ</span>';
          appliedDiscount = null;
          sessionStorage.removeItem('auralink_discount');
        }
      });
    }

    // ===== PAYMENT METHOD SWITCHING =====
    const paymentLabels = document.querySelectorAll('.payment-label');
    paymentLabels.forEach(label => {
      label.addEventListener('click', () => {
        paymentLabels.forEach(l => {
          l.classList.remove('active');
          l.style.borderColor = 'rgba(255,255,255,0.06)';
          l.style.background = 'transparent';
          const dot = l.querySelector('.payment-dot');
          if (dot) dot.style.opacity = '0';
        });
        label.classList.add('active');
        label.style.borderColor = 'rgba(212,175,55,0.3)';
        label.style.background = 'rgba(212,175,55,0.04)';
        const dot = label.querySelector('.payment-dot');
        if (dot) dot.style.opacity = '1';
      });
    });

    // ===== ADDRESS VALIDATION =====
    const addressInput = document.getElementById('c-address');
    const addressError = document.getElementById('address-error');
    if (addressInput && addressError) {
      addressInput.addEventListener('blur', () => {
        const val = addressInput.value.trim();
        if (!val) {
          addressError.style.display = 'none';
          return;
        }
        // Vietnamese address: at least 10 chars, should contain comma (street, ward/district, city)
        const parts = val.split(',').map(p => p.trim()).filter(p => p.length > 0);
        if (val.length < 10) {
          addressError.textContent = 'Địa chỉ quá ngắn. VD: 123 Nguyễn Huệ, Quận 1, TP. HCM';
          addressError.style.display = 'block';
          addressInput.style.borderColor = '#ff6b6b';
        } else if (parts.length < 2) {
          addressError.textContent = 'Vui lòng nhập đầy đủ: số nhà/đường, quận/huyện, tỉnh/TP';
          addressError.style.display = 'block';
          addressInput.style.borderColor = '#ff6b6b';
        } else {
          addressError.style.display = 'none';
          addressInput.style.borderColor = '';
        }
      });
      addressInput.addEventListener('input', () => {
        addressError.style.display = 'none';
        addressInput.style.borderColor = '';
      });
    }

    // ===== CHECKOUT =====
    const form = document.getElementById('checkout-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Validate address format
        const addrVal = document.getElementById('c-address').value.trim();
        const addrParts = addrVal.split(',').map(p => p.trim()).filter(p => p.length > 0);
        const addrErr = document.getElementById('address-error');
        if (addrVal.length < 10 || addrParts.length < 2) {
          if (addrErr) {
            addrErr.textContent = addrVal.length < 10
              ? 'Địa chỉ quá ngắn. VD: 123 Nguyễn Huệ, Quận 1, TP. HCM'
              : 'Vui lòng nhập đầy đủ: số nhà/đường, quận/huyện, tỉnh/TP';
            addrErr.style.display = 'block';
            document.getElementById('c-address').style.borderColor = '#ff6b6b';
          }
          document.getElementById('c-address').focus();
          return;
        }

        const btn = document.getElementById('submit-btn');
        btn.textContent = 'Đang xử lý...';
        btn.disabled = true;

        setTimeout(() => {
          const name = document.getElementById('c-name').value;
          const email = document.getElementById('c-email').value;
          const phone = document.getElementById('c-phone').value;
          const address = document.getElementById('c-address').value;
          const payment = document.querySelector('input[name="payment"]:checked').value;
          const isGift = giftToggle && giftToggle.checked;
          const giftMessage = isGift ? (document.getElementById('c-gift-message')?.value || '') : '';
          // Assign unique NFC ID per item
          const itemsWithNfc = window.App.cart.map(item => ({
            ...item,
            nfcId: 'AURA-' + Math.random().toString(36).substr(2, 6).toUpperCase()
          }));

          const total = window.App.cart.reduce((s, i) => s + i.price, 0);
          const discountVal = appliedDiscount ? Math.round(total * appliedDiscount.percent / 100) : 0;
          const finalTotal = total - discountVal;

          // Save order
          const order = {
            id: 'ORD-' + Date.now().toString(36).toUpperCase(),
            date: new Date().toISOString(),
            items: itemsWithNfc,
            total: finalTotal,
            subtotal: total,
            discount: discountVal,
            discountCode: appliedDiscount ? document.getElementById('discount-code').value.toUpperCase() : null,
            customer: {
              name: user ? user.name : name,
              email: user ? user.email : email
            },
            recipient: { name, email, phone, address },
            isGift,
            giftMessage,
            payment: payment === 'bank' ? 'Chuyển khoản' : payment === 'momo' ? 'MoMo' : 'VNPay',
            nfcId: itemsWithNfc[0]?.nfcId || 'AURA-DEMO',
            status: 'completed'
          };
          const orders = JSON.parse(localStorage.getItem('auralink_orders') || '[]');
          orders.push(order);
          localStorage.setItem('auralink_orders', JSON.stringify(orders));

          window.App.user = {
            ...window.App.user,
            hasPremium: true,
            nfcId: itemsWithNfc[0]?.nfcId || 'AURA-DEMO'
          };
          window.App.cart = [];
          window.App.save();

          // Success UI — Full Page Receipt
          sessionStorage.removeItem('auralink_discount');
          sessionStorage.removeItem('auralink_cart_form');

          // Group items for display
          const displayItems = [];
          order.items.forEach(item => {
            const ex = displayItems.find(d => d.name === item.name && d.price === item.price);
            if (ex) ex.qty++;
            else displayItems.push({ ...item, qty: 1 });
          });

          const app = document.getElementById('app');
          app.innerHTML = `
            <div class="container fade-in" style="padding-top: 32px; max-width: 700px;">
              <!-- Success Header -->
              <div style="text-align: center; margin-bottom: 32px;">
                <div style="width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(135deg, rgba(34,197,94,0.15), rgba(34,197,94,0.05)); border: 2px solid var(--green-badge); display: flex; align-items: center; justify-content: center; margin: 0 auto 20px; font-size: 2rem; animation: pulse 2s ease-in-out infinite;">✓</div>
                <h1 style="font-size: 1.8rem; margin-bottom: 8px; background: linear-gradient(135deg, var(--gold-light), var(--green-badge)); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">Thanh Toán Thành Công!</h1>
                <p style="color: var(--text-secondary); font-size: 0.9rem;">Cảm ơn bạn đã mua sắm tại AuraLink ✨</p>
              </div>

              <!-- Order Info Bar -->
              <div style="display: flex; justify-content: space-between; align-items: center; padding: 14px 20px; border-radius: 12px; background: rgba(212,175,55,0.06); border: 1px solid rgba(212,175,55,0.2); margin-bottom: 20px; flex-wrap: wrap; gap: 8px;">
                <div>
                  <span style="font-size: 0.72rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 1px;">Mã đơn hàng</span>
                  <p style="font-family: monospace; color: var(--gold-light); font-weight: 700; font-size: 1rem;">${order.id}</p>
                </div>
                <div style="text-align: center;">
                  <span style="font-size: 0.72rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 1px;">Ngày đặt</span>
                  <p style="color: var(--text-primary); font-size: 0.88rem;">${new Date(order.date).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                </div>
                <div style="text-align: right;">
                  <span style="font-size: 0.72rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 1px;">Trạng thái</span>
                  <p style="color: var(--green-badge); font-weight: 600; font-size: 0.88rem;">● Hoàn thành</p>
                </div>
              </div>

              ${isGift ? `
                <!-- Gift Banner -->
                <div class="glass-card" style="margin-bottom: 20px; border-color: rgba(168,85,247,0.3); background: rgba(168,85,247,0.04);">
                  <div style="display: flex; gap: 14px; align-items: center;">
                    <div style="width: 48px; height: 48px; border-radius: 12px; background: linear-gradient(135deg, rgba(168,85,247,0.2), rgba(212,175,55,0.2)); display: flex; align-items: center; justify-content: center; font-size: 1.4rem; flex-shrink: 0;">🎁</div>
                    <div>
                      <h4 style="font-size: 0.9rem; color: var(--gold-light); margin-bottom: 4px;">Quà tặng cho ${name}</h4>
                      <p style="font-size: 0.8rem; color: var(--text-muted);">${email} · ${phone}</p>
                      ${giftMessage ? `<p style="font-size: 0.82rem; color: var(--text-secondary); margin-top: 6px; font-style: italic; border-left: 2px solid rgba(168,85,247,0.4); padding-left: 10px;">"${giftMessage}"</p>` : ''}
                    </div>
                  </div>
                </div>
              ` : ''}

              <!-- Products Purchased -->
              <div class="glass-card" style="margin-bottom: 20px;">
                <h3 style="font-family: var(--font-body); font-size: 1rem; font-weight: 600; margin-bottom: 16px; display: flex; align-items: center; gap: 8px;">
                  📦 Sản phẩm đã mua
                  <span style="font-size: 0.72rem; color: var(--text-muted); font-weight: 400;">(${order.items.length} sản phẩm)</span>
                </h3>
                <div style="display: flex; flex-direction: column; gap: 10px;">
                  ${displayItems.map(item => `
                    <div style="display: flex; gap: 12px; align-items: center; padding: 10px; border-radius: 10px; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.04);">
                      <div style="width: 46px; height: 46px; background: rgba(0,0,0,0.3); border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                        <img src="${item.img}" style="max-width: 80%; max-height: 80%;" onerror="this.style.display='none'" />
                      </div>
                      <div style="flex: 1;">
                        <p style="font-size: 0.85rem; font-weight: 600;">${item.name}</p>
                        <p style="font-size: 0.7rem; color: var(--text-muted);">Mệnh ${item.category} ${item.qty > 1 ? '· SL: ' + item.qty : ''}</p>
                      </div>
                      <div style="text-align: right;">
                        <p style="color: var(--gold-primary); font-weight: 700; font-size: 0.9rem;">${(item.price * item.qty).toLocaleString('vi-VN')}₫</p>
                        ${item.qty > 1 ? `<p style="font-size: 0.68rem; color: var(--text-muted);">${item.price.toLocaleString('vi-VN')}₫ x ${item.qty}</p>` : ''}
                      </div>
                    </div>
                  `).join('')}
                </div>

                <!-- Price Breakdown -->
                <div style="border-top: 1px solid rgba(255,255,255,0.06); margin-top: 16px; padding-top: 14px;">
                  <div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 0.85rem;">
                    <span style="color: var(--text-muted);">Tạm tính</span>
                    <span>${order.subtotal.toLocaleString('vi-VN')} VND</span>
                  </div>
                  <div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 0.85rem;">
                    <span style="color: var(--text-muted);">Phí vận chuyển</span>
                    <span style="color: var(--green-badge);">Miễn phí</span>
                  </div>
                  ${order.discount > 0 ? `
                    <div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 0.85rem;">
                      <span style="color: var(--text-muted);">Giảm giá (${order.discountCode})</span>
                      <span style="color: var(--green-badge);">-${order.discount.toLocaleString('vi-VN')} VND</span>
                    </div>
                  ` : ''}
                  <div style="border-top: 1px solid rgba(255,255,255,0.06); margin-top: 10px; padding-top: 10px; display: flex; justify-content: space-between; font-size: 1.1rem; font-weight: 700;">
                    <span>Tổng thanh toán</span>
                    <span style="color: var(--gold-light);">${finalTotal.toLocaleString('vi-VN')} VND</span>
                  </div>
                </div>
              </div>

              <!-- Two Column: Recipient + Payment -->
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 20px;">
                <!-- Recipient Info -->
                <div class="glass-card" style="margin-bottom: 0;">
                  <h4 style="font-size: 0.85rem; color: var(--gold-light); margin-bottom: 12px; display: flex; align-items: center; gap: 6px;">
                    ${isGift ? '🎁 Người nhận' : '📍 Giao hàng đến'}
                  </h4>
                  <div style="display: flex; flex-direction: column; gap: 8px; font-size: 0.82rem;">
                    <div style="display: flex; gap: 8px;">
                      <span style="color: var(--text-muted); min-width: 65px;">Tên:</span>
                      <span style="color: var(--text-primary); font-weight: 500;">${name}</span>
                    </div>
                    <div style="display: flex; gap: 8px;">
                      <span style="color: var(--text-muted); min-width: 65px;">Email:</span>
                      <span style="color: var(--text-primary);">${email}</span>
                    </div>
                    <div style="display: flex; gap: 8px;">
                      <span style="color: var(--text-muted); min-width: 65px;">SĐT:</span>
                      <span style="color: var(--text-primary);">${phone}</span>
                    </div>
                    <div style="display: flex; gap: 8px;">
                      <span style="color: var(--text-muted); min-width: 65px;">Địa chỉ:</span>
                      <span style="color: var(--text-primary);">${address}</span>
                    </div>
                  </div>
                </div>

                <!-- Payment Info -->
                <div class="glass-card" style="margin-bottom: 0;">
                  <h4 style="font-size: 0.85rem; color: var(--gold-light); margin-bottom: 12px; display: flex; align-items: center; gap: 6px;">
                    💳 Thanh toán
                  </h4>
                  <div style="display: flex; flex-direction: column; gap: 8px; font-size: 0.82rem;">
                    <div style="display: flex; gap: 8px;">
                      <span style="color: var(--text-muted); min-width: 80px;">Phương thức:</span>
                      <span style="color: var(--text-primary); font-weight: 500;">${order.payment}</span>
                    </div>
                    <div style="display: flex; gap: 8px;">
                      <span style="color: var(--text-muted); min-width: 80px;">Trạng thái:</span>
                      <span style="color: var(--green-badge); font-weight: 600;">✓ Đã thanh toán</span>
                    </div>
                    <div style="display: flex; gap: 8px;">
                      <span style="color: var(--text-muted); min-width: 80px;">Thời gian:</span>
                      <span style="color: var(--text-primary);">${new Date(order.date).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- NFC per Product -->
              <div class="glass-card" style="margin-bottom: 24px; border-color: rgba(168,85,247,0.25); background: linear-gradient(135deg, rgba(123,47,190,0.06), rgba(212,175,55,0.04));">
                <h4 style="font-size: 0.9rem; color: var(--gold-light); margin-bottom: 14px; display: flex; align-items: center; gap: 8px;">✨ NFC & Quyền lợi Premium</h4>
                <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 12px;">
                  ${itemsWithNfc.map(item => `
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 14px; border-radius: 10px; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.06);">
                      <div style="display: flex; gap: 10px; align-items: center;">
                        <span style="font-size: 1rem;">📡</span>
                        <div>
                          <p style="font-size: 0.8rem; font-weight: 600;">${item.name}</p>
                          <p style="font-size: 0.68rem; color: var(--text-muted);">Mệnh ${item.category}</p>
                        </div>
                      </div>
                      <span style="font-family: monospace; color: var(--gold-light); font-weight: 700; font-size: 0.82rem; background: rgba(212,175,55,0.08); padding: 4px 10px; border-radius: 6px;">${item.nfcId}</span>
                    </div>
                  `).join('')}
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                  <div style="padding: 10px; border-radius: 10px; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.06); text-align: center;">
                    <p style="font-size: 0.7rem; color: var(--text-muted); margin-bottom: 2px;">Tarot Premium</p>
                    <p style="color: var(--green-badge); font-weight: 700; font-size: 0.85rem;">Quét NFC để mở khóa</p>
                  </div>
                  <div style="padding: 10px; border-radius: 10px; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.06); text-align: center;">
                    <p style="font-size: 0.7rem; color: var(--text-muted); margin-bottom: 2px;">Cấp bậc</p>
                    <p style="color: var(--gold-primary); font-weight: 700; font-size: 0.85rem;">Premium ✦</p>
                  </div>
                </div>
              </div>

              <!-- Action Buttons -->
              <div style="display: flex; gap: 12px; justify-content: center; margin-bottom: 40px; flex-wrap: wrap;">
                <a href="#/" class="btn btn-outline" style="min-width: 140px;">🏠 Trang chủ</a>
                <a href="#/login" class="btn btn-outline" style="min-width: 140px;">📋 Lịch sử đơn</a>
                <a href="#/nfc" class="btn btn-outline" style="min-width: 140px;">📡 Kết nối NFC</a>
                <a href="#/tarot" class="btn btn-primary" style="min-width: 140px;">🔮 Trải Bài Ngay</a>
              </div>
            </div>
          `;
        }, 1500);
      });
    }
  }
};
