// salesAnalytics.js
const salesData = [
  { id: "S1", name: "จอมอนิเตอร์ 27 นิ้ว", category: "IT", price: 4500, quantity: 2 },
  { id: "S2", name: "กาแฟกระป๋อง", category: "FOOD", price: 20, quantity: 50 },
  { id: "S3", name: "เมาส์ไร้สาย", category: "IT", price: 650, quantity: 2 },
  { id: "S4", name: "สายชาร์จ USB-C", category: "IT", price: 250, quantity: 3 },
  { id: "S5", name: "สมุดโน้ต", category: "OFFICE", price: 45, quantity: 10 },
  { id: "S6", name: "คีย์บอร์ดเกมมิ่ง", category: "IT", price: 1700, quantity: 1 },
  { id: "S7", name: "ขนมปังโฮลวีต", category: "FOOD", price: 40, quantity: 30 },
  { id: "S8", name: "กระดาษ A4 (รีม)", category: "OFFICE", price: 120, quantity: 10 }
];

// [ตัวอย่าง] 1. ใช้ .filter() คัดกรองหมวด IT ที่ยอดขายเกิน 5,000 บาท
function getHighValueITSales(sales, minTotal = 1000) {
  return sales.filter(
    (item) => item.category === "IT" && item.price * item.quantity > minTotal
  );
}

// TODO 1: ใช้ .map() แปลงเป็นข้อความ "ชื่อสินค้า (จำนวน ชิ้น): ยอดรวม บาท"
function formatSalesReport(sales) {
  return sales.map((item) => {
    const lineTotal = item.price * item.quantity;
    return `${item.name} (${item.quantity} ชิ้น): ${lineTotal} บาท`;
  });
}

// TODO 2: ใช้ .reduce() หายอดรวมก่อน VAT, VAT 7% และยอดสุทธิ
function calculateTotalWithVat(sales, vatRate = 0.07) {
  const subtotal = sales.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const vat = Number((subtotal * vatRate).toFixed(2));
  const grandTotal = Number((subtotal + vat).toFixed(2));
  return { subtotal, vat, grandTotal };
}

// ทดสอบรันผลลัพธ์ (node salesAnalytics.js)
const highValueIT = getHighValueITSales(salesData, 1000);
console.log("=== รายงานสินค้า IT ยอดขายเกิน 1,000 บาท ===");
console.log(formatSalesReport(highValueIT));
console.log("=== สรุปยอดขายรวม VAT 7% ===");
console.log(calculateTotalWithVat(highValueIT));
// ผลลัพธ์ที่คาดหวัง: { subtotal: 12000, vat: 840, grandTotal: 12840 }