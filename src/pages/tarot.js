import { tarotDeck } from '../utils/tarotDeck.js';
import { validateQuestion, generateTarotReading } from '../utils/geminiService.js';

const TOPICS = [
  { id: 'love', icon: '💕', name: 'Tình yêu', desc: 'Mối quan hệ, tình cảm, hôn nhân', color: '#E91E63' },
  { id: 'career', icon: '💼', name: 'Công việc', desc: 'Sự nghiệp, cơ hội, phát triển', color: '#2196F3' },
  { id: 'money', icon: '💰', name: 'Tiền bạc', desc: 'Tài chính, đầu tư, thu nhập', color: '#4CAF50' },
  { id: 'self', icon: '🧠', name: 'Tâm lý & PTBT', desc: 'Nội tâm, phát triển bản thân', color: '#9C27B0' },
];

export const Tarot = {
  render: () => {
    const hash = window.location.hash;
    const nfcMatch = hash.match(/nfc=([^&]+)/);
    const nfcId = nfcMatch ? decodeURIComponent(nfcMatch[1]) : null;
    const user = window.App ? window.App.user : null;
    const scannedNfcs = JSON.parse(localStorage.getItem('auralink_scanned_nfc') || '[]');

    let productName = '';
    if (nfcId) {
      const orders = JSON.parse(localStorage.getItem('auralink_orders') || '[]');
      orders.forEach(order => {
        (order.items || []).forEach(item => {
          if (item.nfcId === nfcId) productName = item.name;
        });
      });
    }

    if (!nfcId || !scannedNfcs.includes(nfcId)) {
      return `
        <div class="container fade-in" style="padding-top: 60px; text-align: center; min-height: 60vh;">
          <div style="max-width: 480px; margin: 0 auto;">
            <div style="width: 100px; height: 100px; border-radius: 50%; background: linear-gradient(135deg, rgba(168,85,247,0.1), rgba(212,175,55,0.1)); border: 2px solid rgba(168,85,247,0.2); display: flex; align-items: center; justify-content: center; margin: 0 auto 24px; font-size: 2.5rem;">🔒</div>
            <h1 style="font-size: 1.8rem; margin-bottom: 12px;">Thánh Đường Tarot</h1>
            <p style="color: var(--text-secondary); font-size: 0.95rem; margin-bottom: 24px;">Quét NFC từ sản phẩm để mở khóa Tarot.</p>
            <div style="display: flex; gap: 10px; justify-content: center;">
              ${!user ? '<a href="#/login" class="btn btn-primary">Đăng nhập →</a>' : ''}
              <a href="#/nfc" class="btn ${user ? 'btn-primary' : 'btn-outline'}">📡 Quét NFC →</a>
            </div>
          </div>
        </div>`;
    }

    const allHistory = JSON.parse(localStorage.getItem('auralink_tarot_history') || '[]');
    const nfcHistory = allHistory.filter(h => h.nfcId === nfcId);

    return `
      <div class="container fade-in" style="padding-top: 24px;">
        <div style="text-align: center; margin-bottom: 16px;">
          <h1 style="margin-bottom: 4px; font-size: 1.5rem;">Thánh Đường Tarot</h1>
          <p style="color: var(--text-secondary); font-size: 0.8rem;">
            ${productName ? `${productName} · ` : ''}<span style="color: var(--green-badge);">NFC ${nfcId}</span>
          </p>
        </div>

        <!-- Progress bar -->
        <div style="display: flex; gap: 4px; max-width: 400px; margin: 0 auto 24px; padding: 0 16px;">
          <div class="step-bar active" id="step-bar-1"></div>
          <div class="step-bar" id="step-bar-2"></div>
          <div class="step-bar" id="step-bar-3"></div>
          <div class="step-bar" id="step-bar-4"></div>
        </div>

        <!-- Step 1: Topic -->
        <div id="step-topic" style="max-width: 600px; margin: 0 auto;">
          <p style="text-align: center; color: var(--gold-light); font-size: 0.9rem; margin-bottom: 20px;">Bước 1 · Chọn chủ đề bạn muốn khám phá</p>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
            ${TOPICS.map(t => `
              <div class="glass-card topic-card" data-topic="${t.id}" data-topic-name="${t.name}" style="padding: 20px; cursor: pointer; text-align: center; transition: all 0.3s; border-color: transparent;">
                <div style="font-size: 2rem; margin-bottom: 8px;">${t.icon}</div>
                <p style="font-weight: 700; font-size: 0.9rem; margin-bottom: 4px;">${t.name}</p>
                <p style="font-size: 0.72rem; color: var(--text-muted);">${t.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Step 2: Question -->
        <div id="step-question" style="display: none; max-width: 550px; margin: 0 auto;">
          <button class="back-link" id="back-to-topic">← Đổi chủ đề</button>
          <p style="text-align: center; color: var(--gold-light); font-size: 0.9rem; margin-bottom: 6px;">Bước 2 · Đặt câu hỏi của bạn</p>
          <p id="topic-label" style="text-align: center; font-size: 0.78rem; color: var(--text-muted); margin-bottom: 16px;"></p>
          
          <div class="glass-card" style="padding: 20px;">
            <textarea id="question-input" placeholder="Nhập câu hỏi của bạn..." style="width: 100%; min-height: 80px; background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; color: var(--text-primary); font-family: var(--font-body); font-size: 0.88rem; padding: 12px; resize: vertical; outline: none;"></textarea>
            
            <div id="question-feedback" style="display: none; margin-top: 10px; padding: 10px 14px; border-radius: 8px; font-size: 0.78rem; line-height: 1.5;"></div>
            
            <div style="margin-top: 12px; padding: 10px 14px; background: rgba(212,175,55,0.04); border-radius: 8px; border: 1px solid rgba(212,175,55,0.1);">
              <p style="font-size: 0.7rem; color: var(--gold-light); margin-bottom: 6px;">💡 Mẹo đặt câu hỏi tốt:</p>
              <p style="font-size: 0.68rem; color: var(--text-muted); line-height: 1.5;">
                ✅ "Tôi nên làm gì để cải thiện công việc?"<br>
                ✅ "Điều gì đang cản trở mối quan hệ của tôi?"<br>
                ❌ "Tôi có giàu không?" (quá mơ hồ, dạng có/không)
              </p>
            </div>
            
            <button class="btn btn-primary" id="validate-btn" style="width: 100%; margin-top: 14px; padding: 12px;">Tiếp tục →</button>
          </div>
        </div>

        <!-- Step 3: Card Spread -->
        <div id="step-cards" style="display: none;">
          <div style="max-width: 550px; margin: 0 auto;">
            <button class="back-link" id="back-to-question">← Đổi câu hỏi</button>
          </div>
          <p style="text-align: center; color: var(--gold-light); font-size: 0.9rem; margin-bottom: 4px;">Bước 3 · Chọn 3 lá bài</p>
          <p style="text-align: center; font-size: 0.75rem; color: var(--text-muted); margin-bottom: 10px;">Tập trung năng lượng và chọn 3 lá bạn cảm thấy kết nối nhất</p>
          
          <div style="text-align: center; margin-bottom: 12px; display: flex; align-items: center; justify-content: center; gap: 14px;">
            <button class="btn-shuffle" id="shuffle-btn">Xào bài</button>
            <div id="pick-counter" style="display: inline-flex; gap: 5px;">
              <div class="pick-dot"></div>
              <div class="pick-dot"></div>
              <div class="pick-dot"></div>
            </div>
          </div>
          
          <div id="card-spread-78" class="tarot-grid-78"></div>
        </div>

        <!-- Step 4: Spread Type -->
        <div id="step-spread" style="display: none; max-width: 550px; margin: 0 auto;">
          <p style="text-align: center; color: var(--gold-light); font-size: 0.9rem; margin-bottom: 16px;">Bước 4 · Chọn kiểu trải bài</p>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <div class="glass-card spread-option" data-spread="timeline" style="padding: 18px 20px; cursor: pointer; transition: all 0.3s; border-color: transparent;">
              <div style="display: flex; align-items: center; gap: 14px;">
                <div style="font-size: 1.5rem;">⏳</div>
                <div style="flex: 1;">
                  <p style="font-weight: 700; font-size: 0.88rem; margin-bottom: 4px;">Quá Khứ → Hiện Tại → Tương Lai</p>
                  <p style="font-size: 0.72rem; color: var(--text-muted);">Xem diễn biến vấn đề theo dòng thời gian</p>
                </div>
              </div>
            </div>
            <div class="glass-card spread-option" data-spread="solution" style="padding: 18px 20px; cursor: pointer; transition: all 0.3s; border-color: transparent;">
              <div style="display: flex; align-items: center; gap: 14px;">
                <div style="font-size: 1.5rem;">💡</div>
                <div style="flex: 1;">
                  <p style="font-weight: 700; font-size: 0.88rem; margin-bottom: 4px;">Vấn Đề → Nguyên Nhân → Lời Khuyên</p>
                  <p style="font-size: 0.72rem; color: var(--text-muted);">Tìm giải pháp cụ thể cho vấn đề của bạn</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Step 5: Reveal & Reading -->
        <div id="step-reveal" style="display: none;">
          <div style="display: flex; gap: 20px; justify-content: center; margin-bottom: 24px;" id="revealed-cards-row"></div>
          
          <div id="tarot-result" style="display: none; max-width: 700px; margin: 0 auto;">
            <div class="glass-card" style="border-color: rgba(168,85,247,0.2);">
              <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 16px;">
                <div style="width: 36px; height: 36px; border-radius: 10px; background: linear-gradient(135deg, rgba(168,85,247,0.2), rgba(212,175,55,0.2)); display: flex; align-items: center; justify-content: center; font-size: 1.1rem;">🤖</div>
                <div>
                  <h3 style="font-size: 0.9rem; margin: 0;">Thông Điệp Từ Vũ Trụ</h3>
                  <p style="font-size: 0.68rem; color: var(--text-muted);">Powered by Gemini AI</p>
                </div>
              </div>
              <div id="ai-reading" style="font-size: 0.88rem; line-height: 1.8; color: var(--text-secondary); white-space: pre-line;"></div>
            </div>
            <div style="display: flex; gap: 12px; justify-content: center; margin-top: 24px;">
              <button class="btn btn-primary" id="redraw-btn" style="padding: 12px 28px;">Trải bài lại</button>
              <button class="btn-secondary" id="open-history-btn">Lịch sử trải bài</button>
            </div>
          </div>
        </div>

        <!-- History Overlay -->
        <div class="history-overlay" id="history-overlay">
          <div class="history-panel">
            <div class="history-panel-header">
              <h3>Lịch sử trải bài <span style="font-size: 0.72rem; color: var(--text-muted); font-weight: 400;" id="history-count"></span></h3>
              <button class="history-close-btn" id="close-history">&times;</button>
            </div>
            <div class="history-panel-body" id="history-panel-body"></div>
          </div>
        </div>

      </div>
    `;
  },

  afterRender: () => {
    if (!document.getElementById('step-topic')) return;

    const hash = window.location.hash;
    const nfcMatch = hash.match(/nfc=([^&]+)/);
    const nfcId = nfcMatch ? decodeURIComponent(nfcMatch[1]) : null;
    let productName = '';
    if (nfcId) {
      const orders = JSON.parse(localStorage.getItem('auralink_orders') || '[]');
      orders.forEach(order => {
        (order.items || []).forEach(item => {
          if (item.nfcId === nfcId) productName = item.name;
        });
      });
    }

    // State
    let selectedTopic = null;
    let selectedTopicName = '';
    let userQuestion = '';
    let selectedCards = [];
    let spreadType = '';

    // === Step 1: Topic Selection ===
    document.querySelectorAll('.topic-card').forEach(card => {
      card.addEventListener('click', () => {
        selectedTopic = card.dataset.topic;
        selectedTopicName = card.dataset.topicName;

        document.querySelectorAll('.topic-card').forEach(c => {
          c.style.borderColor = 'transparent';
          c.style.transform = '';
        });
        card.style.borderColor = 'var(--gold-primary)';
        card.style.transform = 'scale(1.02)';

        setTimeout(() => goToStep(2), 300);
      });
    });

    // === Step 2: Question ===
    let step2Bound = false;
    function setupStep2() {
      document.getElementById('topic-label').textContent = `Chủ đề: ${selectedTopicName}`;

      const validateBtn = document.getElementById('validate-btn');
      const input = document.getElementById('question-input');
      const feedback = document.getElementById('question-feedback');

      // Always re-enable button when entering step 2
      validateBtn.disabled = false;
      validateBtn.textContent = 'Tiếp tục →';

      if (step2Bound) return; // Only bind listener once
      step2Bound = true;

      validateBtn.addEventListener('click', async () => {
        userQuestion = input.value.trim();
        if (!userQuestion || userQuestion.length < 5) {
          feedback.style.display = 'block';
          feedback.style.background = 'rgba(239,68,68,0.08)';
          feedback.style.border = '1px solid rgba(239,68,68,0.2)';
          feedback.innerHTML = '❌ Vui lòng nhập câu hỏi (ít nhất 5 ký tự)';
          return;
        }

        validateBtn.disabled = true;
        validateBtn.textContent = '🔍 Đang kiểm tra câu hỏi...';

        const result = await validateQuestion(userQuestion, selectedTopicName);

        if (result.valid) {
          feedback.style.display = 'block';
          feedback.style.background = 'rgba(34,197,94,0.08)';
          feedback.style.border = '1px solid rgba(34,197,94,0.2)';
          feedback.innerHTML = '✅ Câu hỏi hợp lệ! Đang chuyển sang bước tiếp theo...';
          setTimeout(() => goToStep(3), 800);
        } else {
          feedback.style.display = 'block';
          feedback.style.background = 'rgba(239,68,68,0.08)';
          feedback.style.border = '1px solid rgba(239,68,68,0.2)';
          feedback.innerHTML = `⚠️ ${result.message}${result.suggestion ? `<br><br>💡 Gợi ý: <em>"${result.suggestion}"</em>` : ''}`;
          validateBtn.disabled = false;
          validateBtn.textContent = 'Tiếp tục →';
        }
      });
    }

    // === Step 3: Card Spread ===
    function setupStep3() {
      const grid = document.getElementById('card-spread-78');
      grid.innerHTML = '';
      selectedCards = [];

      const shuffled = [...tarotDeck].sort(() => Math.random() - 0.5);

      shuffled.forEach((card, idx) => {
        const el = document.createElement('div');
        el.className = 'tarot-card-78';
        el.dataset.idx = idx;
        el.innerHTML = `<img src="/images/tarot-back.png" alt="Tarot" draggable="false" />`;

        el.style.opacity = '0';
        el.style.transform = 'scale(0.8)';
        setTimeout(() => {
          el.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
          el.style.opacity = '1';
          el.style.transform = 'scale(1)';
        }, idx * 10);

        el.addEventListener('click', () => {
          // Deselect if already selected
          if (el.classList.contains('selected')) {
            el.classList.remove('selected');
            const idx = selectedCards.indexOf(card);
            if (idx > -1) selectedCards.splice(idx, 1);

            // Reset dots
            const dots = document.querySelectorAll('.pick-dot');
            dots.forEach((d, i) => {
              if (i < selectedCards.length) {
                d.style.background = 'var(--gold-primary)';
                d.style.borderColor = 'var(--gold-primary)';
              } else {
                d.style.background = 'transparent';
                d.style.borderColor = 'rgba(212,175,55,0.3)';
              }
            });
            window.showToast(`Đã bỏ chọn (${selectedCards.length}/3)`, 'tarot');
            return;
          }

          if (selectedCards.length >= 3) return;

          el.classList.add('selected');
          selectedCards.push(card);

          const dots = document.querySelectorAll('.pick-dot');
          dots[selectedCards.length - 1].style.background = 'var(--gold-primary)';
          dots[selectedCards.length - 1].style.borderColor = 'var(--gold-primary)';

          window.showToast(`Đã chọn lá ${selectedCards.length}/3`, 'tarot');

          if (selectedCards.length === 3) {
            setTimeout(() => goToStep(4), 500);
          }
        });

        grid.appendChild(el);
      });

      // Shuffle button — wave animation
      document.getElementById('shuffle-btn').addEventListener('click', () => {
        if (selectedCards.length > 0) return;

        const allCards = grid.querySelectorAll('.tarot-card-78');
        const btn = document.getElementById('shuffle-btn');
        btn.disabled = true;

        // Phase 1: Wave animation (staggered)
        allCards.forEach((c, i) => {
          const delay = (i % 26) * 20 + Math.floor(i / 26) * 80;
          setTimeout(() => {
            c.classList.add('shuffling');
          }, delay);
        });

        // Phase 2: Collapse to center
        setTimeout(() => {
          allCards.forEach(c => {
            c.style.transition = 'transform 0.3s ease, opacity 0.3s ease';
            c.style.transform = 'scale(0.3) rotate(' + (Math.random() * 30 - 15) + 'deg)';
            c.style.opacity = '0.3';
          });
        }, 700);

        // Phase 3: Reorder and fan out
        setTimeout(() => {
          const items = Array.from(allCards);
          items.sort(() => Math.random() - 0.5);
          items.forEach((item, i) => {
            item.classList.remove('shuffling');
            grid.appendChild(item);
            const delay = (i % 26) * 15;
            setTimeout(() => {
              item.style.transform = 'scale(1) rotate(0deg)';
              item.style.opacity = '1';
            }, delay);
          });
          btn.disabled = false;
          window.showToast('Đã xào bài xong!', 'tarot');
        }, 1100);
      });

      // Back buttons
      const backToTopic = document.getElementById('back-to-topic');
      if (backToTopic) backToTopic.addEventListener('click', () => goToStep(1));

      const backToQ = document.getElementById('back-to-question');
      if (backToQ) backToQ.addEventListener('click', () => goToStep(2));
    }

    // === Step 4: Spread Type ===
    function setupStep4() {
      document.querySelectorAll('.spread-option').forEach(opt => {
        opt.addEventListener('click', () => {
          spreadType = opt.dataset.spread;
          opt.style.borderColor = 'var(--gold-primary)';

          setTimeout(() => {
            goToStep(5);
            startReveal();
          }, 400);
        });
      });
    }

    // === Step 5: Reveal ===
    async function startReveal() {
      const revealedRow = document.getElementById('revealed-cards-row');
      const positions = spreadType === 'timeline'
        ? ['Quá Khứ', 'Hiện Tại', 'Tương Lai']
        : ['Vấn Đề', 'Nguyên Nhân', 'Lời Khuyên'];

      revealedRow.innerHTML = '';

      selectedCards.forEach((card, i) => {
        const el = document.createElement('div');
        el.className = 'tarot-reveal-card';
        el.innerHTML = `
          <div class="tarot-reveal-inner">
            <div class="tarot-reveal-back">
              <img src="/images/tarot-back.png" alt="Tarot" draggable="false" />
            </div>
            <div class="tarot-reveal-front">
              <img src="${card.img}" alt="${card.nameVi}" onerror="this.src='/images/tarot-back.png'" />
              <div class="tarot-reveal-info">
                <span class="tarot-reveal-pos">${positions[i]}</span>
                <span class="tarot-reveal-name">${card.nameVi}</span>
                <span class="tarot-reveal-eng">${card.name}</span>
              </div>
            </div>
          </div>
        `;
        revealedRow.appendChild(el);

        setTimeout(() => {
          el.classList.add('flipped');
          window.showToast(`${positions[i]}: ${card.nameVi}`, 'tarot');
        }, 600 + i * 800);
      });

      await sleep(600 + 3 * 800 + 500);

      // AI Reading
      const resultDiv = document.getElementById('tarot-result');
      const aiDiv = document.getElementById('ai-reading');
      resultDiv.style.display = 'block';
      aiDiv.innerHTML = '<span style="color: var(--text-muted);">🤖 AI đang phân tích...</span>';

      const reading = await generateTarotReading(selectedCards, spreadType, userQuestion, selectedTopicName, productName);

      aiDiv.innerHTML = '';
      const words = reading.split(' ');
      for (let i = 0; i < words.length; i++) {
        await sleep(20);
        aiDiv.innerHTML += (i > 0 ? ' ' : '') + words[i];
      }

      // Save history
      const history = JSON.parse(localStorage.getItem('auralink_tarot_history') || '[]');
      history.push({
        nfcId, productName,
        date: new Date().toISOString(),
        topic: selectedTopicName,
        question: userQuestion,
        spreadType,
        cards: selectedCards.map(c => ({ id: c.id, name: c.name, nameVi: c.nameVi, img: c.img, meaning: c.meaning })),
        message: reading,
      });
      localStorage.setItem('auralink_tarot_history', JSON.stringify(history));

      resultDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // === Navigation ===
    function goToStep(step) {
      ['step-topic', 'step-question', 'step-cards', 'step-spread', 'step-reveal'].forEach((id, i) => {
        const el = document.getElementById(id);
        if (el) el.style.display = (i === step - 1) ? '' : 'none';
      });

      // Update progress bar
      for (let i = 1; i <= 4; i++) {
        const bar = document.getElementById(`step-bar-${i}`);
        if (bar) {
          bar.classList.toggle('active', i <= Math.min(step, 4));
        }
      }

      if (step === 2) setupStep2();
      if (step === 3) setupStep3();
      if (step === 4) setupStep4();

      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // History overlay
    function openHistory() {
      const overlay = document.getElementById('history-overlay');
      const body = document.getElementById('history-panel-body');
      const countEl = document.getElementById('history-count');

      const allHistory = JSON.parse(localStorage.getItem('auralink_tarot_history') || '[]');
      const nfcHist = allHistory.filter(h => h.nfcId === nfcId);

      countEl.textContent = `(${nfcHist.length})`;

      if (nfcHist.length === 0) {
        body.innerHTML = '<p style="text-align: center; color: var(--text-muted); padding: 40px 20px; font-size: 0.82rem;">Chưa có lịch sử trải bài nào.</p>';
      } else {
        body.innerHTML = `<div class="history-grid">${nfcHist.slice().reverse().map(entry => `
          <div class="history-item" data-history>
            <div class="history-meta">
              <div style="display: flex; align-items: center; gap: 8px;">
                <span class="history-date">${new Date(entry.date).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                ${entry.topic ? `<span class="history-topic">${entry.topic}</span>` : ''}
                ${entry.spreadType ? `<span class="history-topic" style="color: var(--text-muted); background: rgba(255,255,255,0.03); border-color: rgba(255,255,255,0.06);">${entry.spreadType === 'timeline' ? 'Thời gian' : 'Giải pháp'}</span>` : ''}
              </div>
              <div class="history-cards-row">
                ${entry.cards.map(c => `<div class="history-card-thumb"><img src="${c.img}" alt="${c.nameVi}" onerror="this.src='/images/tarot-back.png'" /></div>`).join('')}
              </div>
            </div>
            ${entry.question ? `<p class="history-question">"${entry.question}"</p>` : ''}
            <div class="history-reading">${entry.message}</div>
          </div>
        `).join('')}</div>`;

        // Toggle reading
        body.querySelectorAll('[data-history]').forEach(item => {
          item.addEventListener('click', () => {
            const r = item.querySelector('.history-reading');
            r.style.display = r.style.display === 'none' ? 'block' : 'none';
          });
        });
      }

      overlay.classList.add('open');
      document.body.classList.add('history-open');
      window.scrollTo(0, 0);
    }

    function closeHistory() {
      document.getElementById('history-overlay').classList.remove('open');
      document.body.classList.remove('history-open');
    }

    const openHistBtn = document.getElementById('open-history-btn');
    if (openHistBtn) openHistBtn.addEventListener('click', openHistory);

    const closeHistBtn = document.getElementById('close-history');
    if (closeHistBtn) closeHistBtn.addEventListener('click', closeHistory);

    const histOverlay = document.getElementById('history-overlay');
    if (histOverlay) histOverlay.addEventListener('click', (e) => {
      if (e.target === histOverlay) closeHistory();
    });

    // Redraw
    const rb = document.getElementById('redraw-btn');
    if (rb) rb.addEventListener('click', () => {
      const app = document.getElementById('app');
      app.innerHTML = Tarot.render();
      if (Tarot.afterRender) Tarot.afterRender();
    });
  }
};

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
