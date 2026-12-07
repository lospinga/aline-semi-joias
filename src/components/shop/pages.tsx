import { useServerFn } from "@tanstack/react-start";
import { recommendGifts, type GiftAdvice } from "@/lib/gift-advisor.functions";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Heart,
  ShoppingBag,
  ArrowRight,
  Minus,
  Plus,
  Trash2,
  Gift,
  MessageCircle,
  Instagram,
  MapPin,
  Clock,
  LockKeyhole,
  X,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { products, canPurchase, contactUrl, money, bagTotal, orderMessage } from "@/lib/catalog";
import shopImage from "@/assets/loja.jpg.asset.json";
import { useShop } from "./store";
import { ProductGrid } from "./catalog";
export function ProductPage({ id }: { id: string }) {
  const p = products.find((p) => p.id === id);
  const shop = useShop();
  const [zoom, setZoom] = useState(false);
  if (!p)
    return (
      <section className="page-container empty-state">
        <h1>Peça não encontrada</h1>
        <Button asChild>
          <Link to="/semijoias">Voltar à coleção</Link>
        </Button>
      </section>
    );
  return (
    <section className="page-container">
      <div className="breadcrumb">
        <Link to="/">Início</Link> /{" "}
        <Link to={p.category === "Carteiras" ? "/carteiras" : "/semijoias"}>{p.category}</Link> /
        Prévia
      </div>
      <div className="product-detail">
        <Button
          variant="ghost"
          className="detail-photo"
          onClick={() => setZoom(true)}
          aria-label="Ampliar imagem"
        >
          <img src={p.image} alt={p.name} />
        </Button>
        <div className="detail-copy">
          <span className="eyebrow">{p.category} · IMAGEM REAL DA LOJA</span>
          <h1>{p.name}</h1>
          <p className="detail-price">{p.price === null ? "Preço a confirmar" : money(p.price)}</p>
          <p>
            Uma prévia das peças presentes no vídeo Aline Reimer Semijoias. A foto mostra a
            exposição real da loja, não uma fotografia individual de produto.
          </p>
          <div className="detail-facts">
            <p>
              Código <span>A confirmar</span>
            </p>
            <p>
              Estoque <span>A confirmar</span>
            </p>
            <p>
              Materiais e acabamento <span>A confirmar</span>
            </p>
          </div>
          <Button size="lg" disabled={!canPurchase(p)} onClick={() => shop.add(p.id)}>
            <ShoppingBag />
            {canPurchase(p) ? "Adicionar à sacola" : "Aguardando cadastro oficial"}
          </Button>
          <Button variant="outline" size="lg" onClick={() => shop.toggleFavorite(p.id)}>
            <Heart fill={shop.favorites.includes(p.id) ? "currentColor" : "none"} />
            {shop.favorites.includes(p.id) ? "Salvo nos favoritos" : "Salvar nos favoritos"}
          </Button>
          <a href={contactUrl} target="_blank" rel="noreferrer" className="editorial-link">
            <MessageCircle size={16} /> Tirar uma dúvida pelo WhatsApp
          </a>
          <p className="small-note">
            Nome de referência provisório. Compra indisponível até confirmação de preço, código e
            estoque.
          </p>
        </div>
      </div>
      <div className="section-heading">
        <h2>Outras descobertas</h2>
      </div>
      <ProductGrid items={products.filter((x) => x.id !== id)} />
      {zoom && (
        <div
          className="zoom-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Imagem ampliada"
          onClick={() => setZoom(false)}
        >
          <Button
            variant="secondary"
            size="icon"
            aria-label="Fechar imagem"
            onClick={() => setZoom(false)}
          >
            <X />
          </Button>
          <img src={p.image} alt={p.name} />
        </div>
      )}
    </section>
  );
}
export function BagPage() {
  const { bag, quantity } = useShop();
  const message = orderMessage(bag);
  return (
    <section className="page-container">
      <div className="page-heading">
        <span className="eyebrow">SUAS ESCOLHAS</span>
        <h1>Sua sacola</h1>
      </div>
      {bag.length === 0 ? (
        <div className="empty-state">
          <ShoppingBag />
          <h2>Seu próximo detalhe está por aqui.</h2>
          <p>Sua sacola ainda está vazia. As prévias aguardam cadastro oficial para compra.</p>
          <Button size="lg" asChild>
            <Link to="/semijoias">
              Explorar coleção <ArrowRight />
            </Link>
          </Button>
        </div>
      ) : (
        <div className="bag-layout">
          <div>
            {bag.map((item) => {
              const p = products.find((p) => p.id === item.id);
              if (!p) return null;
              return (
                <div className="bag-row" key={p.id}>
                  <img src={p.image} alt={p.name} />
                  <div>
                    <h3>{p.name}</h3>
                    <p>
                      {p.code} · {money(p.price ?? 0)}
                    </p>
                    <div className="quantity">
                      <Button
                        variant="outline"
                        size="icon"
                        aria-label="Diminuir quantidade"
                        onClick={() => quantity(p.id, item.quantity - 1)}
                      >
                        <Minus />
                      </Button>
                      <span>{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        aria-label="Aumentar quantidade"
                        onClick={() => quantity(p.id, item.quantity + 1)}
                      >
                        <Plus />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label="Remover peça"
                        onClick={() => quantity(p.id, 0)}
                      >
                        <Trash2 />
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <aside className="bag-summary">
            <h2>Resumo</h2>
            <p>
              Subtotal <strong>{money(bagTotal(bag))}</strong>
            </p>
            <p>Entrega e pagamento a combinar com a loja.</p>
            {message && (
              <Button size="lg" asChild>
                <a
                  href={`${contactUrl}?text=${encodeURIComponent(message)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Solicitar pelo WhatsApp <MessageCircle />
                </a>
              </Button>
            )}
            <p className="small-note">
              Esta é uma solicitação de disponibilidade, não uma confirmação de pedido ou pagamento.
            </p>
          </aside>
        </div>
      )}
    </section>
  );
}
export function GiftsPage({ look = false }: { look?: boolean }) {
  const [occasion, setOccasion] = useState("");
  const [style, setStyle] = useState("");
  const [budget, setBudget] = useState("");
  const [result, setResult] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const shop = useShop();
  const available = products.filter(canPurchase);
  const picks = available.filter((p) => selected.includes(p.id));
  return (
    <section className="page-container">
      <div className="page-heading">
        <span className="eyebrow">
          {look ? "COMBINAÇÕES QUE SÃO SUAS" : "CARINHO EM CADA ESCOLHA"}
        </span>
        <h1>{look ? "Monte seu look." : "Um presente, muitos sentimentos."}</h1>
        <p>
          {look ? "Combine seus detalhes favoritos." : "Para quem você quer tornar o dia especial?"}
        </p>
      </div>
      {look ? (
        <>
          <div className="category-tabs">
            {["Brincos", "Colares", "Pulseiras", "Carteiras"].map((c) => (
              <Button
                key={c}
                variant={selected.includes(c) ? "default" : "outline"}
                disabled={!available.some((p) => p.category === c)}
                onClick={() =>
                  setSelected((old) => (old.includes(c) ? old.filter((x) => x !== c) : [...old, c]))
                }
              >
                {c}
              </Button>
            ))}
          </div>
          <ProductGrid items={available} />
          <div className="look-total">
            Total {money(picks.reduce((n, p) => n + (p.price ?? 0), 0))}
            <Button
              disabled={picks.length === 0}
              onClick={() => picks.forEach((p) => shop.add(p.id))}
            >
              Adicionar combinação à sacola
            </Button>
          </div>
          <p className="catalog-notice">
            As combinações estarão disponíveis após confirmação dos preços e estoques.
          </p>
        </>
      ) : (
        <div className="gift-guide">
          <Gift size={30} />
          <h2>Encontre o presente ideal</h2>
          <GiftAdvisor />
        </div>
      )}
      <div className="section-heading">
        <h2>Inspire-se nas nossas coleções</h2>
      </div>
      <ProductGrid />
    </section>
  );
}
export function StorePage() {
  return (
    <section className="page-container">
      <div className="store-story">
        <img
          src={shopImage.url}
          alt="A loja física Aline Reimer, com vitrines e decoração de Natal"
        />
        <div>
          <span className="eyebrow">ALINE REIMER SEMIJOIAS</span>
          <h1>Uma experiência que vai além do brilho.</h1>
          <p>
            Um convite para descobrir semijoias e acessórios, com a atenção que cada detalhe merece.
          </p>
          <div className="store-info">
            <p>
              <MapPin size={18} /> Endereço da loja a confirmar
            </p>
            <p>
              <Clock size={18} /> Horários de atendimento a confirmar
            </p>
            <a href={contactUrl} target="_blank" rel="noreferrer">
              <MessageCircle size={18} /> (16) 98834-9154
            </a>
          </div>
          <Button asChild size="lg">
            <a href={contactUrl} target="_blank" rel="noreferrer">
              Fale com a nossa equipe <ArrowRight />
            </a>
          </Button>
          <a
            className="editorial-link"
            href="https://www.instagram.com/semijoiasalinereimer/"
            target="_blank"
            rel="noreferrer"
          >
            <Instagram size={18} /> @semijoiasalinereimer
          </a>
        </div>
      </div>
    </section>
  );
}
export function PolicyPage({ kind }: { kind: "privacidade" | "trocas" | "entregas" }) {
  const title = {
    privacidade: "Privacidade",
    trocas: "Trocas e devoluções",
    entregas: "Entregas e retirada",
  }[kind];
  return (
    <section className="page-container policy-page">
      <span className="eyebrow">INFORMAÇÕES DA LOJA</span>
      <h1>{title}</h1>
      <p className="catalog-notice">
        Documento em preparação. As condições oficiais ainda precisam ser confirmadas pela
        proprietária.
      </p>
      <h2>
        {kind === "privacidade" ? "Seus dados, com cuidado." : "Vamos conversar sobre sua compra."}
      </h2>
      <p>
        {kind === "privacidade"
          ? "Esta vitrine guarda favoritos e sacola apenas neste navegador. Não há ferramentas de publicidade ou análise ativadas. Ao abrir o WhatsApp ou Instagram, aplicam-se as políticas desses serviços."
          : "Prazos, custos, cobertura de entrega, retirada e condições de troca ainda não foram publicados. Consulte a loja antes de solicitar uma compra."}
      </p>
      <Button variant="outline" asChild>
        <a href={contactUrl} target="_blank" rel="noreferrer">
          Consultar a loja <MessageCircle />
        </a>
      </Button>
    </section>
  );
}
export function AdminPage() {
  const [tab, setTab] = useState("Produtos");
  return (
    <section className="page-container">
      <div className="page-heading">
        <span className="eyebrow">ÁREA ADMINISTRATIVA</span>
        <h1>O cuidado começa aqui.</h1>
        <p>Estrutura demonstrativa · sem edição ou armazenamento no servidor.</p>
      </div>
      <div className="admin-notice">
        <LockKeyhole />
        <div>
          <h3>Acesso administrativo ainda não ativado</h3>
          <p>
            O cadastro e a edição só serão liberados após configurar Lovable Cloud e acesso
            autorizado.
          </p>
        </div>
      </div>
      <div className="category-tabs">
        {["Produtos", "Categorias", "Campanhas", "Dados da loja"].map((t) => (
          <Button key={t} variant={tab === t ? "default" : "outline"} onClick={() => setTab(t)}>
            {t}
          </Button>
        ))}
      </div>
      {tab === "Produtos" ? (
        <div className="admin-table">
          <div className="admin-table-row">
            <strong>Referência</strong>
            <strong>Preço</strong>
            <strong>Estoque</strong>
            <strong>Situação</strong>
          </div>
          {products.map((p) => (
            <div className="admin-table-row" key={p.id}>
              <span>{p.name}</span>
              <span>A confirmar</span>
              <span>A confirmar</span>
              <span>Prévia · não comprável</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="admin-fields">
          <h2>{tab}</h2>
          {(tab === "Categorias"
            ? ["Brincos", "Colares", "Conjuntos", "Carteiras"]
            : tab === "Campanhas"
              ? [
                  "Natal · Neste Natal, presenteie com brilho.",
                  "Banner, período e faixas de preço: a configurar",
                ]
              : [
                  "WhatsApp: (16) 98834-9154",
                  "Instagram: @semijoiasalinereimer",
                  "Endereço e horários: a confirmar",
                ]
          ).map((x) => (
            <p key={x}>{x}</p>
          ))}
        </div>
      )}
      <p className="small-note">
        Nenhuma credencial, informação privada ou alteração administrativa está disponível nesta
        demonstração.
      </p>
    </section>
  );
}

function GiftAdvisor() {
  const [occasion, setOccasion] = useState("");
  const [budget, setBudget] = useState("");
  const [preferences, setPreferences] = useState("");
  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState<GiftAdvice | null>(null);
  const ask = useServerFn(recommendGifts);
  return (
    <>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setLoading(true);
          setAdvice(null);
          try {
            setAdvice(await ask({ data: { occasion, budget: Number(budget), preferences } }));
          } catch {
            setAdvice({ intro: "", picks: [], error: "Não foi possível gerar sugestões agora." });
          } finally {
            setLoading(false);
          }
        }}
      >
        <label>
          Qual é a ocasião?
          <select required value={occasion} onChange={(e) => setOccasion(e.target.value)}>
            <option value="">Escolher ocasião</option>
            <option>Natal</option>
            <option>Aniversário</option>
            <option>Dia das Mães</option>
            <option>Namoro ou casamento</option>
            <option>Um carinho especial</option>
          </select>
        </label>
        <label>
          Qual é seu orçamento?
          <input required type="number" min="1" placeholder="Valor em R$" value={budget} onChange={(e) => setBudget(e.target.value)} />
        </label>
        <label>
          Como é quem vai receber?
          <textarea
            maxLength={600}
            rows={3}
            placeholder="Ex.: estilo delicado, gosta de dourado, usa brincos pequenos"
            value={preferences}
            onChange={(e) => setPreferences(e.target.value)}
          />
        </label>
        <Button size="lg" type="submit" disabled={loading}>
          {loading ? "Escolhendo com carinho..." : "Receber sugestões"} <Sparkles />
        </Button>
      </form>
      {advice && (
        <div className="gift-result" aria-live="polite">
          {advice.error ? <p>{advice.error}</p> : <p>{advice.intro}</p>}
          {advice.picks.map((pick) => {
            const p = products.find((x) => x.id === pick.id);
            return p ? (
              <div key={p.id} className="gift-pick">
                <img src={p.image} alt={p.label} />
                <div>
                  <h3>{p.label} · {money(p.samplePrice)}</h3>
                  <p>{pick.reason}</p>
                  <Link to="/produto/$id" params={{ id: p.id }}>Ver peça</Link>
                </div>
              </div>
            ) : null;
          })}
          <small>Sugestões geradas por IA · valores de exemplo.</small>
        </div>
      )}
    </>
  );
}
