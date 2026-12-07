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
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png.asset.json";
import { contactUrl } from "@/lib/catalog";
import { wazeUrl, googleMapsUrl } from "@/lib/store-location";
import { useShop } from "./store";
function GoogleLogo() {
  return (
    <svg className="google-logo" viewBox="0 0 24 24" aria-hidden="true">
      <path className="google-blue" d="M21.35 12.2c0-.7-.06-1.4-.18-2.07H12v3.92h5.24a4.48 4.48 0 0 1-1.94 2.94v2.44h3.14c1.84-1.69 2.91-4.19 2.91-7.23Z" />
      <path className="google-green" d="M12 21.5c2.63 0 4.83-.87 6.44-2.36l-3.14-2.44c-.87.58-1.98.93-3.3.93-2.54 0-4.69-1.71-5.46-4.02H3.3v2.52A9.72 9.72 0 0 0 12 21.5Z" />
      <path className="google-yellow" d="M6.54 13.61a5.84 5.84 0 0 1 0-3.73V7.36H3.3a9.73 9.73 0 0 0 0 8.77l3.24-2.52Z" />
      <path className="google-red" d="M12 6.37c1.43 0 2.71.49 3.72 1.46l2.79-2.79A9.35 9.35 0 0 0 12 2.5a9.72 9.72 0 0 0-8.7 5.36l3.24 2.52c.77-2.31 2.92-4.01 5.46-4.01Z" />
    </svg>
  );
}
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
        <div className="header-visit" aria-label="Localização e avaliações">
          <Button variant="ghost" size="sm" asChild>
            <a href={wazeUrl} target="_blank" rel="noreferrer">
              <MapPin /> Como chegar
            </a>
          </Button>
          <span className="header-visit-divider" aria-hidden="true" />
          <Button variant="ghost" size="sm" asChild>
            <a href={googleMapsUrl} target="_blank" rel="noreferrer" title="Encontrar a loja e suas avaliações no Google">
              <GoogleLogo /> Avaliações no Google
            </a>
          </Button>
        </div>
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
