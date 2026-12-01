import { Order } from '../types';
import { SHOP_INFO } from '../data/products';

/**
 * Formats structured final bill receipt for the customer's WhatsApp number
 */
export function generateCustomerBillReceiptMessage(order: Order): string {
  const itemsText = order.items
    .map(
      (item, idx) =>
        `${idx + 1}. *${item.product.name}* (${item.product.weight})\n   Qty: ${item.quantity} × ₹${item.product.price} = *₹${item.itemTotal}*`
    )
    .join('\n');

  return `🧾 *${SHOP_INFO.name} (${SHOP_INFO.nameHindi})*
📍 ${SHOP_INFO.address}
📞 Phone: ${SHOP_INFO.phone} | FSSAI Lic: ${SHOP_INFO.fssaiNumber}
------------------------------------------
📋 *FINAL BILL RECEIPT & TAX INVOICE*
------------------------------------------
• Bill No: *${order.orderId}*
• Date & Time: ${order.createdAt}
• Customer Name: *${order.customer.name}*
• Mobile: *+91 ${order.customer.phone}*
• Service: Store Takeaway / Instant Counter Delivery

------------------------------------------
*ITEMS PURCHASED:*
${itemsText}

------------------------------------------
Subtotal: ₹${order.subtotal}
${order.discount > 0 ? `Festive Discount: -₹${order.discount} (${order.discountCode || 'PROMO'})\n` : ''}*GRAND TOTAL PAID: ₹${order.totalAmount}*
------------------------------------------
💳 Payment Mode: Online UPI Instant Payment
🔖 Payment Status: ✅ *PAID & CONFIRMED*
${order.utrNumber ? `🔢 UTR Reference: ${order.utrNumber}\n` : ''}
------------------------------------------
🙏 *धन्यवाद! आपके आगमन और विश्वास के लिए साधुवाद।*
"${SHOP_INFO.tagline}"
अग्रवाल स्वीट्स, गोविंदपुरम (गाज़ियाबाद)`;
}

/**
 * Formats shop confirmation message for Aggarwal Sweets counter
 */
export function generateShopWhatsAppMessage(order: Order): string {
  const itemsText = order.items
    .map(
      (item) =>
        `• ${item.product.name} (${item.product.weight}) × ${item.quantity} = ₹${item.itemTotal}`
    )
    .join('\n');

  return `Namaste Aggarwal Sweets,

New Paid Order / Counter Bill:
--------------------------------
Bill No: *${order.orderId}*
Date: ${order.createdAt}

Customer Name: *${order.customer.name}*
Mobile: *+91 ${order.customer.phone}*
${order.customer.giftMessage ? `Special Note: "${order.customer.giftMessage}"\n` : ''}
Ordered Items:
${itemsText}

Total Amount Paid: *₹${order.totalAmount}*
Payment Mode: UPI (${order.utrNumber ? `UTR: ${order.utrNumber}` : 'Online Screenshot Attached'})
Payment Status: Confirmed

Please pack the items fresh.`;
}

/**
 * Generates direct WhatsApp Web / App link to send receipt directly to the CUSTOMER'S phone number
 */
export function getCustomerWhatsAppReceiptUrl(order: Order): string {
  const rawPhone = order.customer.phone.replace(/\D/g, '').slice(-10);
  const targetPhone = `91${rawPhone}`;
  const message = generateCustomerBillReceiptMessage(order);
  return `https://wa.me/${targetPhone}?text=${encodeURIComponent(message)}`;
}

/**
 * Generates direct WhatsApp Web / App link to send order details to the SHOP's official WhatsApp
 */
export function getShopWhatsAppReceiptUrl(order: Order): string {
  const cleanPhone = SHOP_INFO.whatsappNumber.replace(/\D/g, '');
  const message = generateShopWhatsAppMessage(order);
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}
