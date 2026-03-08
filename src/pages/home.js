import { initCrystal3D } from '../components/crystal3d.js';

let cleanupCrystal = null;

export const Home = {
  render: () => {
    return `
      <div class="container fade-in">
        <!-- ==============================
             HERO SECTION — 3D Crystal
             ============================== -->
        <section class="hero-flex" style="display: flex; flex-wrap: wrap; align-items: center; min-height: 80vh; gap: 24px; padding: 40px 0;">
          <div style="flex: 1; min-width: 280px;">
            <h1 style="margin-bottom: 20px; line-height: 1.15; font-size: clamp(2rem, 5vw, 3.5rem);">
              Năng Lượng Đá Quý <br>& Công Nghệ Tương Lai
            </h1>
            <p style="font-size: 1rem; color: var(--text-secondary); margin-bottom: 28px; max-width: 440px; line-height: 1.7;">
              Mỗi sản phẩm AuraLink là một chiếc chìa khóa NFC định danh — kết nối bạn với vũ trụ Tarot chuyên sâu và năng lượng phong thủy cá nhân hóa.
            </p>
            <div style="display: flex; gap: 12px; flex-wrap: wrap;">
              <a href="#/shop" class="btn btn-primary btn-lg">Mua Ngay →</a>
              <a href="javascript:void(0)" class="btn btn-outline" id="scroll-to-intro">Tìm Hiểu Thêm</a>
            </div>
          </div>
          <div style="flex: 1; min-width: 280px; height: 400px; position: relative;" id="crystal-3d-container">
            <!-- Three.js renders here -->
          </div>
        </section>

        <!-- ==============================
             BỘ SƯU TẬP ĐÁ QUÝ
             ============================== -->
        <section id="intro-section" style="padding: 60px 0;" class="slide-up">
          <div style="text-align: center; margin-bottom: 32px;">
            <h2 style="margin-bottom: 8px;">Bộ Sưu Tập Đá Quý</h2>
            <p style="color: var(--text-secondary); max-width: 520px; margin: 0 auto; font-size: 0.9rem;">
              Những viên đá được tuyển chọn kỹ lưỡng mang lại năng lượng tích cực, bình an và may mắn cho chủ nhân.
            </p>
          </div>
          <div class="grid grid-cols-3">
            <div class="glass-card" style="text-align: center; padding: 28px;">
              <div style="font-size: 2.5rem; margin-bottom: 14px;">💎</div>
              <h3 style="font-size: 1.1rem; margin-bottom: 8px;">Đá Tự Nhiên 100%</h3>
              <p style="color: var(--text-secondary); font-size: 0.85rem; line-height: 1.5;">Tinh thể tự nhiên chọn lọc, phân loại theo Mệnh Ngũ Hành cá nhân.</p>
            </div>
            <div class="glass-card" style="text-align: center; padding: 28px;">
              <div style="font-size: 2.5rem; margin-bottom: 14px;">📡</div>
              <h3 style="font-size: 1.1rem; margin-bottom: 8px;">Chip NFC Thông Minh</h3>
              <p style="color: var(--text-secondary); font-size: 0.85rem; line-height: 1.5;">Chạm smartphone để định danh chủ nhân và mở khóa tính năng độc quyền.</p>
            </div>
            <div class="glass-card" style="text-align: center; padding: 28px;">
              <div style="font-size: 2.5rem; margin-bottom: 14px;">🔮</div>
              <h3 style="font-size: 1.1rem; margin-bottom: 8px;">Tarot Cá Nhân Hóa</h3>
              <p style="color: var(--text-secondary); font-size: 0.85rem; line-height: 1.5;">Hệ thống AI Tarot giải mã năng lượng riêng dành cho chủ nhân móc khóa.</p>
            </div>
          </div>
        </section>

        <!-- ==============================
             SẢN PHẨM NỔI BẬT
             ============================== -->
        <section style="padding: 60px 0;" class="slide-up">
          <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 28px; flex-wrap: wrap; gap: 12px;">
            <div>
              <h2 style="margin-bottom: 4px; text-align: left;">Sản phẩm nổi bật</h2>
            </div>
            <a href="#/shop" style="color: var(--gold-primary); font-weight: 500; font-size: 0.9rem;">XEM TẤT CẢ →</a>
          </div>
          <div class="grid grid-cols-4" id="home-products"></div>
        </section>

        <!-- ==============================
             GALLERY — Đá Phong Thủy
             ============================== -->
        <section style="padding: 60px 0;" class="slide-up">
          <div style="text-align: center; margin-bottom: 32px;">
            <h2 style="margin-bottom: 8px;">Bộ Sưu Tập Ngũ Hành</h2>
            <p style="color: var(--text-secondary); max-width: 520px; margin: 0 auto; font-size: 0.9rem;">
              Mỗi viên đá mang một sắc thái riêng — tương ứng năng lượng Ngũ Hành.
            </p>
          </div>
          <div class="grid" style="grid-template-columns: repeat(4, 1fr); gap: 12px;">
            <div style="position: relative; border-radius: 14px; overflow: hidden; aspect-ratio: 1; cursor: pointer;" class="stone-gallery-item">
              <img src="/images/stone-rose-quartz.png" style="width:100%;height:100%;object-fit:cover;transition:transform 0.5s;" />
              <div style="position:absolute;bottom:0;left:0;right:0;padding:10px;background:linear-gradient(transparent,rgba(0,0,0,0.8));font-size:0.8rem;font-weight:600;">Thạch Anh Hồng</div>
            </div>
            <div style="position: relative; border-radius: 14px; overflow: hidden; aspect-ratio: 1; cursor: pointer;" class="stone-gallery-item">
              <img src="/images/stone-amethyst.png" style="width:100%;height:100%;object-fit:cover;transition:transform 0.5s;" />
              <div style="position:absolute;bottom:0;left:0;right:0;padding:10px;background:linear-gradient(transparent,rgba(0,0,0,0.8));font-size:0.8rem;font-weight:600;">Thạch Anh Tím</div>
            </div>
            <div style="position: relative; border-radius: 14px; overflow: hidden; aspect-ratio: 1; cursor: pointer;" class="stone-gallery-item">
              <img src="/images/stone-tiger-eye.png" style="width:100%;height:100%;object-fit:cover;transition:transform 0.5s;" />
              <div style="position:absolute;bottom:0;left:0;right:0;padding:10px;background:linear-gradient(transparent,rgba(0,0,0,0.8));font-size:0.8rem;font-weight:600;">Đá Mắt Hổ</div>
            </div>
            <div style="position: relative; border-radius: 14px; overflow: hidden; aspect-ratio: 1; cursor: pointer;" class="stone-gallery-item">
              <img src="/images/stone-black-agate.png" style="width:100%;height:100%;object-fit:cover;transition:transform 0.5s;" />
              <div style="position:absolute;bottom:0;left:0;right:0;padding:10px;background:linear-gradient(transparent,rgba(0,0,0,0.8));font-size:0.8rem;font-weight:600;">Đá Mã Não Đen</div>
            </div>
          </div>
        </section>

        <!-- ==============================
             TAROT ĐẶC QUYỀN — Stitch AI Section
             ============================== -->
        <section style="padding: 60px 0;" class="slide-up">
          <div style="text-align: center; margin-bottom: 32px;">
            <h2 style="margin-bottom: 8px;">Tarot Đặc Quyền</h2>
            <p style="color: var(--text-secondary); max-width: 520px; margin: 0 auto; font-size: 0.9rem;">
              Hệ thống trải bài Tarot 3 lá — Quá Khứ, Hiện Tại, Tương Lai — dành riêng cho chủ sở hữu móc khóa AuraLink.
            </p>
          </div>

          <div class="grid grid-cols-2" style="gap: 32px; align-items: center; max-width: 900px; margin: 0 auto;">
            <!-- Left: Visual -->
            <div style="text-align: center;">
              <div style="display: flex; gap: 12px; justify-content: center; margin-bottom: 24px;">
                <div class="glass-card" style="width: 100px; height: 150px; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 12px; border-color: rgba(212,175,55,0.3);">
                  <span style="font-size: 2rem; margin-bottom: 6px;">🗝️</span>
                  <span style="font-size: 0.6rem; font-weight: 600; letter-spacing: 1px; color: var(--text-muted);">QUÁ KHỨ</span>
                </div>
                <div class="glass-card" style="width: 100px; height: 150px; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 12px; border-color: rgba(212,175,55,0.3); transform: translateY(-10px);">
                  <span style="font-size: 2rem; margin-bottom: 6px;">⚡</span>
                  <span style="font-size: 0.6rem; font-weight: 600; letter-spacing: 1px; color: var(--text-muted);">HIỆN TẠI</span>
                </div>
                <div class="glass-card" style="width: 100px; height: 150px; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 12px; border-color: rgba(212,175,55,0.3);">
                  <span style="font-size: 2rem; margin-bottom: 6px;">🌟</span>
                  <span style="font-size: 0.6rem; font-weight: 600; letter-spacing: 1px; color: var(--text-muted);">TƯƠNG LAI</span>
                </div>
              </div>
              <a href="#/tarot" class="btn btn-secondary">Trải Bài Ngay 🔮</a>
            </div>

            <!-- Right: Info -->
            <div>
              <h3 style="font-size: 1.2rem; margin-bottom: 16px;">Trải nghiệm Tarot cá nhân hóa</h3>
              <div style="display: flex; flex-direction: column; gap: 16px;">
                <div style="display: flex; gap: 12px; align-items: start;">
                  <div style="width: 32px; height: 32px; border-radius: 50%; background: var(--purple-primary); display: flex; align-items: center; justify-content: center; flex-shrink: 0; font-size: 0.8rem; color: white; font-weight: 700;">1</div>
                  <div>
                    <h4 style="font-family: var(--font-body); font-size: 0.9rem; font-weight: 600; margin-bottom: 4px;">Mua sản phẩm AuraLink</h4>
                    <p style="font-size: 0.82rem; color: var(--text-secondary); line-height: 1.5;">Chọn viên đá phong thủy phù hợp với Mệnh Ngũ Hành của bạn.</p>
                  </div>
                </div>
                <div style="display: flex; gap: 12px; align-items: start;">
                  <div style="width: 32px; height: 32px; border-radius: 50%; background: var(--purple-primary); display: flex; align-items: center; justify-content: center; flex-shrink: 0; font-size: 0.8rem; color: white; font-weight: 700;">2</div>
                  <div>
                    <h4 style="font-family: var(--font-body); font-size: 0.9rem; font-weight: 600; margin-bottom: 4px;">Nhận NFC ID độc quyền</h4>
                    <p style="font-size: 0.82rem; color: var(--text-secondary); line-height: 1.5;">Sau khi thanh toán, hệ thống tự động cấp mã NFC và tài khoản Premium.</p>
                  </div>
                </div>
                <div style="display: flex; gap: 12px; align-items: start;">
                  <div style="width: 32px; height: 32px; border-radius: 50%; background: var(--purple-primary); display: flex; align-items: center; justify-content: center; flex-shrink: 0; font-size: 0.8rem; color: white; font-weight: 700;">3</div>
                  <div>
                    <h4 style="font-family: var(--font-body); font-size: 0.9rem; font-weight: 600; margin-bottom: 4px;">Trải bài xem vận mệnh</h4>
                    <p style="font-size: 0.82rem; color: var(--text-secondary); line-height: 1.5;">Khám phá 3 lá bài từ vũ trụ — giải mã Quá Khứ, Hiện Tại, Tương Lai.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- ==============================
             TAROT READINGS PREVIEW
             ============================== -->
        <section style="padding: 60px 0;" class="slide-up">
          <div style="text-align: center; margin-bottom: 32px;">
            <h2 style="margin-bottom: 8px;">Tarot Readings</h2>
            <p style="color: var(--text-secondary); max-width: 520px; margin: 0 auto; font-size: 0.9rem;">
              Mỗi lần trải bài là một cuộc đối thoại với vũ trụ — lá bài phản chiếu năng lượng hiện tại của bạn.
            </p>
          </div>
          <div class="grid grid-cols-3" style="max-width: 800px; margin: 0 auto;">
            <div class="glass-card" style="text-align: center; padding: 24px; border-color: rgba(212,175,55,0.2);">
              <span style="font-size: 2.5rem; display: block; margin-bottom: 12px;">🗝️</span>
              <h3 style="font-size: 1rem; margin-bottom: 8px; color: var(--gold-primary);">Chìa Khóa</h3>
              <p style="font-size: 0.82rem; color: var(--text-secondary); line-height: 1.5;">Mở cánh cửa bí ẩn đã đóng, giải phóng năng lượng tích cực.</p>
            </div>
            <div class="glass-card" style="text-align: center; padding: 24px; border-color: rgba(212,175,55,0.2);">
              <span style="font-size: 2.5rem; display: block; margin-bottom: 12px;">⚡</span>
              <h3 style="font-size: 1rem; margin-bottom: 8px; color: var(--gold-primary);">Sức Mạnh</h3>
              <p style="font-size: 0.82rem; color: var(--text-secondary); line-height: 1.5;">Năng lượng đang dồi dào, tập trung và hành động ngay.</p>
            </div>
            <div class="glass-card" style="text-align: center; padding: 24px; border-color: rgba(212,175,55,0.2);">
              <span style="font-size: 2.5rem; display: block; margin-bottom: 12px;">🌟</span>
              <h3 style="font-size: 1rem; margin-bottom: 8px; color: var(--gold-primary);">Ngôi Sao</h3>
              <p style="font-size: 0.82rem; color: var(--text-secondary); line-height: 1.5;">Ánh sáng dẫn lối, vũ trụ sắp mang đến điều tuyệt vời.</p>
            </div>
          </div>
        </section>

        <!-- ==============================
             KHÁCH HÀNG — Testimonials
             ============================== -->
        <section style="padding: 60px 0;" class="slide-up">
          <div style="text-align: center; margin-bottom: 32px;">
            <h2 style="margin-bottom: 8px;">Khách Hàng Nói Về AuraLink</h2>
          </div>
          <div class="grid grid-cols-3" style="max-width: 900px; margin: 0 auto;">
            <div class="glass-card" style="padding: 24px;">
              <div style="display: flex; gap: 10px; align-items: center; margin-bottom: 14px;">
                <div style="width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, var(--purple-primary), var(--gold-primary)); display: flex; align-items: center; justify-content: center; font-size: 1rem;">👩</div>
                <div>
                  <p style="font-weight: 600; font-size: 0.88rem;">Trần Thị Thu</p>
                  <p style="font-size: 0.72rem; color: var(--text-muted);">Mệnh Thủy</p>
                </div>
              </div>
              <p style="color: var(--text-secondary); font-size: 0.85rem; line-height: 1.6; font-style: italic;">"Lần đầu tiên tôi cảm thấy viên đá phong thủy thực sự kết nối được với mình. Chức năng Tarot rất thú vị!"</p>
              <div style="margin-top: 10px; color: var(--gold-primary); font-size: 0.75rem;">⭐⭐⭐⭐⭐</div>
            </div>
            <div class="glass-card" style="padding: 24px;">
              <div style="display: flex; gap: 10px; align-items: center; margin-bottom: 14px;">
                <div style="width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, var(--gold-primary), #FB923C); display: flex; align-items: center; justify-content: center; font-size: 1rem;">👨</div>
                <div>
                  <p style="font-weight: 600; font-size: 0.88rem;">Nguyễn Minh An</p>
                  <p style="font-size: 0.72rem; color: var(--text-muted);">Mệnh Kim</p>
                </div>
              </div>
              <p style="color: var(--text-secondary); font-size: 0.85rem; line-height: 1.6; font-style: italic;">"Ý tưởng NFC cực kỳ sáng tạo. Chỉ cần chạm điện thoại vào đá là xem được profile năng lượng."</p>
              <div style="margin-top: 10px; color: var(--gold-primary); font-size: 0.75rem;">⭐⭐⭐⭐⭐</div>
            </div>
            <div class="glass-card" style="padding: 24px;">
              <div style="display: flex; gap: 10px; align-items: center; margin-bottom: 14px;">
                <div style="width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, #F472B6, var(--purple-primary)); display: flex; align-items: center; justify-content: center; font-size: 1rem;">👩</div>
                <div>
                  <p style="font-weight: 600; font-size: 0.88rem;">Lê Hồng Nhung</p>
                  <p style="font-size: 0.72rem; color: var(--text-muted);">Mệnh Hỏa</p>
                </div>
              </div>
              <p style="color: var(--text-secondary); font-size: 0.85rem; line-height: 1.6; font-style: italic;">"Tôi mua làm quà tặng bạn bè, ai cũng thích. Viên đá đẹp và ý nghĩa, xem Tarot mỗi ngày rất vui."</p>
              <div style="margin-top: 10px; color: var(--gold-primary); font-size: 0.75rem;">⭐⭐⭐⭐⭐</div>
            </div>
          </div>
        </section>

        <!-- ==============================
             CTA FINAL
             ============================== -->
        <section style="padding: 60px 0; text-align: center;" class="slide-up">
          <div class="glass-card" style="max-width: 700px; margin: 0 auto; padding: 48px 32px; border-color: rgba(212,175,55,0.2); text-align: center;">
            <h2 style="font-size: 1.8rem; margin-bottom: 12px;">Sẵn Sàng Kết Nối Vũ Trụ?</h2>
            <p style="color: var(--text-secondary); max-width: 420px; margin: 0 auto 24px; font-size: 0.9rem; line-height: 1.6;">
              Tìm viên đá phong thủy cộng hưởng với năng lượng của bạn. Mỗi sản phẩm đi kèm NFC và quyền truy cập Tarot trọn đời.
            </p>
            <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
              <a href="#/shop" class="btn btn-primary btn-lg">Khám Phá Cửa Hàng →</a>
              <a href="#/nfc" class="btn btn-outline">Tìm Hiểu NFC</a>
            </div>
          </div>
        </section>
      </div>
    `;
  },
  afterRender: () => {
    // Cleanup previous crystal
    if (cleanupCrystal) {
      cleanupCrystal();
      cleanupCrystal = null;
    }

    // Init 3D Crystal
    setTimeout(() => {
      cleanupCrystal = initCrystal3D('crystal-3d-container');
    }, 100);

    // Scroll to intro section
    const scrollBtn = document.getElementById('scroll-to-intro');
    if (scrollBtn) {
      scrollBtn.addEventListener('click', () => {
        document.getElementById('intro-section')?.scrollIntoView({ behavior: 'smooth' });
      });
    }

    // Best Sellers product cards — same structure as Shop page
    const products = [
      { id: 1, name: 'Móc khóa Thạch Anh Tím', desc: 'Tăng trực giác, thanh lọc năng lượng tiêu cực.', price: 250000, img: '/images/product-amethyst.png', category: 'Thủy' },
      { id: 2, name: 'Móc khóa Aquamarine', desc: 'Thanh lọc tâm trí, bình an và sáng suốt.', price: 320000, img: '/images/product-aquamarine.png', category: 'Thủy' },
      { id: 3, name: 'Thạch Anh Vàng Citrine', desc: 'Thu hút tài lộc, năng lượng dương tích cực.', price: 290000, img: '/images/hero-crystal.png', category: 'Kim' },
      { id: 4, name: 'Đá Mắt Hổ May Mắn', desc: 'Quyết đoán, tự tin và bảo vệ chủ nhân.', price: 280000, img: '/images/product-amethyst.png', category: 'Thổ' }
    ];

    const categoryColors = {
      'Kim': { color: '#f5c542', bg: 'rgba(245,197,66,0.08)' },
      'Mộc': { color: '#4ade80', bg: 'rgba(74,222,128,0.08)' },
      'Thủy': { color: '#60a5fa', bg: 'rgba(96,165,250,0.08)' },
      'Hỏa': { color: '#ef4444', bg: 'rgba(239,68,68,0.1)' },
      'Thổ': { color: '#a0522d', bg: 'rgba(160,82,45,0.12)' },
    };

    const container = document.getElementById('home-products');
    if (container) {
      container.innerHTML = products.map(p => {
        const cc = categoryColors[p.category] || { color: '#a78bfa', bg: 'rgba(168,85,247,0.08)' };
        return `
        <div class="glass-card product-card">
          <div class="product-img-wrap">
            <span class="nfc-badge">NFC ENABLED</span>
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
          </div>
        </div>
      `}).join('');


    }

    // Gallery hover effect
    document.querySelectorAll('.stone-gallery-item img').forEach(img => {
      img.parentElement.addEventListener('mouseenter', () => {
        img.style.transform = 'scale(1.1)';
      });
      img.parentElement.addEventListener('mouseleave', () => {
        img.style.transform = 'scale(1)';
      });
    });
  }
};
