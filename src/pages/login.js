import { googleSignIn } from '../utils/googleAuth.js';
import { sendOTP, verifyOTP, clearOTP } from '../utils/otpService.js';

export const Login = {
  render: () => {
    if (window.App && window.App.user) {
      const u = window.App.user;
      const orders = JSON.parse(localStorage.getItem('auralink_orders') || '[]')
        .filter(o => o.customer && o.customer.email === u.email)
        .reverse();
      const scannedNfcs = JSON.parse(localStorage.getItem('auralink_scanned_nfc') || '[]');

      return `
        <div class="container fade-in" style="padding-top: 40px; max-width: 560px; padding-bottom: 60px;">

          <!-- Profile Header -->
          <div class="profile-header">
            <div class="profile-banner"></div>
            <div class="profile-avatar-row">
              ${u.picture
          ? `<img src="${u.picture}" alt="" class="profile-avatar" referrerpolicy="no-referrer" />`
          : `<div class="profile-avatar profile-avatar-fallback">${u.name.charAt(0).toUpperCase()}</div>`
        }
              <div class="profile-info">
                <h2 class="profile-name">${u.name}</h2>
                <p class="profile-email">${u.email}</p>
              </div>
            </div>
          </div>

          <!-- Status Cards -->
          <div class="profile-status-row">
            <div class="profile-status-card">
              <span class="profile-status-label">Cấp bậc</span>
              <span class="profile-status-value ${u.hasPremium ? 'premium' : ''}">${u.hasPremium ? 'Premium' : 'Thường'}</span>
            </div>
            <div class="profile-status-card">
              <span class="profile-status-label">Tarot Premium</span>
              <span class="profile-status-value ${scannedNfcs.length > 0 ? 'active' : 'inactive'}">${scannedNfcs.length > 0 ? scannedNfcs.length + ' thiết bị đã kích hoạt' : 'Chưa kích hoạt'}</span>
            </div>
            <div class="profile-status-card">
              <span class="profile-status-label">Đơn hàng</span>
              <span class="profile-status-value">${orders.length}</span>
            </div>
          </div>

          <!-- Order History -->
          <div class="profile-section">
            <h3 class="profile-section-title">Lịch sử mua hàng</h3>
            ${orders.length === 0 ? `
              <div style="text-align: center; padding: 28px 0;">
                <p style="color: var(--text-muted); font-size: 0.82rem; margin-bottom: 14px;">Chưa có đơn hàng nào</p>
                <a href="#/shop" class="btn btn-primary btn-sm" style="padding: 8px 20px; font-size: 0.8rem;">Mua sắm ngay</a>
              </div>
            ` : `
              <div class="profile-orders">
                ${orders.map((o, idx) => `
                  <div class="profile-order-item" data-order-idx="${idx}">
                    <div class="profile-order-top">
                      <div>
                        <span class="profile-order-id">${o.id}</span>
                        <span class="profile-order-date">${new Date(o.date).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                      <div class="profile-order-right">
                        <span class="profile-order-total">${o.total.toLocaleString('vi-VN')}₫</span>
                        <span class="profile-order-count">${o.items.length} sản phẩm</span>
                      </div>
                    </div>
                    <div class="profile-order-bottom">
                      <span class="profile-order-status">Hoàn thành</span>
                      <span class="profile-order-detail">Xem chi tiết</span>
                    </div>
                  </div>
                `).join('')}
              </div>
            `}
          </div>

          <!-- Actions -->
          <div class="profile-actions">
            <button class="btn btn-outline btn-full" id="logout-btn">Đăng xuất</button>
            <button class="profile-danger-btn" id="delete-account-btn">Xóa tài khoản</button>
          </div>
        </div>
      `;
    }

    return `
      <div class="auth-page-wrapper">
        <div class="auth-container">
          <div class="glass-card auth-card">
            <!-- Logo & Branding -->
            <div style="text-align: center; margin-bottom: 16px;">
              <div style="width: 48px; height: 48px; background: linear-gradient(135deg, var(--purple-primary), var(--gold-primary)); border-radius: 14px; display: flex; align-items: center; justify-content: center; font-size: 1.3rem; margin: 0 auto 10px;">🔮</div>
              <h2 style="margin-bottom: 2px; font-size: 1.35rem;" id="auth-title">Đăng Nhập</h2>
              <p style="color: var(--text-secondary); font-size: 0.8rem;" id="auth-subtitle">Kết nối hệ sinh thái AuraLink</p>
            </div>

            <!-- Tab Switcher -->
            <div class="auth-tabs">
              <button class="auth-tab active" id="tab-login" data-tab="login">Đăng Nhập</button>
              <button class="auth-tab" id="tab-register" data-tab="register">Đăng Ký</button>
              <div class="auth-tab-indicator" id="auth-tab-indicator"></div>
            </div>

            <!-- ========== LOGIN FORM ========== -->
            <div class="auth-form-panel active" id="panel-login">
              <form id="login-form">
                <div class="auth-form-group">
                  <label class="form-label">Email</label>
                  <input type="email" id="l-email" class="form-input" required placeholder="email@example.com" />
                </div>
                <div class="auth-form-group">
                  <label class="form-label">Mật khẩu</label>
                  <div style="position: relative;">
                    <input type="password" id="l-password" class="form-input" required placeholder="••••••••" style="padding-right: 36px;" />
                    <button type="button" id="toggle-login-pw" style="position: absolute; right: 8px; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; font-size: 0.95rem; color: var(--text-muted); padding: 2px;">👁</button>
                  </div>
                </div>
                <div style="text-align: right; margin-bottom: 8px;">
                  <a href="#" style="color: var(--text-muted); font-size: 0.78rem; text-decoration: none;">Quên mật khẩu?</a>
                </div>
                <button type="submit" class="btn btn-primary btn-full" id="login-btn" style="padding: 10px;">Đăng Nhập</button>
              </form>

              <!-- Divider -->
              <div style="display: flex; align-items: center; gap: 12px; margin: 14px 0;">
                <div style="flex: 1; height: 1px; background: rgba(255,255,255,0.08);"></div>
                <span style="color: var(--text-muted); font-size: 0.72rem; text-transform: uppercase; letter-spacing: 1px;">hoặc</span>
                <div style="flex: 1; height: 1px; background: rgba(255,255,255,0.08);"></div>
              </div>

              <!-- Google Sign In -->
              <button class="btn btn-full" id="google-login-btn" style="
                background: #fff; color: #333; font-weight: 600; padding: 10px;
                border-radius: 10px; display: flex; align-items: center; justify-content: center;
                gap: 10px; font-size: 0.88rem; border: 1px solid rgba(255,255,255,0.1);
                cursor: pointer; transition: all 0.3s;
              ">
                <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
                Đăng nhập bằng Google
              </button>
            </div>

            <!-- ========== REGISTER FORM ========== -->
            <div class="auth-form-panel" id="panel-register">
              <form id="register-form" novalidate>
                <!-- Row 1: Name + Phone -->
                <div class="auth-form-row">
                  <div class="auth-form-group">
                    <label class="form-label">Họ và tên</label>
                    <input type="text" id="r-name" class="form-input" required placeholder="Nguyễn Văn A" />
                  </div>
                  <div class="auth-form-group">
                    <label class="form-label">Số điện thoại</label>
                    <input type="tel" id="r-phone" class="form-input" required placeholder="0901234567" maxlength="10" />
                    <div id="phone-error" style="color: #ff6b6b; font-size: 0.7rem; margin-top: 2px; display: none;"></div>
                    <div style="font-size: 0.65rem; color: var(--text-muted); margin-top: 2px;">Đầu số: 03x, 05x, 07x, 08x, 09x</div>
                  </div>
                </div>

                <!-- Row 2: Email full-width -->
                <div class="auth-form-group">
                  <label class="form-label">Email</label>
                  <input type="email" id="r-email" class="form-input" required placeholder="example@gmail.com" />
                  <div id="email-error" style="color: #ff6b6b; font-size: 0.7rem; margin-top: 2px; display: none;">Email phải có đuôi @gmail.com</div>
                </div>

                <!-- Row 3: Password + Confirm -->
                <div class="auth-form-row">
                  <div class="auth-form-group">
                    <label class="form-label">Mật khẩu</label>
                    <div style="position: relative;">
                      <input type="password" id="r-password" class="form-input" required placeholder="Tối thiểu 6 ký tự" minlength="6" style="padding-right: 36px;" />
                      <button type="button" id="toggle-pw" style="position: absolute; right: 8px; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; font-size: 0.95rem; color: var(--text-muted); padding: 2px;">👁</button>
                    </div>
                    <!-- Password strength bar -->
                    <div id="pw-strength-bar" style="margin-top: 4px; display: none;">
                      <div style="display: flex; gap: 3px; margin-bottom: 2px;">
                        <div id="pw-bar-1" style="flex: 1; height: 3px; border-radius: 2px; background: rgba(255,255,255,0.1); transition: background 0.3s;"></div>
                        <div id="pw-bar-2" style="flex: 1; height: 3px; border-radius: 2px; background: rgba(255,255,255,0.1); transition: background 0.3s;"></div>
                        <div id="pw-bar-3" style="flex: 1; height: 3px; border-radius: 2px; background: rgba(255,255,255,0.1); transition: background 0.3s;"></div>
                      </div>
                      <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span id="pw-strength-text" style="font-size: 0.65rem; font-weight: 500;"></span>
                        <span id="pw-requirements" style="font-size: 0.63rem; color: var(--text-muted);"></span>
                      </div>
                    </div>
                  </div>
                  <div class="auth-form-group">
                    <label class="form-label">Xác nhận mật khẩu</label>
                    <div style="position: relative;">
                      <input type="password" id="r-confirm" class="form-input" required placeholder="Nhập lại mật khẩu" style="padding-right: 36px;" />
                      <button type="button" id="toggle-confirm" style="position: absolute; right: 8px; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; font-size: 0.95rem; color: var(--text-muted); padding: 2px;">👁</button>
                    </div>
                    <div id="confirm-error" style="color: #ff6b6b; font-size: 0.7rem; margin-top: 2px; display: none;">Mật khẩu không khớp</div>
                  </div>
                </div>

                <!-- Terms -->
                <div style="display: flex; align-items: center; gap: 8px; margin: 10px 0 12px;">
                  <input type="checkbox" id="r-terms" required style="accent-color: var(--gold-primary); flex-shrink: 0;" />
                  <label for="r-terms" style="font-size: 0.75rem; color: var(--text-secondary); line-height: 1.3;">
                    Tôi đồng ý với <a href="#" style="color: var(--gold-primary);">Điều khoản</a> và <a href="#" style="color: var(--gold-primary);">Chính sách bảo mật</a>
                  </label>
                </div>

                <!-- OTP Section (hidden initially) -->
                <div id="otp-section" style="display: none; margin-bottom: 12px;">
                  <div style="background: rgba(123,47,190,0.1); border: 1px solid rgba(123,47,190,0.25); border-radius: 10px; padding: 12px; margin-bottom: 10px;">
                    <p style="font-size: 0.78rem; color: var(--text-secondary); margin-bottom: 8px;">📧 Mã OTP đã được gửi đến <strong id="otp-sent-email" style="color: var(--gold-primary);"></strong></p>
                    <div style="display: flex; gap: 8px; align-items: center;">
                      <input type="text" id="otp-input" class="form-input" placeholder="Nhập mã 6 số" maxlength="6" style="flex: 1; text-align: center; font-size: 1.1rem; letter-spacing: 6px; font-weight: 700; padding: 10px;" />
                      <button type="button" id="resend-otp" class="btn btn-outline btn-sm" style="white-space: nowrap; padding: 10px 12px; font-size: 0.75rem;" disabled>Gửi lại (<span id="otp-countdown">60</span>s)</button>
                    </div>
                    <div id="otp-error" style="color: #ff6b6b; font-size: 0.7rem; margin-top: 4px; display: none;"></div>
                  </div>
                </div>

                <button type="submit" class="btn btn-primary btn-full" id="register-btn" style="padding: 10px;">Gửi mã OTP</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    `;
  },
  afterRender: () => {
    // ===== PROFILE PAGE LOGIC (when logged in) =====
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        window.App.user = null;
        window.App.cart = [];
        window.App.save();
        if (window.updateCartBadge) window.updateCartBadge();
        window.showToast('Đã đăng xuất thành công', 'info');
        const authBtn = document.getElementById('authBtn');
        if (authBtn) authBtn.textContent = 'Đăng nhập';
        const app = document.getElementById('app');
        app.innerHTML = Login.render();
        if (Login.afterRender) Login.afterRender();
      });

      // Delete account
      const deleteBtn = document.getElementById('delete-account-btn');
      if (deleteBtn) {
        deleteBtn.addEventListener('click', () => {
          // Custom confirmation overlay instead of native confirm()
          const overlay = document.createElement('div');
          overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;background:rgba(0,0,0,0.7);display:flex;align-items:center;justify-content:center;animation:fadeIn 0.2s;';
          overlay.innerHTML = `
            <div style="background: var(--bg-paper); border: 1px solid rgba(255,255,255,0.1); border-radius: 16px; padding: 28px; max-width: 380px; width: 90%; text-align: center; box-shadow: 0 20px 60px rgba(0,0,0,0.5);">
              <div style="width: 52px; height: 52px; border-radius: 50%; background: rgba(220,53,69,0.15); border: 2px solid rgba(220,53,69,0.4); display: flex; align-items: center; justify-content: center; margin: 0 auto 16px; font-size: 1.4rem;">🗑</div>
              <h3 style="font-size: 1.15rem; margin-bottom: 8px; color: #ff6b6b;">Xóa tài khoản?</h3>
              <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 24px; line-height: 1.5;">Hành động này không thể hoàn tác. Toàn bộ dữ liệu tài khoản sẽ bị xóa vĩnh viễn.</p>
              <div style="display: flex; gap: 10px;">
                <button id="cancel-delete" class="btn btn-outline" style="flex: 1; padding: 10px;">Hủy</button>
                <button id="confirm-delete" class="btn" style="flex: 1; padding: 10px; background: rgba(220,53,69,0.8); color: white; border: none;">Xóa vĩnh viễn</button>
              </div>
            </div>
          `;
          document.body.appendChild(overlay);

          overlay.querySelector('#cancel-delete').addEventListener('click', () => overlay.remove());
          overlay.addEventListener('click', (e) => { if (e.target === overlay) overlay.remove(); });

          overlay.querySelector('#confirm-delete').addEventListener('click', () => {
            overlay.remove();
            const email = window.App.user.email;

            // Remove from accounts
            let accounts = JSON.parse(localStorage.getItem('auralink_accounts') || '[]');
            const beforeCount = accounts.length;
            accounts = accounts.filter(a => a.email !== email);
            localStorage.setItem('auralink_accounts', JSON.stringify(accounts));

            // Also remove user's orders
            let orders = JSON.parse(localStorage.getItem('auralink_orders') || '[]');
            orders = orders.filter(o => !o.customer || o.customer.email !== email);
            localStorage.setItem('auralink_orders', JSON.stringify(orders));

            // Clear current session
            window.App.user = null;
            window.App.cart = [];
            window.App.save();

            window.showToast('Tài khoản đã được xóa vĩnh viễn. Hẹn gặp lại bạn! 👋', 'info');
            const authBtn = document.getElementById('authBtn');
            if (authBtn) authBtn.textContent = 'Đăng nhập';
            const app = document.getElementById('app');
            app.innerHTML = Login.render();
            if (Login.afterRender) Login.afterRender();
          });
        });
      }

      // Order detail click
      const u = window.App.user;
      const orders = JSON.parse(localStorage.getItem('auralink_orders') || '[]')
        .filter(o => o.customer && o.customer.email === u.email)
        .reverse();

      document.querySelectorAll('.profile-order-item').forEach(card => {
        card.addEventListener('click', () => {
          const idx = parseInt(card.dataset.orderIdx);
          const o = orders[idx];
          if (!o) return;

          const displayItems = [];
          o.items.forEach(item => {
            const ex = displayItems.find(d => d.name === item.name && d.price === item.price);
            if (ex) ex.qty++;
            else displayItems.push({ ...item, qty: 1 });
          });

          const finalTotal = o.total;

          const overlay = document.createElement('div');
          overlay.id = 'order-detail-overlay';
          overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:9999;background:var(--bg-dark);overflow-y:auto;animation:fadeIn 0.3s;';
          overlay.innerHTML = `
            <div class="container fade-in" style="padding-top: 32px; padding-bottom: 40px; max-width: 700px;">
              <button id="close-order-detail" style="display: flex; align-items: center; gap: 6px; background: none; border: none; color: var(--gold-primary); font-size: 0.85rem; cursor: pointer; margin-bottom: 20px; padding: 8px 0; font-weight: 500;">
                ← Quay lại hồ sơ
              </button>
              <div style="text-align: center; margin-bottom: 32px;">
                <div style="width: 60px; height: 60px; border-radius: 50%; background: linear-gradient(135deg, rgba(34,197,94,0.15), rgba(34,197,94,0.05)); border: 2px solid var(--green-badge); display: flex; align-items: center; justify-content: center; margin: 0 auto 16px; font-size: 1.5rem;">✓</div>
                <h2 style="font-size: 1.4rem; margin-bottom: 6px; background: linear-gradient(135deg, var(--gold-light), var(--green-badge)); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">Chi Tiết Đơn Hàng</h2>
              </div>
              <div style="display: flex; justify-content: space-between; align-items: center; padding: 14px 20px; border-radius: 12px; background: rgba(212,175,55,0.06); border: 1px solid rgba(212,175,55,0.2); margin-bottom: 20px; flex-wrap: wrap; gap: 8px;">
                <div>
                  <span style="font-size: 0.72rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 1px;">Mã đơn hàng</span>
                  <p style="font-family: monospace; color: var(--gold-light); font-weight: 700; font-size: 1rem;">${o.id}</p>
                </div>
                <div style="text-align: center;">
                  <span style="font-size: 0.72rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 1px;">Ngày đặt</span>
                  <p style="color: var(--text-primary); font-size: 0.88rem;">${new Date(o.date).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                </div>
                <div style="text-align: right;">
                  <span style="font-size: 0.72rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 1px;">Trạng thái</span>
                  <p style="color: var(--green-badge); font-weight: 600; font-size: 0.88rem;">● Hoàn thành</p>
                </div>
              </div>

              ${o.isGift ? `
                <div class="glass-card" style="margin-bottom: 20px; border-color: rgba(168,85,247,0.3); background: rgba(168,85,247,0.04);">
                  <div style="display: flex; gap: 14px; align-items: center;">
                    <div style="width: 48px; height: 48px; border-radius: 12px; background: linear-gradient(135deg, rgba(168,85,247,0.2), rgba(212,175,55,0.2)); display: flex; align-items: center; justify-content: center; font-size: 1.4rem; flex-shrink: 0;">🎁</div>
                    <div>
                      <h4 style="font-size: 0.9rem; color: var(--gold-light); margin-bottom: 4px;">Quà tặng cho ${o.recipient?.name || ''}</h4>
                      <p style="font-size: 0.8rem; color: var(--text-muted);">${o.recipient?.email || ''} · ${o.recipient?.phone || ''}</p>
                      ${o.giftMessage ? `<p style="font-size: 0.82rem; color: var(--text-secondary); margin-top: 6px; font-style: italic; border-left: 2px solid rgba(168,85,247,0.4); padding-left: 10px;">"${o.giftMessage}"</p>` : ''}
                    </div>
                  </div>
                </div>
              ` : ''}

              <div class="glass-card" style="margin-bottom: 20px;">
                <h3 style="font-family: var(--font-body); font-size: 1rem; font-weight: 600; margin-bottom: 16px; display: flex; align-items: center; gap: 8px;">
                  Sản phẩm đã mua
                  <span style="font-size: 0.72rem; color: var(--text-muted); font-weight: 400;">(${o.items.length} sản phẩm)</span>
                </h3>
                <div style="display: flex; flex-direction: column; gap: 10px;">
                  ${displayItems.map(item => {
            const scannedNfcs = JSON.parse(localStorage.getItem('auralink_scanned_nfc') || '[]');
            const isActivated = item.nfcId && scannedNfcs.includes(item.nfcId);
            return `
                    <div style="display: flex; gap: 12px; align-items: center; padding: 10px; border-radius: 10px; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.04);">
                      <div style="width: 46px; height: 46px; background: rgba(0,0,0,0.3); border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                        <img src="${item.img}" style="max-width: 80%; max-height: 80%;" onerror="this.style.display='none'" />
                      </div>
                      <div style="flex: 1;">
                        <p style="font-size: 0.85rem; font-weight: 600;">${item.name}</p>
                        <p style="font-size: 0.7rem; color: var(--text-muted);">Mệnh ${item.category || ''} ${item.qty > 1 ? '· SL: ' + item.qty : ''}</p>
                        ${item.nfcId ? `<span style="display: inline-block; margin-top: 4px; font-size: 0.65rem; padding: 2px 8px; border-radius: 4px; ${isActivated
                ? 'background: rgba(34,197,94,0.1); color: var(--green-badge); border: 1px solid rgba(34,197,94,0.2);'
                : 'background: rgba(255,255,255,0.03); color: var(--text-muted); border: 1px solid rgba(255,255,255,0.06);'
                }">${isActivated ? 'NFC đã kích hoạt' : 'Chưa quét NFC'}</span>` : ''}
                      </div>
                      <div style="text-align: right;">
                        <p style="color: var(--gold-primary); font-weight: 700; font-size: 0.9rem;">${(item.price * item.qty).toLocaleString('vi-VN')}₫</p>
                        ${item.qty > 1 ? `<p style="font-size: 0.68rem; color: var(--text-muted);">${item.price.toLocaleString('vi-VN')}₫ x ${item.qty}</p>` : ''}
                      </div>
                    </div>
                  `}).join('')}
                </div>
                <div style="border-top: 1px solid rgba(255,255,255,0.06); margin-top: 16px; padding-top: 14px;">
                  <div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 0.85rem;">
                    <span style="color: var(--text-muted);">Tạm tính</span>
                    <span>${(o.subtotal || o.total).toLocaleString('vi-VN')} VND</span>
                  </div>
                  <div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 0.85rem;">
                    <span style="color: var(--text-muted);">Phí vận chuyển</span>
                    <span style="color: var(--green-badge);">Miễn phí</span>
                  </div>
                  ${o.discount > 0 ? `
                    <div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 0.85rem;">
                      <span style="color: var(--text-muted);">Giảm giá (${o.discountCode || ''})</span>
                      <span style="color: var(--green-badge);">-${o.discount.toLocaleString('vi-VN')} VND</span>
                    </div>
                  ` : ''}
                  <div style="border-top: 1px solid rgba(255,255,255,0.06); margin-top: 10px; padding-top: 10px; display: flex; justify-content: space-between; font-size: 1.1rem; font-weight: 700;">
                    <span>Tổng thanh toán</span>
                    <span style="color: var(--gold-light);">${finalTotal.toLocaleString('vi-VN')} VND</span>
                  </div>
                </div>
              </div>

              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 20px;">
                <div class="glass-card" style="margin-bottom: 0;">
                  <h4 style="font-size: 0.85rem; color: var(--gold-light); margin-bottom: 12px; display: flex; align-items: center; gap: 6px;">
                    ${o.isGift ? '🎁 Người nhận' : '📍 Giao hàng đến'}
                  </h4>
                  <div style="display: flex; flex-direction: column; gap: 8px; font-size: 0.82rem;">
                    <div style="display: flex; gap: 8px;"><span style="color: var(--text-muted); min-width: 65px;">Tên:</span><span style="color: var(--text-primary); font-weight: 500;">${o.recipient?.name || ''}</span></div>
                    <div style="display: flex; gap: 8px;"><span style="color: var(--text-muted); min-width: 65px;">Email:</span><span style="color: var(--text-primary);">${o.recipient?.email || ''}</span></div>
                    <div style="display: flex; gap: 8px;"><span style="color: var(--text-muted); min-width: 65px;">SĐT:</span><span style="color: var(--text-primary);">${o.recipient?.phone || ''}</span></div>
                    <div style="display: flex; gap: 8px;"><span style="color: var(--text-muted); min-width: 65px;">Địa chỉ:</span><span style="color: var(--text-primary);">${o.recipient?.address || ''}</span></div>
                  </div>
                </div>
                <div class="glass-card" style="margin-bottom: 0;">
                  <h4 style="font-size: 0.85rem; color: var(--gold-light); margin-bottom: 12px; display: flex; align-items: center; gap: 6px;">
                    💳 Thanh toán
                  </h4>
                  <div style="display: flex; flex-direction: column; gap: 8px; font-size: 0.82rem;">
                    <div style="display: flex; gap: 8px;"><span style="color: var(--text-muted); min-width: 80px;">Phương thức:</span><span style="color: var(--text-primary); font-weight: 500;">${o.payment}</span></div>
                    <div style="display: flex; gap: 8px;"><span style="color: var(--text-muted); min-width: 80px;">Trạng thái:</span><span style="color: var(--green-badge); font-weight: 600;">✓ Đã thanh toán</span></div>
                    <div style="display: flex; gap: 8px;"><span style="color: var(--text-muted); min-width: 80px;">Thời gian:</span><span style="color: var(--text-primary);">${new Date(o.date).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span></div>
                  </div>
                </div>
              </div>

            </div>
          `;

          document.body.appendChild(overlay);
          overlay.querySelector('#close-order-detail').addEventListener('click', () => {
            overlay.remove();
          });
        });
      });

      return;
    }

    // ===== TAB SWITCHING =====
    const tabLogin = document.getElementById('tab-login');
    const tabRegister = document.getElementById('tab-register');
    const panelLogin = document.getElementById('panel-login');
    const panelRegister = document.getElementById('panel-register');
    const indicator = document.getElementById('auth-tab-indicator');
    const authTitle = document.getElementById('auth-title');
    const authSubtitle = document.getElementById('auth-subtitle');

    function switchTab(tab) {
      const isLogin = tab === 'login';
      tabLogin.classList.toggle('active', isLogin);
      tabRegister.classList.toggle('active', !isLogin);
      panelLogin.classList.toggle('active', isLogin);
      panelRegister.classList.toggle('active', !isLogin);
      indicator.style.transform = isLogin ? 'translateX(0)' : 'translateX(100%)';
      authTitle.textContent = isLogin ? 'Đăng Nhập' : 'Tạo Tài Khoản';
      authSubtitle.textContent = isLogin ? 'Kết nối hệ sinh thái AuraLink' : 'Tham gia hệ sinh thái AuraLink';

      // Update hash without triggering router
      const newHash = isLogin ? '#/login' : '#/register';
      if (window.location.hash !== newHash) {
        history.replaceState(null, '', newHash);
      }
    }

    if (tabLogin && tabRegister) {
      tabLogin.addEventListener('click', () => switchTab('login'));
      tabRegister.addEventListener('click', () => switchTab('register'));
    }

    // Auto-switch to register if URL hash is #/register
    if (window.location.hash === '#/register') {
      switchTab('register');
    }

    // ===== LOGIN PASSWORD TOGGLE =====
    const toggleLoginPw = document.getElementById('toggle-login-pw');
    const loginPwInput = document.getElementById('l-password');
    if (toggleLoginPw && loginPwInput) {
      toggleLoginPw.addEventListener('click', () => {
        const isPass = loginPwInput.type === 'password';
        loginPwInput.type = isPass ? 'text' : 'password';
        toggleLoginPw.textContent = isPass ? '🙈' : '👁';
      });
    }

    // ===== GOOGLE SIGN IN =====
    const googleBtn = document.getElementById('google-login-btn');
    if (googleBtn) {
      googleBtn.addEventListener('click', () => {
        googleBtn.innerHTML = '<span style="display:flex;align-items:center;gap:8px;justify-content:center;">⏳ Đang kết nối Google...</span>';
        googleBtn.disabled = true;

        googleSignIn(
          (userData) => {
            const accounts = JSON.parse(localStorage.getItem('auralink_accounts') || '[]');
            const exists = accounts.find(a => a.email === userData.email);
            if (!exists) {
              accounts.push({ name: userData.name, email: userData.email, password: '', method: 'google', picture: userData.picture });
              localStorage.setItem('auralink_accounts', JSON.stringify(accounts));
            }

            window.App.user = {
              name: userData.name,
              email: userData.email,
              picture: userData.picture,
              hasPremium: false,
              nfcId: null
            };
            window.App.save();
            window.showToast(`Chào mừng ${userData.name}! Đăng nhập Google thành công ✨`, 'success');

            const authBtn = document.getElementById('authBtn');
            if (authBtn) authBtn.textContent = userData.name;
            window.location.hash = '#/';
          },
          (errorMsg) => {
            window.showToast(errorMsg, 'warning');
            googleBtn.innerHTML = `<svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg> Đăng nhập bằng Google`;
            googleBtn.disabled = false;
          }
        );
      });
    }

    // ===== EMAIL/PASSWORD LOGIN =====
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('l-email').value.trim();
        const password = document.getElementById('l-password').value;

        const btn = document.getElementById('login-btn');
        btn.textContent = 'Đang xác thực...';
        btn.disabled = true;

        setTimeout(() => {
          const accounts = JSON.parse(localStorage.getItem('auralink_accounts') || '[]');
          const account = accounts.find(a => a.email === email);

          if (account) {
            if (account.method === 'google') {
              window.showToast('Tài khoản này đăng ký bằng Google, vui lòng dùng nút Google!', 'warning');
              btn.textContent = 'Đăng Nhập';
              btn.disabled = false;
              return;
            }
            if (account.password !== password) {
              window.showToast('Mật khẩu không đúng!', 'warning');
              btn.textContent = 'Đăng Nhập';
              btn.disabled = false;
              return;
            }
            window.App.user = {
              name: account.name,
              email: account.email,
              picture: account.picture || null,
              hasPremium: false,
              nfcId: null
            };
          } else {
            // Account not found — prompt user to register (like real apps)
            window.showToast('Email chưa được đăng ký! Vui lòng tạo tài khoản trước.', 'warning');
            btn.textContent = 'Đăng Nhập';
            btn.disabled = false;

            // Auto-switch to register tab after a short delay
            setTimeout(() => {
              const tabRegister = document.getElementById('tab-register');
              if (tabRegister) tabRegister.click();
            }, 800);
            return;
          }

          window.App.save();
          window.showToast('Đăng nhập thành công — Chào mừng! ✨', 'success');
          const authBtn = document.getElementById('authBtn');
          if (authBtn) authBtn.textContent = window.App.user.name;
          window.location.hash = '#/';
        }, 1000);
      });
    }

    // ===== REGISTER FORM LOGIC =====
    // Password toggle
    const togglePw = document.getElementById('toggle-pw');
    const pwInput = document.getElementById('r-password');
    if (togglePw && pwInput) {
      togglePw.addEventListener('click', () => {
        const isPass = pwInput.type === 'password';
        pwInput.type = isPass ? 'text' : 'password';
        togglePw.textContent = isPass ? '🙈' : '👁';
      });
    }

    const toggleConfirm = document.getElementById('toggle-confirm');
    const confirmInput = document.getElementById('r-confirm');
    if (toggleConfirm && confirmInput) {
      toggleConfirm.addEventListener('click', () => {
        const isPass = confirmInput.type === 'password';
        confirmInput.type = isPass ? 'text' : 'password';
        toggleConfirm.textContent = isPass ? '🙈' : '👁';
      });
    }

    // Email validation
    const emailInput = document.getElementById('r-email');
    const emailError = document.getElementById('email-error');
    if (emailInput) {
      emailInput.addEventListener('blur', () => {
        const val = emailInput.value.trim();
        if (val && !val.toLowerCase().endsWith('@gmail.com')) {
          emailError.style.display = 'block';
          emailInput.style.borderColor = '#ff6b6b';
        } else {
          emailError.style.display = 'none';
          emailInput.style.borderColor = '';
        }
      });
      emailInput.addEventListener('input', () => {
        emailError.style.display = 'none';
        emailInput.style.borderColor = '';
      });
    }

    // Phone validation
    const phoneInput = document.getElementById('r-phone');
    const phoneError = document.getElementById('phone-error');
    if (phoneInput) {
      phoneInput.addEventListener('input', () => {
        phoneInput.value = phoneInput.value.replace(/[^0-9]/g, '').slice(0, 10);
        phoneError.style.display = 'none';
        phoneInput.style.borderColor = '';
      });
      phoneInput.addEventListener('blur', () => {
        const val = phoneInput.value.trim();
        const vnPhoneRegex = /^0(3[2-9]|5[2689]|7[06-9]|8[1-9]|9[0-9])\d{7}$/;
        if (val && !vnPhoneRegex.test(val)) {
          let msg = 'Số điện thoại không hợp lệ. ';
          if (val.length !== 10) msg += 'Phải đủ 10 số. ';
          else if (!val.startsWith('0')) msg += 'Phải bắt đầu bằng số 0. ';
          else msg += 'Đầu số không đúng.';
          phoneError.textContent = msg;
          phoneError.style.display = 'block';
          phoneInput.style.borderColor = '#ff6b6b';
        } else {
          phoneError.style.display = 'none';
          phoneInput.style.borderColor = '';
        }
      });
    }

    // Password strength
    const strengthBar = document.getElementById('pw-strength-bar');
    const bar1 = document.getElementById('pw-bar-1');
    const bar2 = document.getElementById('pw-bar-2');
    const bar3 = document.getElementById('pw-bar-3');
    const strengthText = document.getElementById('pw-strength-text');
    const requirements = document.getElementById('pw-requirements');

    function checkStrength(pw) {
      let score = 0;
      const checks = [];
      if (pw.length >= 6) score++; else checks.push('≥6 ký tự');
      if (/[A-Z]/.test(pw)) score++; else checks.push('chữ hoa');
      if (/[0-9]/.test(pw)) score++; else checks.push('số');
      if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(pw)) score++; else checks.push('ký tự đặc biệt');
      return { score, checks };
    }

    if (pwInput && strengthBar) {
      pwInput.addEventListener('input', () => {
        const pw = pwInput.value;
        if (!pw) { strengthBar.style.display = 'none'; return; }
        strengthBar.style.display = 'block';

        const { score, checks } = checkStrength(pw);
        const weak = '#ff6b6b', medium = '#ffc107', strong = '#4caf50';
        bar1.style.background = bar2.style.background = bar3.style.background = 'rgba(255,255,255,0.1)';

        if (score <= 1) {
          bar1.style.background = weak;
          strengthText.textContent = '🔴 Yếu'; strengthText.style.color = weak;
        } else if (score <= 2) {
          bar1.style.background = bar2.style.background = medium;
          strengthText.textContent = '🟡 Bình thường'; strengthText.style.color = medium;
        } else if (score === 3) {
          bar1.style.background = bar2.style.background = medium;
          bar3.style.background = 'rgba(255,255,255,0.1)';
          strengthText.textContent = '🟡 Khá'; strengthText.style.color = medium;
        } else {
          bar1.style.background = bar2.style.background = bar3.style.background = strong;
          strengthText.textContent = '🟢 Mạnh'; strengthText.style.color = strong;
        }

        if (requirements) {
          requirements.textContent = checks.length > 0 ? 'Cần: ' + checks.join(', ') : '✓ Đầy đủ';
        }
      });
    }

    // Confirm password match
    const confirmError = document.getElementById('confirm-error');
    if (confirmInput) {
      confirmInput.addEventListener('input', () => {
        if (confirmInput.value && pwInput.value && confirmInput.value !== pwInput.value) {
          confirmError.style.display = 'block';
          confirmInput.style.borderColor = '#ff6b6b';
        } else {
          confirmError.style.display = 'none';
          confirmInput.style.borderColor = '';
        }
      });
    }

    // Register form submit with OTP verification
    const regForm = document.getElementById('register-form');
    let otpSent = false; // Track OTP state
    let otpCountdownTimer = null;

    function startCountdown() {
      let seconds = 60;
      const countdownEl = document.getElementById('otp-countdown');
      const resendBtn = document.getElementById('resend-otp');
      if (resendBtn) resendBtn.disabled = true;

      otpCountdownTimer = setInterval(() => {
        seconds--;
        if (countdownEl) countdownEl.textContent = seconds;
        if (seconds <= 0) {
          clearInterval(otpCountdownTimer);
          if (resendBtn) {
            resendBtn.disabled = false;
            resendBtn.innerHTML = 'Gửi lại';
          }
        }
      }, 1000);
    }

    if (regForm) {
      regForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById('r-name').value.trim();
        const email = document.getElementById('r-email').value.trim();
        const phone = document.getElementById('r-phone').value.trim();
        const password = document.getElementById('r-password').value;
        const confirm = document.getElementById('r-confirm').value;
        const btn = document.getElementById('register-btn');

        // ===== STEP 1: Validate & Send OTP =====
        if (!otpSent) {
          if (!email.toLowerCase().endsWith('@gmail.com')) {
            window.showToast('Email phải có đuôi @gmail.com!', 'warning');
            emailError.style.display = 'block';
            emailInput.style.borderColor = '#ff6b6b';
            return;
          }

          const vnPhoneRegex = /^0(3[2-9]|5[2689]|7[06-9]|8[1-9]|9[0-9])\d{7}$/;
          if (!vnPhoneRegex.test(phone)) {
            window.showToast('Số điện thoại không hợp lệ!', 'warning');
            phoneError.style.display = 'block';
            phoneInput.style.borderColor = '#ff6b6b';
            return;
          }

          if (password.length < 6) {
            window.showToast('Mật khẩu phải có ít nhất 6 ký tự!', 'warning');
            return;
          }

          if (password !== confirm) {
            window.showToast('Mật khẩu xác nhận không khớp!', 'warning');
            confirmError.style.display = 'block';
            confirmInput.style.borderColor = '#ff6b6b';
            return;
          }

          // Check if email already exists
          const accounts = JSON.parse(localStorage.getItem('auralink_accounts') || '[]');
          const exists = accounts.find(a => a.email === email);
          if (exists) {
            window.showToast('Email này đã được đăng ký!', 'warning');
            return;
          }

          // Send OTP
          btn.textContent = '⏳ Đang gửi mã OTP...';
          btn.disabled = true;

          const result = await sendOTP(email, name);
          if (result.success) {
            otpSent = true;
            window.showToast('📧 ' + result.message, 'success');

            // Show OTP section
            const otpSection = document.getElementById('otp-section');
            const otpSentEmail = document.getElementById('otp-sent-email');
            if (otpSection) otpSection.style.display = 'block';
            if (otpSentEmail) otpSentEmail.textContent = email;

            btn.textContent = 'Xác nhận & Tạo tài khoản';
            btn.disabled = false;

            // Start countdown for resend
            startCountdown();

            // Focus OTP input
            const otpInput = document.getElementById('otp-input');
            if (otpInput) otpInput.focus();
          } else {
            window.showToast('❌ ' + result.message, 'warning');
            btn.textContent = 'Gửi mã OTP';
            btn.disabled = false;
          }
          return;
        }

        // ===== STEP 2: Verify OTP & Create Account =====
        const otpInput = document.getElementById('otp-input');
        const otpCode = otpInput ? otpInput.value.trim() : '';
        const otpError = document.getElementById('otp-error');

        if (!otpCode || otpCode.length !== 6) {
          if (otpError) {
            otpError.textContent = 'Vui lòng nhập đầy đủ mã OTP 6 số!';
            otpError.style.display = 'block';
          }
          return;
        }

        const verification = verifyOTP(otpCode, email);
        if (!verification.valid) {
          if (otpError) {
            otpError.textContent = verification.message;
            otpError.style.display = 'block';
          }
          window.showToast('❌ ' + verification.message, 'warning');
          return;
        }

        // OTP verified! Create account
        btn.textContent = '⏳ Đang tạo tài khoản...';
        btn.disabled = true;

        setTimeout(() => {
          const accounts = JSON.parse(localStorage.getItem('auralink_accounts') || '[]');
          accounts.push({ name, email, phone, password, method: 'email', verified: true });
          localStorage.setItem('auralink_accounts', JSON.stringify(accounts));

          window.App.user = { name, email, hasPremium: false, nfcId: null };
          window.App.save();
          window.showToast('🎉 Xác thực thành công! Chào mừng đến AuraLink ✨', 'success');

          otpSent = false;
          if (otpCountdownTimer) clearInterval(otpCountdownTimer);

          const authBtn = document.getElementById('authBtn');
          if (authBtn) authBtn.textContent = name;
          window.location.hash = '#/';
        }, 800);
      });

      // Resend OTP button
      const resendBtn = document.getElementById('resend-otp');
      if (resendBtn) {
        resendBtn.addEventListener('click', async () => {
          const email = document.getElementById('r-email').value.trim();
          const name = document.getElementById('r-name').value.trim();
          resendBtn.disabled = true;
          resendBtn.innerHTML = '⏳ Đang gửi...';

          const result = await sendOTP(email, name);
          if (result.success) {
            window.showToast('📧 Đã gửi lại mã OTP!', 'success');
            startCountdown();
          } else {
            window.showToast('❌ ' + result.message, 'warning');
            resendBtn.disabled = false;
            resendBtn.innerHTML = 'Gửi lại';
          }
        });
      }
    }
  }
};
