import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { products as fallback, canPurchase, type BagItem, type Product } from "@/lib/catalog";
import { supabase } from "@/integrations/supabase/client";
import { lookbookProducts } from "@/lib/lookbook";
export async function fetchProducts(): Promise<Product[]> {
  const { data, error } = await supabase.from("products").select("*").eq("visible", true).order("sort_order");
  if (error || !data) return [...fallback, ...lookbookProducts];
  const rows: Product[] = data.map((r) => ({
    id: r.id, name: r.name, label: r.label, category: r.category, image: r.image,
    price: r.price === null ? null : Number(r.price), samplePrice: Number(r.sample_price),
    stock: r.stock, code: r.code, demo: r.demo,
  }));
  return [...rows, ...lookbookProducts];
}
type Store = {
  products: Product[];
  reloadProducts: () => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
  bag: BagItem[];
  add: (id: string) => void;
  quantity: (id: string, n: number) => void;
};
const Context = createContext<Store | null>(null);
function parseBag(value: unknown): BagItem[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item: unknown) => {
    if (
      typeof item !== "object" || item === null || !("id" in item) || !("quantity" in item) ||
      typeof item.id !== "string" || typeof item.quantity !== "number" || !Number.isFinite(item.quantity)
    ) return [];
    return [{ id: item.id, quantity: Math.max(1, Math.floor(item.quantity)) }];
  });
}
function validateBag(bag: BagItem[], catalog: Product[]): BagItem[] {
  return bag.flatMap((item) => {
    const p = catalog.find((product) => product.id === item.id);
    return p && canPurchase(p)
      ? [{ id: item.id, quantity: Math.min(item.quantity, p.stock ?? 0) }]
      : [];
  });
}
export function ShopProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [bag, setBag] = useState<BagItem[]>([]);
  const [ready, setReady] = useState(false);
  const [productsLoaded, setProductsLoaded] = useState(false);
  const [products, setProducts] = useState<Product[]>([...fallback, ...lookbookProducts]);
  const reloadProducts = () => {
    fetchProducts().then((catalog) => {
      setProducts(catalog);
      setProductsLoaded(true);
    });
  };
  useEffect(reloadProducts, []);
  useEffect(() => {
    try {
      const f: unknown = JSON.parse(localStorage.getItem("aline-favorites") ?? "[]");
      if (Array.isArray(f))
        setFavorites(
          f.filter(
            (id): id is string => typeof id === "string",
          ),
        );
      const b: unknown = JSON.parse(localStorage.getItem("aline-bag") ?? "[]");
      setBag(parseBag(b));
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (productsLoaded) setBag((old) => validateBag(old, products));
  }, [productsLoaded, products]);
  useEffect(() => {
    if (ready) {
      localStorage.setItem("aline-favorites", JSON.stringify(favorites));
      localStorage.setItem("aline-bag", JSON.stringify(bag));
    }
  }, [favorites, bag, ready]);
  const quantity = (id: string, n: number) =>
    setBag((old) =>
      old.flatMap((i) => {
        if (i.id !== id) return [i];
        const p = products.find((p) => p.id === id);
        return n > 0 && p && canPurchase(p) ? [{ id, quantity: Math.min(n, p.stock ?? 0) }] : [];
      }),
    );
  const add = (id: string) => {
    const p = products.find((p) => p.id === id);
    if (!p || !canPurchase(p)) return;
    setBag((old) => {
      const exists = old.find((i) => i.id === id);
      return exists
        ? old.map((i) =>
            i.id === id ? { ...i, quantity: Math.min(i.quantity + 1, p.stock ?? 0) } : i,
          )
        : [...old, { id, quantity: 1 }];
    });
  };
  return (
    <Context.Provider
      value={{
        products,
        reloadProducts,
        favorites,
        bag,
        add,
        quantity,
        toggleFavorite: (id) =>
          setFavorites((old) => (old.includes(id) ? old.filter((x) => x !== id) : [...old, id])),
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useShop() {
  const value = useContext(Context);
  if (!value) throw new Error("ShopProvider required");
  return value;
}
export const useProducts = () => useShop().products;
