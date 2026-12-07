import colar from "@/assets/colar.jpg.asset.json";
import conjunto from "@/assets/conjunto.jpg.asset.json";
import brincos from "@/assets/brincos.jpg.asset.json";
import carteiras from "@/assets/carteiras.jpg.asset.json";
export type Product = {
  id: string;
  name: string;
  category: string;
  image: string;
  price: number | null;
  stock: number | null;
  code: string | null;
  demo: boolean;
  label: string;
  samplePrice: number;
  /** Price confirmed by the store on WhatsApp; can be requested without a listed price. */
  consult?: boolean;
};
export const products: Product[] = [
  {
    id: "previa-colar",
    name: "Colar",
    category: "Colares",
    label: "Colar",
    samplePrice: 189.9,
    image: colar.url,
    price: 189.9,
    stock: 10,
    code: "DEMO-COLAR",
    demo: false,
  },
  {
    id: "previa-conjunto",
    name: "Conjunto",
    category: "Conjuntos",
    label: "Conjunto",
    samplePrice: 249.9,
    image: conjunto.url,
    price: 249.9,
    stock: 10,
    code: "DEMO-CONJUNTO",
    demo: false,
  },
  {
    id: "previa-brincos",
    name: "Brincos",
    category: "Brincos",
    label: "Brincos",
    samplePrice: 129.9,
    image: brincos.url,
    price: 129.9,
    stock: 10,
    code: "DEMO-BRINCOS",
    demo: false,
  },
  {
    id: "previa-carteira",
    name: "Carteira",
    category: "Carteiras",
    label: "Carteira",
    samplePrice: 219.9,
    image: carteiras.url,
    price: 219.9,
    stock: 10,
    code: "DEMO-CARTEIRA",
    demo: false,
  },
];
export const phone = "5516988349154";
export const contactUrl = `https://wa.me/${phone}`;
export const money = (n: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(n);
export function canPurchase(p: Product) {
  if (p.demo || !p.code || p.stock === null || p.stock <= 0) return false;
  return p.consult === true || (p.price !== null && p.price > 0);
}
export type BagItem = { id: string; quantity: number };
export function bagTotal(bag: BagItem[], catalog: Product[] = products) {
  return bag.reduce((sum, item) => {
    const p = catalog.find((p) => p.id === item.id);
    return sum + (p && canPurchase(p) && !p.consult ? (p.price ?? 0) * item.quantity : 0);
  }, 0);
}
export function orderMessage(bag: BagItem[], catalog: Product[] = products) {
  const valid = bag.flatMap((item) => {
    const p = catalog.find((p) => p.id === item.id);
    return p && canPurchase(p)
      ? [
          `${p.code} — ${p.name} | ${item.quantity} un. | ${p.consult ? "valor a consultar" : money((p.price ?? 0) * item.quantity)}`,
        ]
      : [];
  });
  return valid.length
    ? `Olá, Aline! Gostaria de consultar a disponibilidade destas peças:\n\n${valid.join("\n")}\n\nSubtotal: ${money(bagTotal(bag, catalog))}\nPodemos combinar as condições de entrega e pagamento?`
    : null;
}
export const priceLabel = (p: Product) =>
  p.consult ? null : money(p.price ?? p.samplePrice);
