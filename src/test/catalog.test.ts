import { describe, it, expect } from "vitest";
import { canPurchase, products, bagTotal, orderMessage, phone, type Product } from "@/lib/catalog";
import { lookbookProducts } from "@/lib/lookbook";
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
describe("Catalog shopping rules", () => {
  it("prices all 22 current photo products at a provisional 500 reais", () => {
    expect(lookbookProducts).toHaveLength(22);
    for (const p of lookbookProducts) {
      expect(p.price).toBe(500);
      expect(p.consult).toBe(false);
      expect(canPurchase(p)).toBe(true);
    }
  });
  it("totals provisional photo prices in the bag and WhatsApp", () => {
    const bag = [{ id: "look-01", quantity: 2 }, { id: "look-22", quantity: 1 }];
    expect(bagTotal(bag, lookbookProducts)).toBe(1500);
    expect(orderMessage(bag, lookbookProducts)).toContain("Subtotal: R$ 1.500,00");
    expect(orderMessage(bag, lookbookProducts)).not.toContain("valor a consultar");
  });
  it("enables the four demonstration products requested by the owner", () => {
    expect(products).toHaveLength(4);
    expect(products.every(canPurchase)).toBe(true);
    expect(products.map((p) => [p.label, p.price])).toEqual([
      ["Colar", 189.9],
      ["Conjunto", 249.9],
      ["Brincos", 129.9],
      ["Carteira", 219.9],
    ]);
  });
  it("blocks items without a confirmed price", () =>
    expect(canPurchase({ ...confirmed, price: null })).toBe(false));
  it("blocks items without confirmed stock", () =>
    expect(canPurchase({ ...confirmed, stock: null })).toBe(false));
  it("blocks items without an official code", () =>
    expect(canPurchase({ ...confirmed, code: null })).toBe(false));
  it("blocks items not released for sale", () =>
    expect(canPurchase({ ...confirmed, demo: true })).toBe(false));
  it("uses the owner-confirmed WhatsApp number", () => expect(phone).toBe("5516988349154"));
  it("computes quantities and includes code, name and subtotal in a request", () => {
    const bag = [{ id: "confirmed", quantity: 2 }];
    expect(bagTotal(bag, [confirmed])).toBe(250);
    expect(orderMessage(bag, [confirmed])).toContain("AR01 — Test item | 2 un.");
    expect(orderMessage(bag, [confirmed])).toContain("250,00");
  });
  it("calculates a demonstration bag with different products and quantities", () => {
    const bag = [
      { id: "previa-colar", quantity: 2 },
      { id: "previa-brincos", quantity: 1 },
    ];
    expect(bagTotal(bag)).toBeCloseTo(509.7);
    expect(orderMessage(bag)).toContain("DEMO-COLAR — Colar | 2 un.");
    expect(orderMessage(bag)).toContain("DEMO-BRINCOS — Brincos | 1 un.");
  });
  it("does not generate orders for unavailable items", () =>
    expect(orderMessage([{ id: "confirmed", quantity: 1 }], [{ ...confirmed, stock: 0 }])).toBeNull());
});
describe("Photo pieces without a listed price", () => {
  const photo: Product = { ...confirmed, id: "look", price: null, consult: true, code: "AR-01" };
  it("can be added to the bag without a price", () => expect(canPurchase(photo)).toBe(true));
  it("adds nothing to the subtotal and asks the price on WhatsApp", () => {
    const bag = [{ id: "look", quantity: 1 }, { id: "confirmed", quantity: 1 }];
    expect(bagTotal(bag, [photo, confirmed])).toBe(125);
    expect(orderMessage(bag, [photo, confirmed])).toContain("AR-01 — Test item | 1 un. | valor a consultar");
  });
});
