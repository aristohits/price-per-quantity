/**
 * Affiliate Product Showcase Configuration
 * Matches AffiliateSlotConfig & AffiliateItem schema from AFFILIATE_SLOT_SPEC.md
 *
 * Tip: Place .jpg/.png source images in assets/affiliate/raw/ and run `npm run optimize:images`
 * to generate 240x240 .webp files, then reference them as './assets/affiliate/<name>.webp'.
 */
const AFFILIATE_SLOT_CONFIG = {
  slotTitle: 'สินค้าแนะนำสำหรับสายคุ้มค่า',
  badgeText: 'โฆษณา',
  items: [
    {
      id: 'aff-01',
      title: 'ข้าวเบญจรงค์ ข้าวหอม 100% 5 กก.',
      imageUrl: "./assets/affiliate/rice-benjarong.webp",
      affiliateUrl: 'https://aff.bigc.co.th/r/1GozE',
      platform: 'big-c',
      price: 123,
      tag: 'ของใช้ในบ้าน'
    },
    {
      id: 'aff-02',
      title: 'มาม่า คัพ บะหมี่กึ่งสำเร็จรูป รสต้มยำกุ้ง 60 ก. แพ็ค 3',
      imageUrl: "./assets/affiliate/mama-cup-tomyam.webp",
      affiliateUrl: 'https://aff.bigc.co.th/r/YJ6xb',
      platform: 'big-c',
      price: 36,
      tag: 'ของใช้ในครัว'
    },
    {
      id: 'aff-03',
      title: 'ถุงขยะดำแพนด้า กลิ่นหอม ลาเวนเดอร์ [แพ็ค 3 ชิ้น] แบบม้วน',
      imageUrl: "./assets/affiliate/panda-gabage-bag.webp",
      affiliateUrl: 'https://app.thaimart.com/p/ByVjyETi',
      platform: 'thaimart',
      price: 49,
      tag: 'ของใช้ในบ้าน'
    },
    {
      id: 'aff-04',
      title: 'คอมฟอร์ท น้ำยาปรับผ้านุ่ม สูตรเข้มข้นพิเศษ ถุงเติม ขนาด 1000-1250 มล.',
      imageUrl: "./assets/affiliate/comfort.webp",
      affiliateUrl: 'https://app.thaimart.com/p/xR8SCc6r',
      platform: 'thaimart',
      price: 133,
      tag: 'ของใช้ในบ้าน'
    },
    {
      id: 'aff-05',
      title: 'COOFIX สว่านไร้สาย 3 ระบบ สำหรับเจาะเหล็ก ไม้ และคอนกรีต',
      imageUrl: "./assets/affiliate/coofix.webp",
      affiliateUrl: 'https://app.thaimart.com/p/Hen0WZlJ',
      platform: 'thaimart',
      price: 2402,
      tag: 'ของใช้ในบ้าน'
    }
  ]
};

if (typeof window !== 'undefined') {
  window.AFFILIATE_SLOT_CONFIG = AFFILIATE_SLOT_CONFIG;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = AFFILIATE_SLOT_CONFIG;
}
