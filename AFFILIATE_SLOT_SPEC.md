# Specification: Custom Affiliate Product Showcase Component

## 1. Overview & Objective

สร้าง Custom Affiliate Product Widget/Section สำหรับแสดงสินค้าหรือดีลพิเศษ (เช่น Shopee, Lazada, แบรนด์ตรง) โดยไม่ผ่าน Ad Networks (เช่น Google AdSense) ออกแบบให้เป็น Horizontal Carousel พร้อมแถบป้ายกำกับ "โฆษณา" ตามดีไซน์ Dark UI

---

## 2. UI/UX Specifications (Based on Reference Design)

- **Container Theme**: Dark background (`#0b0f19` หรือใกล้เคียง `bg-slate-900`) ขอบมน (`rounded-2xl`) พร้อม padding
- **Header Section**:
  - Badge ป้ายกำกับ: สีน้ำเงินสด (`bg-blue-600`), ตัวอักษรสีขาว หนา เล็ก (`text-xs font-semibold px-2 py-0.5 rounded`) ข้อความ: `"โฆษณา"`
  - Header Title: ข้อความสีขาว (`text-white font-medium text-sm md:text-base`) เช่น `"เติมไอเทมหน้าหนาว"`
- **Product List Layout**:
  - แนวนอนเลื่อนได้ (`flex gap-4 overflow-x-auto no-scrollbar scroll-smooth`)
  - แต่ละการ์ดความกว้างคงที่ (เช่น `w-28` ถึง `w-36` หรือ `120px - 140px`)
- **Product Card Item**:
  - **Image Thumbnail**: สี่เหลี่ยมจัตุรัส อัตราส่วน 1:1, มุมโค้งมน (`rounded-2xl` หรือ `rounded-xl`), พื้นหลังสีขาว/สว่าง (`bg-white`), รูปแบบ `object-contain p-2`
  - **Product Title**: ตัวอักษรสีขาว/เทาอ่อน (`text-xs text-slate-200 mt-2 line-clamp-2 leading-tight`), ตัดบรรทัดเมื่อเกิน 2 บรรทัด (`line-clamp-2`)
  - **Behavior/Tracking**:
    - ลิงก์ต้องเป็นแท็ก `<a>` ที่มี `target="_blank"` และ `rel="noopener noreferrer sponsored"` (จำเป็นมากสำหรับ SEO affiliate link)
    - รองรับการติด Event Tracking เช่น Google Analytics / Mixpanel (`onClick` trigger)

---

## 3. Data Schema & Model

โครงสร้างข้อมูลสินค้า (JSON / TypeScript Interface / Frontmatter):

```typescript
export interface AffiliateItem {
  id: string;
  title: string;
  imageUrl: string;
  affiliateUrl: string;
  platform?: 'shopee' | 'lazada' | 'direct' | 'other';
  price?: number | string;
  tag?: string; // e.g. "เติมไอเทมหน้าหนาว"
}

export interface AffiliateSlotConfig {
  slotTitle: string; // เช่น "เติมไอเทมหน้าหนาว"
  badgeText?: string; // ค่าเริ่มต้น: "โฆษณา"
  items: AffiliateItem[];
}
