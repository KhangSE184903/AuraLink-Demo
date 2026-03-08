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
             HÀNH TRÌNH TAROT — User Flow
             ============================== -->
        <section style="padding: 60px 0;" class="slide-up">
          <div style="text-align: center; margin-bottom: 40px;">
            <h2 style="margin-bottom: 8px;">Hành Trình Tarot Của Bạn</h2>
            <p style="color: var(--text-secondary); max-width: 520px; margin: 0 auto; font-size: 0.9rem;">
              Từ viên đá phong thủy đến lá bài vận mệnh — chỉ 4 bước đơn giản.
            </p>
          </div>
          <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; max-width: 900px; margin: 0 auto;">
            <div class="glass-card" style="text-align: center; padding: 24px 16px; border-color: rgba(212,175,55,0.15);">
              <div style="width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, var(--purple-primary), var(--gold-primary)); display: flex; align-items: center; justify-content: center; margin: 0 auto 14px; font-size: 0.85rem; color: white; font-weight: 700;">1</div>
              <h4 style="font-size: 0.88rem; margin-bottom: 6px; font-family: var(--font-body);">Mua đá phong thủy</h4>
              <p style="font-size: 0.78rem; color: var(--text-secondary); line-height: 1.5;">Chọn viên đá phù hợp Mệnh Ngũ Hành, mỗi sản phẩm tích hợp chip NFC riêng.</p>
            </div>
            <div class="glass-card" style="text-align: center; padding: 24px 16px; border-color: rgba(212,175,55,0.15);">
              <div style="width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, var(--purple-primary), var(--gold-primary)); display: flex; align-items: center; justify-content: center; margin: 0 auto 14px; font-size: 0.85rem; color: white; font-weight: 700;">2</div>
              <h4 style="font-size: 0.88rem; margin-bottom: 6px; font-family: var(--font-body);">Quét NFC kích hoạt</h4>
              <p style="font-size: 0.78rem; color: var(--text-secondary); line-height: 1.5;">Chạm điện thoại vào viên đá qua Cổng NFC để kích hoạt và mở khóa Tarot Premium.</p>
            </div>
            <div class="glass-card" style="text-align: center; padding: 24px 16px; border-color: rgba(212,175,55,0.15);">
              <div style="width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, var(--purple-primary), var(--gold-primary)); display: flex; align-items: center; justify-content: center; margin: 0 auto 14px; font-size: 0.85rem; color: white; font-weight: 700;">3</div>
              <h4 style="font-size: 0.88rem; margin-bottom: 6px; font-family: var(--font-body);">Chọn chủ đề & câu hỏi</h4>
              <p style="font-size: 0.78rem; color: var(--text-secondary); line-height: 1.5;">Chọn lĩnh vực quan tâm (tình yêu, tài chính, sự nghiệp...) và đặt câu hỏi cho vũ trụ.</p>
            </div>
            <div class="glass-card" style="text-align: center; padding: 24px 16px; border-color: rgba(212,175,55,0.15);">
              <div style="width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, var(--purple-primary), var(--gold-primary)); display: flex; align-items: center; justify-content: center; margin: 0 auto 14px; font-size: 0.85rem; color: white; font-weight: 700;">4</div>
              <h4 style="font-size: 0.88rem; margin-bottom: 6px; font-family: var(--font-body);">Rút bài & nhận luận giải</h4>
              <p style="font-size: 0.78rem; color: var(--text-secondary); line-height: 1.5;">Rút 3 lá từ bộ 78 lá Tarot, AI Gemini phân tích Quá Khứ, Hiện Tại, Tương Lai.</p>
            </div>
          </div>

        </section>

        <!-- ==============================
             TAROT PREMIUM — Features
             ============================== -->
        <section style="padding: 60px 0;" class="slide-up">
          <div style="text-align: center; margin-bottom: 40px;">
            <h2 style="margin-bottom: 8px;">Trải Nghiệm Tarot Premium</h2>
            <p style="color: var(--text-secondary); max-width: 560px; margin: 0 auto; font-size: 0.9rem;">
              Hệ thống Tarot độc quyền kết hợp bộ bài 78 lá truyền thống và trí tuệ nhân tạo AI Gemini — luận giải cá nhân hóa cho riêng bạn.
            </p>
          </div>
          <div class="grid grid-cols-3" style="max-width: 900px; margin: 0 auto; gap: 20px;">
            <div class="glass-card" style="padding: 28px; border-color: rgba(168,85,247,0.15);">
              <div style="width: 48px; height: 48px; border-radius: 12px; background: rgba(168,85,247,0.1); display: flex; align-items: center; justify-content: center; margin-bottom: 16px; font-size: 1.5rem;">🃏</div>
              <h3 style="font-size: 1rem; margin-bottom: 8px; font-family: var(--font-body);">Bộ bài 78 lá</h3>
              <p style="font-size: 0.82rem; color: var(--text-secondary); line-height: 1.6;">22 lá Major Arcana và 56 lá Minor Arcana — hiệu ứng xào bài sống động trước mỗi lần rút.</p>
            </div>
            <div class="glass-card" style="padding: 28px; border-color: rgba(212,175,55,0.15);">
              <div style="width: 48px; height: 48px; border-radius: 12px; background: rgba(212,175,55,0.1); display: flex; align-items: center; justify-content: center; margin-bottom: 16px; font-size: 1.5rem;">🤖</div>
              <h3 style="font-size: 1rem; margin-bottom: 8px; font-family: var(--font-body);">AI Gemini luận giải</h3>
              <p style="font-size: 0.82rem; color: var(--text-secondary); line-height: 1.6;">Trí tuệ nhân tạo phân tích 3 lá bài theo ngữ cảnh câu hỏi — đưa ra lời khuyên chi tiết và sâu sắc.</p>
            </div>
            <div class="glass-card" style="padding: 28px; border-color: rgba(34,197,94,0.15);">
              <div style="width: 48px; height: 48px; border-radius: 12px; background: rgba(34,197,94,0.1); display: flex; align-items: center; justify-content: center; margin-bottom: 16px; font-size: 1.5rem;">📜</div>
              <h3 style="font-size: 1rem; margin-bottom: 8px; font-family: var(--font-body);">Lưu lịch sử trải bài</h3>
              <p style="font-size: 0.82rem; color: var(--text-secondary); line-height: 1.6;">Mọi lần trải bài được lưu lại để xem lại bất cứ lúc nào — theo dõi hành trình vận mệnh theo thời gian.</p>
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
