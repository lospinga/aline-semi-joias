import { describe, it, expect } from "vitest";
import { canPurchase, products, bagTotal, orderMessage, phone, type Product } from "@/lib/catalog";
const confirmed: Product = {
  id: "confirmed",
  name: "Test item",
  category: "Colares",
  image: "",
  price: 125,
  stock: 3,
  code: "AR01",
  demo: false,
  label: "Teste",
  samplePrice: 1,
};
describe("Official catalog safeguards", () => {
  it("blocks every provisional video preview from ordering", () => {
    expect(products.length).toBeGreaterThan(0);
    expect(products.every((p) => !canPurchase(p))).toBe(true);
  });
  it("blocks items without a confirmed price", () =>
    expect(canPurchase({ ...confirmed, price: null })).toBe(false));
  it("blocks items without confirmed stock", () =>
    expect(canPurchase({ ...confirmed, stock: null })).toBe(false));
  it("blocks items without an official code", () =>
    expect(canPurchase({ ...confirmed, code: null })).toBe(false));
  it("uses the owner-confirmed WhatsApp number", () => expect(phone).toBe("5516988349154"));
  it("computes quantities and includes code, name and subtotal in a request", () => {
    const bag = [{ id: "confirmed", quantity: 2 }];
    expect(bagTotal(bag, [confirmed])).toBe(250);
    expect(orderMessage(bag, [confirmed])).toContain("AR01 — Test item | 2 un.");
    expect(orderMessage(bag, [confirmed])).toContain("250,00");
  });
  it("does not generate orders for previews", () =>
    expect(orderMessage([{ id: "previa-colar", quantity: 1 }])).toBeNull());
});
