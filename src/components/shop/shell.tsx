import { Link, useLocation } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
  Instagram,
  ArrowUpRight,
  MessageCircle,
  Navigation,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png.asset.json";
import { contactUrl } from "@/lib/catalog";
import { wazeUrl, googleMapsUrl } from "@/lib/store-location";
import { useShop } from "./store";
export function ShopShell({ children }: { children: ReactNode }) {
  const [menu, setMenu] = useState(false);
  const location = useLocation();
  const home = location.pathname === "/";
  const { bag, favorites } = useShop();
  return (
    <div className={home ? "storefront storefront-home" : "storefront"}>
      <div className="announcement">
        Pequenos detalhes. Grandes sentimentos.{" "}
        <a href="https://www.instagram.com/semijoiasalinereimer/" target="_blank" rel="noreferrer">
          <Instagram size={12} /> @semijoiasalinereimer
        </a>
      </div>
      <header className="shop-header">
        <div className="header-inner">
          <Button
            variant="ghost"
            size="icon"
            className="mobile-menu"
            aria-label={menu ? "Fechar menu" : "Abrir menu"}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </Button>
          <Link to="/" className="brand">
            <img src={logo.url} alt="Aline Reimer Semijoias" />
          </Link>
          <nav className="desktop-nav" aria-label="Navegação principal">
            <Link to="/" activeProps={{ className: "active" }} activeOptions={{ exact: true }}>
              Início
            </Link>
            <Link to="/semijoias">Semijoias</Link>
            <Link to="/carteiras">Carteiras</Link>
            <Link to="/presentes">Presentes</Link>
            <Link to="/nossa-loja">Nossa loja</Link>
          </nav>
          <div className="header-actions">
            <Button variant="ghost" size="icon" asChild>
              <Link to="/busca" aria-label="Buscar peças">
                <Search />
              </Link>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <Link to="/favoritos" aria-label="Favoritos">
                <Heart />
                {favorites.length > 0 && <span className="count">{favorites.length}</span>}
              </Link>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <Link to="/sacola" aria-label="Sacola">
                <ShoppingBag />
                {bag.length > 0 && (
                  <span className="count">{bag.reduce((n, i) => n + i.quantity, 0)}</span>
                )}
              </Link>
            </Button>
          </div>
        </div>
        <div className="header-visit" aria-label="Visite e avalie a loja">
          <Button variant="ghost" size="sm" asChild>
            <a href={wazeUrl} target="_blank" rel="noreferrer">
              <Navigation /> Como chegar · Waze
            </a>
          </Button>
          <span className="header-visit-divider" aria-hidden="true" />
          <Button variant="ghost" size="sm" asChild>
            <a href={googleMapsUrl} target="_blank" rel="noreferrer" title="Encontrar a loja e suas avaliações no Google">
              <Star /> Loja no Google
            </a>
          </Button>
        </div>
        {menu && (
          <nav className="mobile-nav" aria-label="Menu celular">
            {[
              { to: "/", label: "Início" },
              { to: "/semijoias", label: "Semijoias" },
              { to: "/carteiras", label: "Carteiras" },
              { to: "/presentes", label: "Presentes" },
              { to: "/nossa-loja", label: "Nossa loja" },
            ].map((item) => (
              <Link key={item.to} to={item.to} onClick={() => setMenu(false)}>
                {item.label}
                <ArrowUpRight size={16} />
              </Link>
            ))}
          </nav>
        )}
      </header>
      <main>{children}</main>
      <footer className="shop-footer">
        <div className="footer-top">
          <div className="footer-brand">
            <img src={logo.url} alt="Aline Reimer Semijoias" />
            <p>Sua essência em cada detalhe.</p>
          </div>
          <div className="footer-column">
            <h3>Descubra</h3>
            <Link to="/semijoias">Semijoias</Link>
            <Link to="/carteiras">Carteiras</Link>
            <Link to="/presentes">Presentes</Link>
            <Link to="/monte-seu-look">Monte seu look</Link>
          </div>
          <div className="footer-column">
            <h3>Estamos por perto</h3>
            <Link to="/nossa-loja">Nossa loja</Link>
            <a href={contactUrl} target="_blank" rel="noreferrer">
              WhatsApp <ArrowUpRight size={13} />
            </a>
            <a
              href="https://www.instagram.com/semijoiasalinereimer/"
              target="_blank"
              rel="noreferrer"
            >
              <Instagram size={14} /> Instagram
            </a>
          </div>
          <div className="footer-column">
            <h3>Informações</h3>
            <Link to="/privacidade">Privacidade</Link>
            <Link to="/trocas">Trocas e devoluções</Link>
            <Link to="/entregas">Entregas</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Aline Reimer Semijoias</span>
          <span>Vitrine demonstrativa · cadastro oficial em preparação</span>
          <Link to="/admin">Área administrativa</Link>
        </div>
      </footer>
      <Button asChild className="whatsapp-float" size="icon">
        <a href={contactUrl} aria-label="Conversar pelo WhatsApp" target="_blank" rel="noreferrer">
          <MessageCircle />
        </a>
      </Button>
    </div>
  );
}
