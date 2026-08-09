import type { CartItemCustomization, TemplateConfig } from "./types";

export function calculateCustomizationPrice(customization: CartItemCustomization) {
  const textCount = customization.front.filter((item) => item.type === "text").length + customization.back.filter((item) => item.type === "text").length;
  const imageCount = customization.front.filter((item) => item.type === "image").length + customization.back.filter((item) => item.type === "image").length;
  const shapeCount = customization.front.filter((item) => item.type === "shape").length + customization.back.filter((item) => item.type === "shape").length;

  return textCount * 50 + imageCount * 100 + shapeCount * 25;
}

export function calculateBackPrintingPrice(customization: CartItemCustomization) {
  return customization.back.length > 0 ? 150 : 0;
}

export function calculateShipping(subtotal: number) {
  return subtotal > 2000 ? 0 : 99;
}

export function calculateCartItemPrice(product: { basePrice: number }, customization: CartItemCustomization, quantity: number) {
  const base = product.basePrice;
  const customizationPrice = calculateCustomizationPrice(customization) + calculateBackPrintingPrice(customization);
  return (base + customizationPrice) * quantity;
}

export function applyTemplateConfig(template: TemplateConfig) {
  return {
    front: template.front ?? [],
    back: template.back ?? [],
    color: template.baseColor ?? "black",
    label: template.name,
  };
}
