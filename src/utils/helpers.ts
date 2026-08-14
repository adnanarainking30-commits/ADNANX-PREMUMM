import { Currency, Product, ProductPlan } from '../types';

export const WHATSAPP_NUMBER = '923108690538';
export const WHATSAPP_DISPLAY = '03108690538';
export const WHATSAPP_LINK_DIRECT = `https://wa.me/${WHATSAPP_NUMBER}`;

export function formatPrice(
  amountPKR: number, 
  amountUSD: number, 
  currency: Currency | string = 'PKR'
): string {
  if (currency === 'USD') {
    return `$${amountUSD.toFixed(2)}`;
  } else if (currency === 'USDT') {
    return `${amountUSD.toFixed(2)} USDT`;
  } else {
    return `Rs. ${amountPKR.toLocaleString('en-PK')}`;
  }
}

export function calculateDiscount(original?: number, current?: number): number {
  if (!original || !current || original <= current) return 0;
  return Math.round(((original - current) / original) * 100);
}

export function generateDirectWhatsAppOrderLink(
  product: Product,
  plan: ProductPlan,
  currency: Currency | string = 'PKR'
): string {
  const price = formatPrice(plan.pricePKR, plan.priceUSD, currency);
  
  // Format plan string cleanly, e.g. "1 Screen / 1 Month" or "18 Months"
  const planDisplay = plan.name || plan.duration;

  const text = `Hello ADNANX PREMIUM 👑

I want to order:

Product: ${product.name}
Plan: ${planDisplay}
Price: ${price}

Please provide order details.`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
