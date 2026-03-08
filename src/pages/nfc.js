export const Nfc = {
  render: () => {
    const user = window.App ? window.App.user : null;

    // Get all orders for this user
    const orders = JSON.parse(localStorage.getItem('auralink_orders') || '[]');
    const userOrders = user ? orders.filter(o => o.customer && o.customer.email === user.email) : [];
    const hasPurchased = userOrders.length > 0;

    // Collect all items with NFC IDs from orders
    const nfcItems = [];
    userOrders.forEach(order => {
      (order.items || []).forEach(item => {
        if (item.nfcId) {
          nfcItems.push({ ...item, orderId: order.id, orderDate: order.date });
        }
      });
    });

    // Get scanned NFC state
    const scannedNfcs = JSON.parse(localStorage.getItem('auralink_scanned_nfc') || '[]');

    return `
      <div class="container fade-in" style="padding-top: 32px;">
        <!-- Hero Header -->
        <div style="text-align: center; margin-bottom: 40px;">
          <h1 style="margin-bottom: 8px; font-size: 2rem;">Cổng Kết Nối NFC</h1>
          <p style="color: var(--text-secondary); font-size: 0.9rem;">Chạm để kết nối năng lượng đá phong thủy AuraLink</p>
        </div>

        <!-- Main 2-column layout -->
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 28px; align-items: start; margin-bottom: 40px;">

          <!-- Left: Account + Crystal + Products -->
          <div>
            <!-- Account Status -->
            ${!user ? `
              <div class="glass-card" style="margin-bottom: 24px; border-color: rgba(239,68,68,0.2); text-align: center; padding: 32px;">
                <div style="width: 56px; height: 56px; border-radius: 50%; background: rgba(239,68,68,0.1); display: flex; align-items: center; justify-content: center; margin: 0 auto 16px; font-size: 1.5rem;">🔒</div>
                <h3 style="margin-bottom: 8px; font-size: 1rem;">Chưa đăng nhập</h3>
                <p style="color: var(--text-secondary); font-size: 0.85rem; margin-bottom: 20px;">Vui lòng đăng nhập để sử dụng tính năng NFC</p>
                <a href="#/login" class="btn btn-primary">Đăng nhập →</a>
              </div>
            ` : !hasPurchased ? `
              <div class="glass-card" style="margin-bottom: 24px; border-color: rgba(251,191,36,0.2); text-align: center; padding: 28px;">
                <div style="width: 48px; height: 48px; border-radius: 50%; background: rgba(251,191,36,0.1); display: flex; align-items: center; justify-content: center; margin: 0 auto 14px; font-size: 1.3rem;">⚠️</div>
                <h3 style="margin-bottom: 4px; font-size: 1rem;">Chào ${user.name}</h3>
                <p style="color: var(--text-secondary); font-size: 0.82rem; margin-bottom: 18px;">Bạn cần mua ít nhất 1 sản phẩm đá phong thủy để kích hoạt chip NFC.</p>
                <a href="#/shop" class="btn btn-primary btn-full">🛒 Mua sắm ngay</a>
              </div>
            ` : `
              <div class="glass-card" style="margin-bottom: 24px; border-color: rgba(34,197,94,0.2); padding: 16px 20px;">
                <div style="display: flex; gap: 14px; align-items: center;">
                  ${user.picture
        ? '<img src="' + user.picture + '" style="width: 44px; height: 44px; border-radius: 12px; object-fit: cover;" referrerpolicy="no-referrer" />'
        : '<div style="width: 44px; height: 44px; border-radius: 12px; background: linear-gradient(135deg, var(--purple-primary), var(--gold-primary)); display: flex; align-items: center; justify-content: center; font-size: 1.1rem;">👤</div>'
      }
                  <div style="flex: 1;">
                    <p style="font-size: 0.85rem; font-weight: 600; color: var(--text-primary);">${user.name}</p>
                    <p style="font-size: 0.72rem; color: var(--text-muted);">${user.email}</p>
                  </div>
                  <span style="display: inline-flex; align-items: center; gap: 4px; font-size: 0.7rem; color: var(--green-badge); background: rgba(34,197,94,0.1); padding: 4px 10px; border-radius: 6px;">
                    <span style="width: 6px; height: 6px; border-radius: 50%; background: var(--green-badge);"></span>
                    ${scannedNfcs.length}/${nfcItems.length} đã quét
                  </span>
                </div>
              </div>
            `}

            <!-- Crystal Display -->
            <div style="text-align: center;">
              <div class="nfc-crystal-container" style="margin-bottom: 24px;">
                <div class="nfc-crystal-glow"></div>
                <div class="nfc-particles"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>
                <div class="nfc-ring"></div>
                <div class="nfc-ring"></div>
                <div class="nfc-ring"></div>
                <div class="nfc-orbit"></div>
                <div class="nfc-icon">NFC</div>
              </div>
            </div>

            <!-- NFC Products List -->
            ${hasPurchased && nfcItems.length > 0 ? `
              <div class="glass-card" style="border-color: rgba(168,85,247,0.2);">
                <h3 style="font-size: 0.95rem; margin-bottom: 16px; color: var(--gold-light); display: flex; align-items: center; gap: 8px;">
                  📡 Sản phẩm NFC của bạn
                  <span style="font-size: 0.72rem; color: var(--text-muted); font-weight: 400;">(${nfcItems.length} sản phẩm)</span>
                </h3>
                <div style="display: flex; flex-direction: column; gap: 10px;" id="nfc-product-list">
                  ${nfcItems.map((item, idx) => {
        const isScanned = scannedNfcs.includes(item.nfcId);
        return `
                    <div class="nfc-product-item" data-nfc-id="${item.nfcId}" data-idx="${idx}" style="display: flex; gap: 12px; align-items: center; padding: 12px 14px; border-radius: 12px; background: ${isScanned ? 'rgba(34,197,94,0.04)' : 'rgba(255,255,255,0.02)'}; border: 1px solid ${isScanned ? 'rgba(34,197,94,0.2)' : 'rgba(255,255,255,0.06)'}; transition: all 0.3s;">
                      <div style="width: 44px; height: 44px; background: rgba(0,0,0,0.25); border-radius: 10px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                        <img src="${item.img}" style="max-width: 80%; max-height: 80%;" onerror="this.style.display='none'" />
                      </div>
                      <div style="flex: 1; min-width: 0;">
                        <p style="font-size: 0.82rem; font-weight: 600; margin-bottom: 2px;">${item.name}</p>
                        <div style="display: flex; gap: 8px; align-items: center;">
                          <span style="font-family: monospace; font-size: 0.7rem; color: var(--gold-light); background: rgba(212,175,55,0.08); padding: 2px 8px; border-radius: 4px;">${item.nfcId}</span>
                          ${isScanned ? '<span style="font-size: 0.65rem; color: var(--green-badge);">✓ Đã quét</span>' : ''}
                        </div>
                      </div>
                      <div style="display: flex; gap: 6px; flex-shrink: 0;">
                        ${isScanned ? `
                          <a href="#/tarot?nfc=${item.nfcId}" class="btn btn-primary btn-sm" style="white-space: nowrap; padding: 8px 14px; font-size: 0.75rem; text-decoration: none;">🔮 Xem Tarot</a>
                          <button class="btn btn-outline btn-sm scan-nfc-btn" data-nfc-id="${item.nfcId}" data-product-name="${item.name}" style="padding: 8px 10px; font-size: 0.75rem;" title="Quét lại">📡</button>
                        ` : `
                          <button class="btn btn-primary btn-sm scan-nfc-btn" data-nfc-id="${item.nfcId}" data-product-name="${item.name}" style="white-space: nowrap; padding: 8px 14px; font-size: 0.75rem;">📡 Quét NFC</button>
                        `}
                      </div>
                    </div>`;
      }).join('')}
                </div>
              </div>
            ` : ''}
          </div>

          <!-- Right: Instructions + Tech Info -->
          <div>
            <div class="glass-card" style="margin-bottom: 20px;">
              <h3 style="margin-bottom: 20px; color: var(--gold-light); font-size: 1rem; display: flex; align-items: center; gap: 8px;">📋 Hướng dẫn kết nối</h3>
              <div style="display: flex; flex-direction: column; gap: 18px;">
                <div style="display: flex; gap: 14px; align-items: start;">
                  <span style="width: 32px; height: 32px; border-radius: 8px; background: var(--purple-primary); color: white; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.8rem; flex-shrink: 0;">1</span>
                  <div>
                    <h4 style="font-size: 0.88rem; font-weight: 600; margin-bottom: 4px;">Mua sản phẩm</h4>
                    <p style="font-size: 0.8rem; color: var(--text-secondary); line-height: 1.5;">Chọn viên đá phong thủy phù hợp với mệnh và hoàn tất thanh toán.</p>
                  </div>
                </div>
                <div style="display: flex; gap: 14px; align-items: start;">
                  <span style="width: 32px; height: 32px; border-radius: 8px; background: var(--purple-primary); color: white; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.8rem; flex-shrink: 0;">2</span>
                  <div>
                    <h4 style="font-size: 0.88rem; font-weight: 600; margin-bottom: 4px;">Bật NFC trên điện thoại</h4>
                    <p style="font-size: 0.8rem; color: var(--text-secondary); line-height: 1.5;">Truy cập cài đặt trên điện thoại và kích hoạt tính năng NFC.</p>
                  </div>
                </div>
                <div style="display: flex; gap: 14px; align-items: start;">
                  <span style="width: 32px; height: 32px; border-radius: 8px; background: var(--purple-primary); color: white; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.8rem; flex-shrink: 0;">3</span>
                  <div>
                    <h4 style="font-size: 0.88rem; font-weight: 600; margin-bottom: 4px;">Quét NFC từng sản phẩm</h4>
                    <p style="font-size: 0.8rem; color: var(--text-secondary); line-height: 1.5;">Chạm điện thoại vào từng viên đá để kích hoạt chip NFC riêng.</p>
                  </div>
                </div>
                <div style="display: flex; gap: 14px; align-items: start;">
                  <span style="width: 32px; height: 32px; border-radius: 8px; background: var(--purple-primary); color: white; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.8rem; flex-shrink: 0;">4</span>
                  <div>
                    <h4 style="font-size: 0.88rem; font-weight: 600; margin-bottom: 4px;">Truy cập Tarot Premium</h4>
                    <p style="font-size: 0.8rem; color: var(--text-secondary); line-height: 1.5;">Sau khi quét NFC, bạn sẽ mở khóa quyền xem Tarot Premium.</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Tech Info -->
            <div style="display: flex; flex-direction: column; gap: 10px;">
              <div class="glass-card" style="margin-bottom: 0; padding: 14px 18px;">
                <div style="display: flex; gap: 12px; align-items: center;">
                  <span style="width: 36px; height: 36px; border-radius: 10px; background: rgba(96,165,250,0.1); display: flex; align-items: center; justify-content: center; font-size: 1rem; flex-shrink: 0;">📱</span>
                  <div>
                    <p style="font-size: 0.75rem; color: var(--text-muted);">Tương thích</p>
                    <p style="font-size: 0.82rem; color: var(--text-primary);">iPhone 7+, Android 5.0+</p>
                  </div>
                </div>
              </div>
              <div class="glass-card" style="margin-bottom: 0; padding: 14px 18px;">
                <div style="display: flex; gap: 12px; align-items: center;">
                  <span style="width: 36px; height: 36px; border-radius: 10px; background: rgba(34,197,94,0.1); display: flex; align-items: center; justify-content: center; font-size: 1rem; flex-shrink: 0;">🔒</span>
                  <div>
                    <p style="font-size: 0.75rem; color: var(--text-muted);">Bảo mật</p>
                    <p style="font-size: 0.82rem; color: var(--text-primary);">Mã hóa NDEF End-to-End</p>
                  </div>
                </div>
              </div>
              <div class="glass-card" style="margin-bottom: 0; padding: 14px 18px;">
                <div style="display: flex; gap: 12px; align-items: center;">
                  <span style="width: 36px; height: 36px; border-radius: 10px; background: rgba(168,85,247,0.1); display: flex; align-items: center; justify-content: center; font-size: 1rem; flex-shrink: 0;">⚡</span>
                  <div>
                    <p style="font-size: 0.75rem; color: var(--text-muted);">Tốc độ</p>
                    <p style="font-size: 0.82rem; color: var(--text-primary);">Kết nối dưới 1 giây</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },
  afterRender: () => {
    // Per-product NFC scan buttons
    document.querySelectorAll('.scan-nfc-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const nfcId = btn.dataset.nfcId;
        const productName = btn.dataset.productName;
        const scannedNfcs = JSON.parse(localStorage.getItem('auralink_scanned_nfc') || '[]');

        // Already scanned
        if (scannedNfcs.includes(nfcId)) {
          window.showToast(`${productName} đã được quét trước đó`, 'info');
          return;
        }

        // Simulate NFC scanning
        btn.textContent = '📡 Đang quét...';
        btn.disabled = true;

        setTimeout(() => {
          // Save scanned NFC
          scannedNfcs.push(nfcId);
          localStorage.setItem('auralink_scanned_nfc', JSON.stringify(scannedNfcs));

          window.showToast(`✅ Đã quét NFC: ${productName}`, 'nfc');

          // Redirect to Tarot after short delay
          setTimeout(() => {
            window.showToast('🔮 Đang mở Thánh Đường Tarot...', 'tarot');
            setTimeout(() => {
              window.location.hash = `#/tarot?nfc=${nfcId}`;
            }, 800);
          }, 600);
        }, 1500);
      });
    });
  }
};
