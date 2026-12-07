import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { LockKeyhole, Plus, Trash2, Upload, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { fetchProducts, useShop } from "./store";
import type { Product } from "@/lib/catalog";

const categories = ["Brincos", "Colares", "Conjuntos", "Pulseiras", "Anéis", "Carteiras"];

export function AdminPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    return () => data.subscription.unsubscribe();
  }, []);
  useEffect(() => {
    if (!session) return setIsAdmin(null);
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) return setIsAdmin(false);
      const { data: ok } = await supabase.rpc("has_role", { _user_id: data.user.id, _role: "admin" });
      setIsAdmin(Boolean(ok));
    });
  }, [session]);
  return (
    <section className="page-container">
      <div className="page-heading">
        <span className="eyebrow">ÁREA ADMINISTRATIVA</span>
        <h1>O cuidado começa aqui.</h1>
        <p>Edite produtos, preços e fotos. As mudanças aparecem na loja na hora.</p>
      </div>
      {!session ? (
        <SignIn />
      ) : isAdmin === null ? (
        <p>Verificando acesso...</p>
      ) : !isAdmin ? (
        <div className="admin-notice">
          <LockKeyhole />
          <div>
            <h3>Conta sem permissão de administração</h3>
            <p>Entrou como {session.user.email}. Peça a liberação do acesso para esta conta.</p>
            <Button variant="outline" onClick={() => supabase.auth.signOut()}>Sair</Button>
          </div>
        </div>
      ) : (
        <ProductEditor email={session.user.email ?? ""} />
      )}
    </section>
  );
}

function SignIn() {
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  return (
    <form
      className="admin-login"
      onSubmit={async (e) => {
        e.preventDefault();
        setMsg("");
        if (mode === "in") {
          const { error } = await supabase.auth.signInWithPassword({ email, password });
          if (error) setMsg("E-mail ou senha incorretos, ou e-mail ainda não confirmado.");
        } else {
          const { error } = await supabase.auth.signUp({
            email,
            password,
            options: { emailRedirectTo: `${window.location.origin}/admin` },
          });
          setMsg(error ? error.message : "Conta criada. Confirme pelo link enviado ao seu e-mail.");
        }
      }}
    >
      <h2>{mode === "in" ? "Entrar" : "Criar conta"}</h2>
      <label>E-mail<input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>
      <label>Senha<input type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} /></label>
      <Button type="submit">{mode === "in" ? "Entrar" : "Criar conta"}</Button>
      <Button type="button" variant="link" onClick={() => setMode(mode === "in" ? "up" : "in")}>
        {mode === "in" ? "Primeiro acesso? Criar conta" : "Já tenho conta"}
      </Button>
      {msg && <p role="status">{msg}</p>}
    </form>
  );
}

type Row = Product & { visible: boolean };

function ProductEditor({ email }: { email: string }) {
  const { reloadProducts } = useShop();
  const [rows, setRows] = useState<Row[]>([]);
  const [status, setStatus] = useState("");
  const load = async () => {
    const { data } = await supabase.from("products").select("*").order("sort_order");
    setRows(
      (data ?? []).map((r) => ({
        id: r.id, name: r.name, label: r.label, category: r.category, image: r.image,
        price: r.price === null ? null : Number(r.price), samplePrice: Number(r.sample_price),
        stock: r.stock, code: r.code, demo: r.demo, visible: r.visible,
      })),
    );
  };
  useEffect(() => { load(); }, []);
  const done = (text: string) => { setStatus(text); reloadProducts(); load(); };
  const add = async () => {
    const { error } = await supabase.from("products").insert({
      name: "Nova peça", label: "Nova peça", category: "Brincos", sort_order: rows.length + 1, visible: false,
    });
    done(error ? "Não foi possível criar a peça." : "Peça criada (oculta até você ativar).");
  };
  return (
    <div className="admin-editor">
      <div className="admin-editor-bar">
        <span>Conectada como {email}</span>
        <Button onClick={add}><Plus /> Nova peça</Button>
        <Button variant="ghost" onClick={() => supabase.auth.signOut()}><LogOut /> Sair</Button>
      </div>
      {status && <p role="status" className="admin-status">{status}</p>}
      {rows.map((r) => <ProductForm key={r.id} row={r} onDone={done} />)}
    </div>
  );
}

function ProductForm({ row, onDone }: { row: Row; onDone: (msg: string) => void }) {
  const [f, setF] = useState(row);
  const [busy, setBusy] = useState(false);
  const set = <K extends keyof Row>(k: K, v: Row[K]) => setF((o) => ({ ...o, [k]: v }));
  const num = (v: string) => (v === "" ? null : Number(v));
  const save = async () => {
    setBusy(true);
    const { error } = await supabase.from("products").update({
      name: f.name, label: f.label, category: f.category, image: f.image,
      price: f.price, sample_price: f.samplePrice, stock: f.stock, code: f.code || null,
      demo: f.demo, visible: f.visible, updated_at: new Date().toISOString(),
    }).eq("id", f.id);
    setBusy(false);
    onDone(error ? `Erro ao salvar ${f.label}.` : `${f.label} salvo.`);
  };
  const upload = async (file: File) => {
    setBusy(true);
    const path = `${f.id}/${Date.now()}-${file.name.replace(/[^\w.-]/g, "")}`;
    const up = await supabase.storage.from("product-images").upload(path, file);
    const signed = up.error ? null : await supabase.storage.from("product-images").createSignedUrl(path, 60 * 60 * 24 * 365 * 10);
    setBusy(false);
    if (!signed?.data) return onDone("Não foi possível enviar a foto.");
    set("image", signed.data.signedUrl);
    onDone("Foto enviada. Clique em Salvar para aplicar.");
  };
  return (
    <form className="admin-product" onSubmit={(e) => { e.preventDefault(); save(); }}>
      <div className="admin-photo">
        {f.image ? <img src={f.image} alt={f.label} /> : <span>Sem foto</span>}
        <label className="admin-upload">
          <Upload size={16} /> Trocar foto
          <input type="file" accept="image/*" hidden onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
        </label>
      </div>
      <div className="admin-fields-grid">
        <label>Nome na vitrine<input required value={f.label} onChange={(e) => set("label", e.target.value)} /></label>
        <label>Nome completo<input required value={f.name} onChange={(e) => set("name", e.target.value)} /></label>
        <label>Categoria
          <select value={f.category} onChange={(e) => set("category", e.target.value)}>
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label>Código<input value={f.code ?? ""} onChange={(e) => set("code", e.target.value)} /></label>
        <label>Preço (R$)<input type="number" step="0.01" min="0" value={f.price ?? ""} onChange={(e) => set("price", num(e.target.value))} /></label>
        <label>Preço de exemplo (R$)<input type="number" step="0.01" min="0" value={f.samplePrice} onChange={(e) => set("samplePrice", Number(e.target.value))} /></label>
        <label>Estoque<input type="number" min="0" value={f.stock ?? ""} onChange={(e) => set("stock", num(e.target.value))} /></label>
        <label className="admin-check"><input type="checkbox" checked={!f.demo} onChange={(e) => set("demo", !e.target.checked)} /> Liberar para venda</label>
        <label className="admin-check"><input type="checkbox" checked={f.visible} onChange={(e) => set("visible", e.target.checked)} /> Mostrar na loja</label>
      </div>
      <div className="admin-actions">
        <Button type="submit" disabled={busy}>Salvar</Button>
        <Button type="button" variant="ghost" disabled={busy} aria-label={`Apagar ${f.label}`}
          onClick={async () => {
            if (!confirm(`Apagar ${f.label}?`)) return;
            const { error } = await supabase.from("products").delete().eq("id", f.id);
            onDone(error ? "Não foi possível apagar." : "Peça apagada.");
          }}>
          <Trash2 />
        </Button>
      </div>
    </form>
  );
}

export { fetchProducts };
