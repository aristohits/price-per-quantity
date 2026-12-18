import { describe, it, expect, beforeEach, vi } from 'vitest';
const { JSDOM } = require('jsdom');
const fs = require('fs');
const path = require('path');

describe('App Logic', () => {
  let dom;
  let window;
  let document;
  let app;

  beforeEach(() => {
    const html = fs.readFileSync(path.resolve(__dirname, './index.html'), 'utf8');
    dom = new JSDOM(html, { runScripts: "dangerously", resources: "usable" });
    window = dom.window;
    document = window.document;
    
    // Stub globals
    vi.stubGlobal('window', window);
    vi.stubGlobal('document', document);
    vi.stubGlobal('navigator', window.navigator);
    vi.stubGlobal('HTMLElement', window.HTMLElement);
    vi.stubGlobal('Node', window.Node);

    // Mock vibrate
    window.navigator.vibrate = vi.fn();
    
    // Mock scrollTo
    window.scrollTo = vi.fn();

    // Clear module cache to ensure fresh state for app.js
    delete require.cache[require.resolve('./app.js')];
    app = require('./app.js');
    
    // Attach functions to window
    Object.assign(window, app);
  });

  describe('Utility Functions', () => {
    it('should call vibrate', () => {
      app.vibrate(100);
      expect(window.navigator.vibrate).toHaveBeenCalledWith(100);
    });

    it('should show error message', () => {
      app.showError('Test Error');
      const errorEl = document.getElementById('errorMessage');
      expect(errorEl.classList.contains('hidden')).toBe(false);
      expect(errorEl.innerText).toBe('Test Error');
    });
  });

  describe('Calculator', () => {
    it('should clear the calculator expression', () => {
      app.setCalcExpression('1+2');
      app.calcClear();
      expect(app.getCalcExpression()).toBe('');
      expect(document.getElementById('calcDisplay').innerText).toBe('0');
    });

    it('should append values to the expression', () => {
      app.calcClick('1');
      app.calcClick('+');
      app.calcClick('2');
      expect(app.getCalcExpression()).toBe('1+2');
      expect(document.getElementById('calcDisplay').innerText).toBe('1+2');
    });

    it('should prevent multiple decimals in one number', () => {
      app.calcClick('1');
      app.calcClick('.');
      app.calcClick('2');
      app.calcClick('.');
      expect(app.getCalcExpression()).toBe('1.2');
    });

    it('should evaluate expression correctly', () => {
      app.setCalcExpression('10+20*2');
      app.calcEqual();
      expect(app.getCalcExpression()).toBe('50');
      expect(document.getElementById('calcDisplay').innerText).toBe('50');
    });

    it('should handle division by zero', () => {
      app.setCalcExpression('1/0');
      app.calcEqual();
      expect(app.getCalcExpression()).toBe('Infinity');
    });

    it('should handle invalid expressions', () => {
      app.setCalcExpression('1++2');
      app.calcEqual();
      expect(app.getCalcExpression()).toBe('Error');
    });

    it('should apply calculation result to input', () => {
      const input = document.getElementById('priceA');
      app.setActiveTargetInput('priceA');
      app.setCalcExpression('5*10');
      app.applyCalc();
      expect(input.value).toBe('50');
      expect(document.getElementById('calculatorModal').classList.contains('hidden')).toBe(true);
    });
  });

  describe('Product Management', () => {
    it('should add a new product', () => {
      const initialCount = app.getProductCount();
      app.addProduct();
      expect(app.getProductCount()).toBe(initialCount + 1);
      const char = String.fromCharCode(65 + initialCount);
      expect(document.getElementById(`card${char}`)).not.toBeNull();
    });

    it('should not add more than 26 products', () => {
      app.setProductCount(26);
      app.addProduct();
      expect(app.getProductCount()).toBe(26);
    });

    it('should remove a product', async () => {
      app.addProduct(); // Add C
      app.removeProduct('C');

      // Wait for the timeout in removeProduct
      await new Promise((resolve) => setTimeout(resolve, 300));
      expect(document.getElementById('cardC')).toBeNull();
    });
  });

  describe('Comparison Logic', () => {
    it('should show error if fields are empty', () => {
      app.comparePrice();
      expect(document.getElementById('errorMessage').classList.contains('hidden')).toBe(false);
      expect(document.getElementById('errorMessage').innerText).toBe('กรุณากรอกข้อมูลให้ครบถ้วน');
    });

    it('should show error if quantity is 0 or negative', () => {
      document.getElementById('priceA').value = '10';
      document.getElementById('qtyA').value = '0';
      document.getElementById('priceB').value = '20';
      document.getElementById('qtyB').value = '1';
      app.comparePrice();
      expect(document.getElementById('errorMessage').innerText).toContain('ปริมาณของสินค้า A ต้องมากกว่า 0');
    });

    it('should correctly identify the cheapest product', () => {
      // Product A: 10 baht / 2 units = 5 per unit
      document.getElementById('priceA').value = '10';
      document.getElementById('qtyA').value = '2';
      // Product B: 20 baht / 5 units = 4 per unit
      document.getElementById('priceB').value = '20';
      document.getElementById('qtyB').value = '5';
      
      app.comparePrice();
      
      expect(document.getElementById('result').classList.contains('hidden')).toBe(false);
      expect(document.getElementById('winner').innerText).toContain('สินค้า B คุ้มค่าที่สุด!');
    });

    it('should display price difference and more-expensive percentage for non-winners', () => {
      // Product A: 10 baht / 2 units = 5 per unit
      document.getElementById('priceA').value = '10';
      document.getElementById('qtyA').value = '2';
      // Product B: 20 baht / 5 units = 4 per unit
      document.getElementById('priceB').value = '20';
      document.getElementById('qtyB').value = '5';
      
      app.comparePrice();
      
      const resultList = document.getElementById('resultList');
      const productACard = Array.from(resultList.children).find(el => el.textContent.includes('สินค้า A'));
      
      // Difference = 5 - 4 = 1
      // More expensive % = (1 / 4) * 100 = 25%
      expect(productACard.innerHTML).toContain('แพงกว่า 25.00%');
      expect(productACard.innerHTML).toContain('+1.00 บาท');
    });

    it('should display absolute difference without percentage when winner unit price is 0', () => {
      document.getElementById('priceA').value = '10';
      document.getElementById('qtyA').value = '2';
      document.getElementById('priceB').value = '0';
      document.getElementById('qtyB').value = '1';

      app.comparePrice();

      const resultList = document.getElementById('resultList');
      const productACard = Array.from(resultList.children).find(el => el.textContent.includes('สินค้า A'));

      expect(productACard.innerHTML).toContain('แพงกว่า +5.00 บาท');
      expect(productACard.innerHTML).not.toContain('Infinity');
    });

    it('should handle tie in value', () => {
      document.getElementById('priceA').value = '10';
      document.getElementById('qtyA').value = '2';
      document.getElementById('priceB').value = '10';
      document.getElementById('qtyB').value = '2';
      
      app.comparePrice();
      
      expect(document.getElementById('winner').innerText).toContain('ราคาเท่ากันทุกสินค้า');
    });

    it('should handle multiple winners', () => {
      app.addProduct(); // Product C
      document.getElementById('priceA').value = '10';
      document.getElementById('qtyA').value = '2';
      document.getElementById('priceB').value = '10';
      document.getElementById('qtyB').value = '2';
      document.getElementById('priceC').value = '20';
      document.getElementById('qtyC').value = '2';
      
      app.comparePrice();
      
      expect(document.getElementById('winner').innerText).toContain('สินค้า A, สินค้า B คุ้มค่าเท่ากัน!');
    });
  });

  describe('Form Reset', () => {
    it('should show the reset confirmation modal', () => {
      app.showResetModal();
      const modal = document.getElementById('resetModal');
      expect(modal.classList.contains('hidden')).toBe(false);
      expect(modal.classList.contains('flex')).toBe(true);
    });

    it('should close the reset modal', () => {
      app.showResetModal();
      app.closeResetModal();
      const modal = document.getElementById('resetModal');
      expect(modal.classList.contains('hidden')).toBe(true);
    });

    it('should reset the form and hide modal when resetForm is called', () => {
      app.addProduct(); // Add C
      document.getElementById('priceA').value = '10';
      app.showResetModal();
      
      app.resetForm();
      
      expect(document.getElementById('priceA').value).toBe('');
      expect(document.getElementById('cardC')).toBeNull();
      expect(app.getProductCount()).toBe(2);
      expect(document.getElementById('result').classList.contains('hidden')).toBe(true);
      expect(document.getElementById('resetModal').classList.contains('hidden')).toBe(true);
    });

    it('should close reset modal when Escape key is pressed', () => {
      app.showResetModal();
      expect(document.getElementById('resetModal').classList.contains('hidden')).toBe(false);

      app.handleResetKeyboard({ key: 'Escape' });
      expect(document.getElementById('resetModal').classList.contains('hidden')).toBe(true);
    });
  });

  describe('Theme Toggle', () => {
    it('should toggle between dark and light themes and update icons', () => {
      document.documentElement.setAttribute('data-theme', 'dark');
      const next = app.toggleTheme();
      expect(next).toBe('light');
      expect(document.documentElement.getAttribute('data-theme')).toBe('light');
      expect(document.getElementById('iconSun').classList.contains('hidden')).toBe(true);
      expect(document.getElementById('iconMoon').classList.contains('hidden')).toBe(false);

      const back = app.toggleTheme();
      expect(back).toBe('dark');
      expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
      expect(document.getElementById('iconSun').classList.contains('hidden')).toBe(false);
      expect(document.getElementById('iconMoon').classList.contains('hidden')).toBe(true);
    });
  });

  describe('Affiliate Slot', () => {
    it('should hide affiliateSlot when config is missing or items is empty', () => {
      const slotEl = document.getElementById('affiliateSlot');
      app.renderAffiliateSlot(null);
      expect(slotEl.classList.contains('hidden')).toBe(true);

      app.renderAffiliateSlot({ slotTitle: 'Test', items: [] });
      expect(slotEl.classList.contains('hidden')).toBe(true);
    });

    it('should render slot title, badge, and SEO-safe product cards', () => {
      app.renderAffiliateSlot({
        slotTitle: 'เติมไอเทมหน้าหนาว',
        items: [
          {
            id: 'item-1',
            title: 'สินค้าทดสอบ 1',
            imageUrl: 'https://example.com/1.png',
            affiliateUrl: 'https://shopee.co.th/item-1',
            platform: 'shopee',
            price: 199
          },
          {
            id: 'item-2',
            title: 'สินค้าทดสอบ 2',
            imageUrl: 'https://example.com/2.png',
            affiliateUrl: 'https://www.lazada.co.th/item-2',
            platform: 'lazada'
          },
          {
            id: 'item-bad',
            title: 'ลิงก์ไม่ปลอดภัย',
            imageUrl: 'https://example.com/bad.png',
            affiliateUrl: 'javascript:alert(1)'
          }
        ]
      });

      const slotEl = document.getElementById('affiliateSlot');
      const badgeEl = document.getElementById('affiliateSlotBadge');
      const titleEl = document.getElementById('affiliateSlotTitle');
      const links = document.querySelectorAll('#affiliateList a');

      expect(slotEl.classList.contains('hidden')).toBe(false);
      expect(badgeEl.textContent).toBe('โฆษณา');
      expect(titleEl.textContent).toBe('เติมไอเทมหน้าหนาว');
      expect(links.length).toBe(2);

      expect(links[0].getAttribute('target')).toBe('_blank');
      expect(links[0].getAttribute('rel')).toBe('noopener noreferrer sponsored');
      expect(links[0].textContent).toContain('สินค้าทดสอบ 1');
      expect(links[0].textContent).toContain('฿199');

      expect(links[1].textContent).toContain('สินค้าทดสอบ 2');
      expect(links[1].textContent).not.toContain('฿');
    });

    it('should trigger vibrate, gtag, and mixpanel safely on click', () => {
      window.gtag = vi.fn();
      window.mixpanel = { track: vi.fn() };

      const item = {
        id: 'item-click',
        title: 'สินค้าคลิก',
        imageUrl: 'https://example.com/1.png',
        affiliateUrl: 'https://shopee.co.th/item-click',
        platform: 'shopee'
      };

      app.renderAffiliateSlot({
        slotTitle: 'แนะนำ',
        badgeText: 'SPONSORED',
        items: [item]
      });

      expect(document.getElementById('affiliateSlotBadge').textContent).toBe('SPONSORED');

      const link = document.querySelector('#affiliateList a');
      link.click();

      expect(window.navigator.vibrate).toHaveBeenCalledWith(10);
      expect(window.gtag).toHaveBeenCalledWith('event', 'affiliate_click', {
        item_id: 'item-click',
        item_name: 'สินค้าคลิก',
        platform: 'shopee',
        destination_url: 'https://shopee.co.th/item-click'
      });
      expect(window.mixpanel.track).toHaveBeenCalledWith('Affiliate Click', {
        id: 'item-click',
        title: 'สินค้าคลิก',
        platform: 'shopee',
        url: 'https://shopee.co.th/item-click'
      });
    });

    it('should load default config from affiliate-data.js without errors', () => {
      const defaultConfig = require('./affiliate-data.js');
      expect(defaultConfig.items.length).toBeGreaterThanOrEqual(4);
      app.renderAffiliateSlot(defaultConfig);
      expect(document.querySelectorAll('#affiliateList a').length).toBe(defaultConfig.items.length);
    });

    it('should apply fallback SVG when affiliate image fails to load', () => {
      app.renderAffiliateSlot({
        slotTitle: 'Fallback Test',
        items: [
          {
            id: 'broken-img',
            title: 'สินค้ารูปเสีย',
            imageUrl: './assets/affiliate/missing.webp',
            affiliateUrl: 'https://shopee.co.th/item'
          }
        ]
      });

      const img = document.querySelector('#affiliateList img');
      expect(img.getAttribute('src')).toBe('./assets/affiliate/missing.webp');

      img.dispatchEvent(new window.Event('error'));
      expect(img.dataset.fallbackApplied).toBe('1');
      expect(img.src.startsWith('data:image/svg+xml,')).toBe(true);
    });
  });

  describe('Product Renaming', () => {
    it('should return default name when input is empty or whitespace and custom name when set', () => {
      expect(app.getProductName('A')).toBe('สินค้า A');
      document.getElementById('nameA').value = '   ';
      expect(app.getProductName('A')).toBe('สินค้า A');
      document.getElementById('nameA').value = 'ขวดใหญ่ 1 ลิตร';
      expect(app.getProductName('A')).toBe('ขวดใหญ่ 1 ลิตร');
    });

    it('should display custom product names in resultList, winner, and escape HTML', () => {
      document.getElementById('nameA').value = 'ขวดเล็ก <500ml>';
      document.getElementById('priceA').value = '50';
      document.getElementById('qtyA').value = '500';

      document.getElementById('nameB').value = 'แกลลอนใหญ่';
      document.getElementById('priceB').value = '150';
      document.getElementById('qtyB').value = '2000';

      app.comparePrice();

      const resultList = document.getElementById('resultList');
      const winner = document.getElementById('winner');
      expect(resultList.textContent).toContain('ขวดเล็ก <500ml>');
      expect(resultList.textContent).toContain('แกลลอนใหญ่');
      expect(resultList.querySelector('script')).toBeNull();
      expect(winner.innerText).toBe('แกลลอนใหญ่ คุ้มค่าที่สุด!');
    });

    it('should display custom product names in partial tie winner message and dynamically added cards', () => {
      app.addProduct(); // Add C
      document.getElementById('nameA').value = 'แพ็ค 1';
      document.getElementById('priceA').value = '100';
      document.getElementById('qtyA').value = '10';

      document.getElementById('nameB').value = 'แพ็ค 2';
      document.getElementById('priceB').value = '200';
      document.getElementById('qtyB').value = '20';

      document.getElementById('nameC').value = 'แพ็ค 3';
      document.getElementById('priceC').value = '300';
      document.getElementById('qtyC').value = '20';

      app.comparePrice();

      expect(document.getElementById('winner').innerText).toBe('แพ็ค 1, แพ็ค 2 คุ้มค่าเท่ากัน!');
    });

    it('should display custom product name in validation error messages', () => {
      document.getElementById('nameA').value = 'ซองทดลอง';
      document.getElementById('priceA').value = '10';
      document.getElementById('qtyA').value = '0';
      document.getElementById('priceB').value = '20';
      document.getElementById('qtyB').value = '2';

      app.comparePrice();
      expect(document.getElementById('errorMessage').innerText).toBe('ปริมาณของซองทดลอง ต้องมากกว่า 0');

      document.getElementById('qtyA').value = '1';
      document.getElementById('priceA').value = '-5';
      app.comparePrice();
      expect(document.getElementById('errorMessage').innerText).toBe('ราคาของซองทดลอง ไม่สามารถติดลบได้');
    });

    it('should revert custom names back to defaults on resetForm', () => {
      app.addProduct(); // Add C
      document.getElementById('nameA').value = 'ชื่อใหม่ A';
      document.getElementById('nameB').value = 'ชื่อใหม่ B';
      document.getElementById('nameC').value = 'ชื่อใหม่ C';

      app.resetForm();

      expect(document.getElementById('nameA').value).toBe('');
      expect(document.getElementById('nameB').value).toBe('');
      expect(app.getProductName('A')).toBe('สินค้า A');
      expect(app.getProductName('B')).toBe('สินค้า B');
      expect(document.getElementById('cardC')).toBeNull();
    });
  });
});
