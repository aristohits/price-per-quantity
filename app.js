// Register Service Worker for PWA
if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then(reg => console.log('SW Registered!', reg))
      .catch(err => console.log('SW Failed!', err));
  });
}

let activeTargetInput = null;
let calcExpression = '';
let productCount = 2; // Default A and B

function vibrate(ms = 20) {
  if (typeof navigator !== 'undefined' && navigator.vibrate) {
    navigator.vibrate(ms);
  }
}

function updateThemeUI(theme) {
  if (typeof document === 'undefined') return;
  document.documentElement.setAttribute('data-theme', theme);
  const meta = document.getElementById('metaThemeColor');
  if (meta) {
    meta.setAttribute('content', theme === 'dark' ? '#0F0F0E' : '#F3F1EC');
  }
  const iconSun = document.getElementById('iconSun');
  const iconMoon = document.getElementById('iconMoon');
  if (iconSun && iconMoon) {
    if (theme === 'dark') {
      iconSun.classList.remove('hidden');
      iconMoon.classList.add('hidden');
    } else {
      iconSun.classList.add('hidden');
      iconMoon.classList.remove('hidden');
    }
  }
}

function initTheme() {
  if (typeof document === 'undefined') return;
  let theme = document.documentElement.getAttribute('data-theme') || 'dark';
  try {
    const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('theme') : null;
    if (saved === 'light' || saved === 'dark') {
      theme = saved;
    }
  } catch (e) {}
  updateThemeUI(theme);
}

function toggleTheme() {
  vibrate(10);
  const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  const next = current === 'dark' ? 'light' : 'dark';
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('theme', next);
    }
  } catch (e) {}
  updateThemeUI(next);
  return next;
}

function initApp() {
  initTheme();
  renderAffiliateSlot();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
}

function addProduct() {
  vibrate(15);
  if (productCount >= 26) return; // Limit to Z

  const char = String.fromCharCode(65 + productCount);
  const card = document.createElement('div');
  card.id = `card${char}`;
  card.className = 'paper-card p-5 relative animate-card-enter';

  card.innerHTML = `
    <button type="button" onclick="removeProduct('${char}')" aria-label="ลบสินค้า ${char}" title="ลบสินค้า"
      class="btn-glass-icon absolute top-2 right-2 w-11 h-11 flex items-center justify-center rounded-[var(--radius-pill)] text-ink-muted hover:text-[var(--danger-text)] transition-colors">
      <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
        <path stroke-linecap="round" stroke-linejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
      </svg>
    </button>
    <h2 class="text-[18px] font-medium mb-4 pr-10 text-ink-primary flex items-center gap-2.5">
      <span class="label-mono px-2 py-0.5 rounded-[var(--radius-sm)] bg-sunken text-ink-primary border border-[var(--line-hairline)] shrink-0">${char}</span>
      <div class="relative flex-1 min-w-0 flex items-center">
        <input id="name${char}" type="text" placeholder="สินค้า ${char}" maxlength="40" aria-label="ชื่อสินค้า ${char}"
          class="w-full min-w-0 bg-transparent border-b border-transparent hover:border-[var(--line-hairline-strong)] focus:border-[var(--accent)] focus:outline-none py-0.5 pr-6 text-[18px] font-medium text-ink-primary placeholder:text-ink-primary transition-colors" />
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-ink-muted pointer-events-none absolute right-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" />
        </svg>
      </div>
    </h2>
    <div class="space-y-4">
      <div>
        <label for="price${char}" class="block text-[14px] font-medium text-ink-secondary mb-1.5">ราคา</label>
        <div class="relative">
          <input id="price${char}" type="number" placeholder="ราคา (บาท)" step="0.01" min="0" inputmode="decimal" required
            class="paper-input w-full px-3.5 pr-12 text-[16px]" />
          <button type="button" onclick="openCalculator('price${char}')" aria-label="เปิดเครื่องคิดเลขสำหรับราคา สินค้า ${char}" title="เปิดเครื่องคิดเลข"
            class="btn-glass-icon absolute right-1 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-[var(--radius-sm)] text-ink-secondary hover:text-ink-primary hover:bg-surface transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </button>
        </div>
      </div>
      <div>
        <label for="qty${char}" class="block text-[14px] font-medium text-ink-secondary mb-1.5">ปริมาณ</label>
        <div class="relative">
          <input id="qty${char}" type="number" placeholder="ปริมาณ" step="any" min="0.0001" inputmode="decimal" required
            class="paper-input w-full px-3.5 pr-12 text-[16px]" />
          <button type="button" onclick="openCalculator('qty${char}')" aria-label="เปิดเครื่องคิดเลขสำหรับปริมาณ สินค้า ${char}" title="เปิดเครื่องคิดเลข"
            class="btn-glass-icon absolute right-1 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-[var(--radius-sm)] text-ink-secondary hover:text-ink-primary hover:bg-surface transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('productContainer').appendChild(card);
  productCount++;
  if (card.scrollIntoView) card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function removeProduct(char) {
  vibrate(10);
  const card = document.getElementById(`card${char}`);
  if (card) {
    card.classList.add('opacity-0', 'scale-95');
    setTimeout(() => {
      card.remove();
    }, 180);
  }
}

function openCalculator(id) {
  vibrate(10);
  activeTargetInput = id;
  calcExpression = '';
  updateCalcDisplay('0');
  const modal = document.getElementById('calculatorModal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  window.addEventListener('keydown', handleCalcKeyboard);
}

function closeCalculator() {
  vibrate(5);
  const modal = document.getElementById('calculatorModal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  activeTargetInput = null;
  window.removeEventListener('keydown', handleCalcKeyboard);
}

function handleCalcKeyboard(e) {
  const key = e.key;
  if (/[0-9\+\-\*\/\.]/.test(key)) {
    calcClick(key);
  } else if (key === 'Enter' || key === '=') {
    e.preventDefault();
    calcEqual();
  } else if (key === 'Escape') {
    closeCalculator();
  } else if (key === 'Backspace') {
    vibrate(5);
    calcExpression = calcExpression.slice(0, -1);
    updateCalcDisplay(calcExpression);
  } else if (key === 'c' || key === 'C') {
    calcClear();
  }
}

function calcClick(val) {
  vibrate(10);
  if (calcExpression === 'Error' || calcExpression === 'Infinity') calcExpression = '';

  // Prevent multiple decimals in a single number
  if (val === '.') {
    const parts = calcExpression.split(/[\+\-\*\/]/);
    const lastPart = parts[parts.length - 1];
    if (lastPart.includes('.')) return;
  }

  calcExpression += val;
  updateCalcDisplay(calcExpression);
}

function calcClear() {
  vibrate(15);
  calcExpression = '';
  updateCalcDisplay('0');
}

function calcEqual() {
  vibrate(20);
  if (!calcExpression) return;
  try {
    const result = Function('"use strict";return (' + calcExpression + ')')();
    if (!isFinite(result)) {
      calcExpression = 'Infinity';
    } else {
      calcExpression = result.toString();
    }
    updateCalcDisplay(calcExpression);
  } catch (e) {
    calcExpression = 'Error';
    updateCalcDisplay('Error');
  }
}

function applyCalc() {
  vibrate(25);
  calcEqual();
  const resultValue = parseFloat(calcExpression);
  if (!isNaN(resultValue) && isFinite(resultValue)) {
    const input = document.getElementById(activeTargetInput);
    input.value = resultValue;
    closeCalculator();
  }
}

function updateCalcDisplay(str) {
  document.getElementById('calcDisplay').innerText = str || '0';
}

function handleResetKeyboard(e) {
  if (e.key === 'Escape') {
    closeResetModal();
  }
}

function showResetModal() {
  vibrate(10);
  const modal = document.getElementById('resetModal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  window.addEventListener('keydown', handleResetKeyboard);
}

function closeResetModal() {
  vibrate(5);
  const modal = document.getElementById('resetModal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  window.removeEventListener('keydown', handleResetKeyboard);
}

function resetForm() {
  vibrate(30);
  closeResetModal();
  document.getElementById('compareForm').reset();
  document.getElementById('errorMessage').classList.add('hidden');
  document.getElementById('result').classList.add('hidden');

  const container = document.getElementById('productContainer');
  const cards = container.querySelectorAll('[id^="card"]');
  cards.forEach(card => {
    const id = card.id.replace('card', '');
    if (id !== 'A' && id !== 'B') {
      card.remove();
    }
  });
  productCount = 2;

  if (window.scrollTo) window.scrollTo({ top: 0, behavior: 'smooth' });
}

function getProductName(id) {
  if (typeof document === 'undefined') return `สินค้า ${id}`;
  const input = document.getElementById(`name${id}`);
  const customName = input ? input.value.trim() : '';
  return customName || `สินค้า ${id}`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function comparePrice() {
  vibrate(40);
  const container = document.getElementById('productContainer');
  const cards = container.querySelectorAll('[id^="card"]');
  const products = [];
  const errorEl = document.getElementById('errorMessage');
  const resultEl = document.getElementById('result');
  const resultListEl = document.getElementById('resultList');
  const winnerEl = document.getElementById('winner');

  errorEl.classList.add('hidden');
  resultEl.classList.add('hidden');
  resultListEl.innerHTML = '';

  for (let card of cards) {
    const id = card.id.replace('card', '');
    const name = getProductName(id);
    const price = parseFloat(document.getElementById(`price${id}`).value);
    const qty = parseFloat(document.getElementById(`qty${id}`).value);

    if (isNaN(price) || isNaN(qty)) {
      showError('กรุณากรอกข้อมูลให้ครบถ้วน');
      return;
    }

    if (qty <= 0) {
      showError(`ปริมาณของ${name} ต้องมากกว่า 0`);
      return;
    }

    if (price < 0) {
      showError(`ราคาของ${name} ไม่สามารถติดลบได้`);
      return;
    }

    products.push({
      id: id,
      name: name,
      unitPrice: price / qty
    });
  }

  if (products.length < 2) {
    showError('กรุณาเพิ่มสินค้าอย่างน้อย 2 รายการเพื่อเปรียบเทียบ');
    return;
  }

  const minUnitPrice = Math.min(...products.map(p => p.unitPrice));
  const winners = products.filter(p => Math.abs(p.unitPrice - minUnitPrice) < 0.000001);

  resultEl.classList.remove('hidden');

  const formatOptions = { minimumFractionDigits: 2, maximumFractionDigits: 4 };

  products.forEach(p => {
    const isWinner = winners.some(w => w.id === p.id);
    const pEl = document.createElement('div');
    pEl.className = `paper-card flex flex-col p-4 ${isWinner ? 'border-[var(--accent)] bg-[var(--accent-soft)]' : ''}`;

    let diffInfo = '';
    if (!isWinner && winners.length > 0) {
      const diff = p.unitPrice - minUnitPrice;
      const diffText = `+${diff.toLocaleString('th-TH', formatOptions)} บาท`;
      const percentText = minUnitPrice > 0
        ? `${((diff / minUnitPrice) * 100).toFixed(2)}% (${diffText})`
        : diffText;
      diffInfo = `
        <div class="flex justify-between items-center mt-3 pt-2.5 border-t border-[var(--line-hairline)]">
          <span class="text-[13px] font-medium text-ink-secondary">ส่วนต่าง</span>
          <span class="text-[13px] font-medium text-accent-text tabular-nums">แพงกว่า ${percentText}</span>
        </div>`;
    }

    pEl.innerHTML = `
      <div class="flex justify-between items-center gap-3">
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="label-mono px-2 py-0.5 rounded-[var(--radius-sm)] shrink-0 ${isWinner ? 'bg-[var(--accent)] text-[var(--bg-canvas)]' : 'bg-sunken text-ink-primary border border-[var(--line-hairline)]'}">${p.id}</span>
          <span class="font-medium text-ink-primary truncate">${escapeHtml(p.name)}</span>
          ${isWinner ? '<span class="label-mono px-2 py-0.5 rounded-[var(--radius-pill)] border border-[var(--accent)] text-accent-text shrink-0">Winner</span>' : ''}
        </div>
        <div class="text-right shrink-0">
          <span class="font-medium text-[20px] tabular-nums ${isWinner ? 'text-accent-text' : 'text-ink-primary'}">${p.unitPrice.toLocaleString('th-TH', formatOptions)}</span>
          <span class="text-[12px] text-ink-secondary font-medium ml-1">บาท/หน่วย</span>
        </div>
      </div>
      ${diffInfo}
    `;
    resultListEl.appendChild(pEl);
  });

  if (winners.length === 1) {
    winnerEl.innerText = `${winners[0].name} คุ้มค่าที่สุด!`;
    winnerEl.className = 'paper-card p-4 text-[18px] font-medium text-center border-[var(--accent)] text-ink-primary';
  } else if (winners.length === products.length) {
    winnerEl.innerText = 'ราคาเท่ากันทุกสินค้า';
    winnerEl.className = 'paper-card p-4 text-[18px] font-medium text-center text-ink-secondary';
  } else {
    const winnerNames = winners.map(w => w.name).join(', ');
    winnerEl.innerText = `${winnerNames} คุ้มค่าเท่ากัน!`;
    winnerEl.className = 'paper-card p-4 text-[18px] font-medium text-center border-[var(--accent)] text-ink-primary';
  }

  if (resultEl.scrollIntoView) resultEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function showError(msg) {
  vibrate([50, 30, 50]);
  const errorEl = document.getElementById('errorMessage');
  errorEl.innerText = msg;
  errorEl.classList.remove('hidden');
}

function isSafeHttpUrl(url) {
  return typeof url === 'string' && /^https?:\/\//i.test(url.trim());
}

function trackAffiliateClick(item) {
  vibrate(10);
  if (!item || typeof window === 'undefined') return false;

  const payload = {
    item_id: item.id,
    item_name: item.title,
    platform: item.platform || 'other',
    destination_url: item.affiliateUrl
  };

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'affiliate_click', payload);
  }

  if (window.mixpanel && typeof window.mixpanel.track === 'function') {
    window.mixpanel.track('Affiliate Click', {
      id: item.id,
      title: item.title,
      platform: item.platform || 'other',
      url: item.affiliateUrl
    });
  }

  return true;
}

function formatAffiliatePrice(price) {
  if (price === undefined || price === null || price === '') return '';
  if (typeof price === 'number' && !isNaN(price)) {
    return `฿${price.toLocaleString('th-TH')}`;
  }
  return String(price);
}

const AFFILIATE_IMAGE_FALLBACK = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120' fill='none'%3E%3Crect width='120' height='120' rx='16' fill='%23F3F1EC'/%3E%3Crect x='30' y='34' width='60' height='52' rx='8' stroke='%238A8880' stroke-width='2.5'/%3E%3Cpath d='M38 74l14-14 10 10 12-14 12 18' stroke='%238A8880' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3Ccircle cx='48' cy='48' r='5' fill='%238A8880'/%3E%3C/svg%3E";

function renderAffiliateSlot(config) {
  if (typeof document === 'undefined') return;
  const slotEl = document.getElementById('affiliateSlot');
  const titleEl = document.getElementById('affiliateSlotTitle');
  const badgeEl = document.getElementById('affiliateSlotBadge');
  const listEl = document.getElementById('affiliateList');
  if (!slotEl || !titleEl || !badgeEl || !listEl) return;

  const resolvedConfig = config !== undefined
    ? config
    : (typeof window !== 'undefined' ? window.AFFILIATE_SLOT_CONFIG : null);

  if (!resolvedConfig || !Array.isArray(resolvedConfig.items) || resolvedConfig.items.length === 0) {
    slotEl.classList.add('hidden');
    listEl.innerHTML = '';
    return;
  }

  const validItems = resolvedConfig.items.filter(item => item && isSafeHttpUrl(item.affiliateUrl));
  if (validItems.length === 0) {
    slotEl.classList.add('hidden');
    listEl.innerHTML = '';
    return;
  }

  badgeEl.textContent = resolvedConfig.badgeText || 'โฆษณา';
  titleEl.textContent = resolvedConfig.slotTitle || '';
  listEl.innerHTML = '';

  validItems.forEach((item) => {
    const link = document.createElement('a');
    link.href = item.affiliateUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer sponsored';
    link.className = 'w-[128px] md:w-[140px] shrink-0 group block active:scale-[0.97] transition-transform';
    link.addEventListener('click', () => trackAffiliateClick(item));

    const thumbWrap = document.createElement('div');
    thumbWrap.className = 'aspect-square w-full rounded-[var(--radius-md)] bg-white border border-[var(--line-hairline)] overflow-hidden p-2 flex items-center justify-center';

    const img = document.createElement('img');
    img.src = item.imageUrl || AFFILIATE_IMAGE_FALLBACK;
    img.alt = item.title || '';
    img.loading = 'lazy';
    img.className = 'w-full h-full object-contain';
    img.addEventListener('error', () => {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = '1';
      img.src = AFFILIATE_IMAGE_FALLBACK;
    });
    thumbWrap.appendChild(img);

    const title = document.createElement('p');
    title.className = 'text-[12px] text-ink-primary mt-2 line-clamp-2 leading-[1.4] group-hover:text-accent-text transition-colors';
    title.textContent = item.title || '';

    link.appendChild(thumbWrap);
    link.appendChild(title);

    const formattedPrice = formatAffiliatePrice(item.price);
    if (formattedPrice) {
      const priceEl = document.createElement('p');
      priceEl.className = 'text-[12px] font-mono tabular-nums font-medium text-accent-text mt-1';
      priceEl.textContent = formattedPrice;
      link.appendChild(priceEl);
    }

    listEl.appendChild(link);
  });

  slotEl.classList.remove('hidden');
}

// Export for tests
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    vibrate, addProduct, removeProduct, openCalculator, closeCalculator,
    showResetModal, closeResetModal, handleResetKeyboard,
    toggleTheme, initTheme,
    handleCalcKeyboard, calcClick, calcClear, calcEqual, applyCalc,
    updateCalcDisplay, resetForm, comparePrice, showError, getProductName,
    renderAffiliateSlot, trackAffiliateClick,
    getCalcExpression: () => calcExpression,
    setCalcExpression: (val) => calcExpression = val,
    getProductCount: () => productCount,
    setProductCount: (val) => productCount = val,
    setActiveTargetInput: (val) => activeTargetInput = val
  };
}
