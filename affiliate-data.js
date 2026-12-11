/**
 * Affiliate Product Showcase Configuration
 * Matches AffiliateSlotConfig & AffiliateItem schema from AFFILIATE_SLOT_SPEC.md
 */
const AFFILIATE_SLOT_CONFIG = {
  slotTitle: 'สินค้าแนะนำสำหรับสายคุ้มค่า',
  badgeText: 'โฆษณา',
  items: [
    {
      id: 'aff-01',
      title: 'น้ำยาซักผ้าสูตรเข้มข้น แพ็คคู่สุดคุ้ม 3,000 มล.',
      imageUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120' fill='none'%3E%3Crect width='120' height='120' rx='16' fill='%23F3F1EC'/%3E%3Cpath d='M46 28h28v10l10 14v40a8 8 0 01-8 8H44a8 8 0 01-8-8V52l10-14V28z' stroke='%23161615' stroke-width='2.5' stroke-linejoin='round'/%3E%3Crect x='48' y='58' width='24' height='22' rx='4' fill='%23E5481F' fill-opacity='0.18' stroke='%23E5481F' stroke-width='2'/%3E%3C/svg%3E",
      affiliateUrl: 'https://shopee.co.th/',
      platform: 'shopee',
      price: 259,
      tag: 'ของใช้ในบ้าน'
    },
    {
      id: 'aff-02',
      title: 'กระดาษทิชชู่เช็ดหน้า หนา 3 ชั้น ยกลัง 24 ห่อ',
      imageUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120' fill='none'%3E%3Crect width='120' height='120' rx='16' fill='%23F3F1EC'/%3E%3Crect x='26' y='44' width='68' height='44' rx='8' stroke='%23161615' stroke-width='2.5'/%3E%3Cpath d='M46 44c0-10 6-18 14-18s14 8 14 18' stroke='%23E5481F' stroke-width='2.5' stroke-linecap='round'/%3E%3Cline x1='44' y1='56' x2='76' y2='56' stroke='%23161615' stroke-width='2.5' stroke-linecap='round'/%3E%3C/svg%3E",
      affiliateUrl: 'https://shopee.co.th/',
      platform: 'lazada',
      price: 189,
      tag: 'ของใช้ในบ้าน'
    },
    {
      id: 'aff-03',
      title: 'เครื่องชั่งน้ำหนักดิจิทัลสำหรับครัว ละเอียด 0.1 กรัม',
      imageUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120' fill='none'%3E%3Crect width='120' height='120' rx='16' fill='%23F3F1EC'/%3E%3Crect x='24' y='34' width='72' height='54' rx='10' stroke='%23161615' stroke-width='2.5'/%3E%3Ccircle cx='60' cy='54' r='14' stroke='%23161615' stroke-width='2.5'/%3E%3Crect x='42' y='74' width='36' height='8' rx='3' fill='%23E5481F' fill-opacity='0.25' stroke='%23E5481F' stroke-width='1.5'/%3E%3C/svg%3E",
      affiliateUrl: 'https://shopee.co.th/',
      platform: 'shopee',
      price: 145,
      tag: 'อุปกรณ์วัดตวง'
    },
    {
      id: 'aff-04',
      title: 'กาแฟดริปคั่วกลาง ถุงเติมขนาดประหยัด 500 กรัม',
      imageUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120' fill='none'%3E%3Crect width='120' height='120' rx='16' fill='%23F3F1EC'/%3E%3Cpath d='M36 32h48l-4 60H40L36 32z' stroke='%23161615' stroke-width='2.5' stroke-linejoin='round'/%3E%3Ccircle cx='60' cy='60' r='10' fill='%23E5481F' fill-opacity='0.2' stroke='%23E5481F' stroke-width='2'/%3E%3C/svg%3E",
      affiliateUrl: 'https://shopee.co.th/',
      platform: 'lazada',
      price: 290,
      tag: 'เครื่องดื่ม'
    },
    {
      id: 'aff-05',
      title: 'ถุงซิปล็อกถนอมอาหารเกรดหนา แพ็ค 100 ใบ',
      imageUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120' fill='none'%3E%3Crect width='120' height='120' rx='16' fill='%23F3F1EC'/%3E%3Crect x='32' y='28' width='56' height='64' rx='6' stroke='%23161615' stroke-width='2.5'/%3E%3Cline x1='32' y1='42' x2='88' y2='42' stroke='%23E5481F' stroke-width='2.5'/%3E%3C/svg%3E",
      affiliateUrl: 'https://shopee.co.th/',
      platform: 'shopee',
      price: 79,
      tag: 'ของใช้ในครัว'
    }
  ]
};

if (typeof window !== 'undefined') {
  window.AFFILIATE_SLOT_CONFIG = AFFILIATE_SLOT_CONFIG;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = AFFILIATE_SLOT_CONFIG;
}
