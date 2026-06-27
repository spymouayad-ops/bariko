// حساب سعر التوصيل: سعر ثابت لكل كيلوغرام، يختلف حسب الولاية أو البلدية المحددة

export type DeliveryPricing = {
  wilayaPricePerKg: number;
  baladiyaPricePerKg: number | null; // override خاص بالبلدية إن وُجد
};

/**
 * يحسب سعر التوصيل الكلي:
 * سعر التوصيل = (سعر الكيلوغرام للبلدية أو الولاية) × (الوزن الكلي للطلبية بالكيلوغرام)
 * أقل وزن محسوب هو 1 كغ حتى لو كانت الطلبية أخف، لتفادي توصيل بسعر صفر أو شبه مجاني.
 */
export function calculateDeliveryFee(
  totalWeightKg: number,
  pricing: DeliveryPricing,
  minWeightKg: number = 1
): number {
  const effectivePricePerKg =
    pricing.baladiyaPricePerKg !== null && pricing.baladiyaPricePerKg !== undefined
      ? pricing.baladiyaPricePerKg
      : pricing.wilayaPricePerKg;

  const billableWeight = Math.max(totalWeightKg, minWeightKg);
  const fee = effectivePricePerKg * billableWeight;

  // تقريب لأقرب 10 دج لسهولة القراءة
  return Math.round(fee / 10) * 10;
}

export function formatDZD(amount: number): string {
  return `${Math.round(amount).toLocaleString("ar-DZ")} دج`;
}
