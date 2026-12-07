import type { Product } from "./catalog";
import conjuntoClaro from "@/assets/colecoes/conjunto-claro.webp.asset.json";
import colarCorrente from "@/assets/colecoes/colar-corrente.webp.asset.json";
import colarPingenteAzul from "@/assets/colecoes/colar-pingente-azul.webp.asset.json";
import conjuntoNeutro from "@/assets/colecoes/conjunto-neutro.webp.asset.json";
import colarPingentes from "@/assets/colecoes/colar-pingentes.webp.asset.json";
import colaresEmCamadas from "@/assets/colecoes/colares-em-camadas.webp.asset.json";
import colarComPulseiras from "@/assets/colecoes/colar-com-pulseiras.webp.asset.json";
import composicaoCoral from "@/assets/colecoes/composicao-coral.webp.asset.json";
import colarCoracao from "@/assets/colecoes/colar-coracao.webp.asset.json";
import composicaoTurquesa from "@/assets/colecoes/composicao-turquesa.webp.asset.json";
import semijoiasMarinhas from "@/assets/colecoes/semijoias-marinhas.webp.asset.json";
import colaresConchas from "@/assets/colecoes/colares-conchas.webp.asset.json";
import pulseirasContas from "@/assets/colecoes/pulseiras-contas.webp.asset.json";
import pulseirasRiviera from "@/assets/colecoes/pulseiras-riviera.webp.asset.json";
import brochesAquaticos from "@/assets/colecoes/broches-aquaticos.webp.asset.json";
import clutchesColoridas from "@/assets/colecoes/clutches-coloridas.webp.asset.json";
import clutchesFlores from "@/assets/colecoes/clutches-flores.webp.asset.json";
import clutchesMostruario from "@/assets/colecoes/clutches-mostruario.webp.asset.json";
import clutchesGeometricas from "@/assets/colecoes/clutches-geometricas.webp.asset.json";
import clutchesPlissadas from "@/assets/colecoes/clutches-plissadas.webp.asset.json";
import clutchesPerolas from "@/assets/colecoes/clutches-perolas.webp.asset.json";
import clutchesRigidas from "@/assets/colecoes/clutches-rigidas.webp.asset.json";

type Look = { image: { url: string }; label: string; alt: string; category: string; categories: string[] };

const looks: Look[] = [
  { image: conjuntoClaro, label: "Conjunto Claro", alt: "Composição de colar, brincos e pulseiras em expositor claro", category: "Conjuntos", categories: ["Conjuntos", "Colares", "Brincos", "Pulseiras"] },
  { image: colarCorrente, label: "Colar Elos", alt: "Colar de elos e brincos em expositores claros", category: "Colares", categories: ["Colares", "Brincos"] },
  { image: colarPingenteAzul, label: "Colar Pingente Azul", alt: "Colares em camadas com pingente azul e brincos", category: "Colares", categories: ["Colares", "Conjuntos", "Brincos"] },
  { image: conjuntoNeutro, label: "Conjunto Neutro", alt: "Composição de colar, brincos e pulseiras em tons neutros", category: "Conjuntos", categories: ["Conjuntos", "Colares", "Brincos", "Pulseiras"] },
  { image: colarPingentes, label: "Colar Pingentes", alt: "Colar com pingentes e brincos em expositores claros", category: "Colares", categories: ["Colares", "Brincos"] },
  { image: colaresEmCamadas, label: "Colares em Camadas", alt: "Colares em camadas e brincos em expositores claros", category: "Colares", categories: ["Colares", "Brincos"] },
  { image: colarComPulseiras, label: "Colar e Pulseiras", alt: "Colar com pingente e pulseiras em expositores claros", category: "Pulseiras", categories: ["Colares", "Pulseiras"] },
  { image: composicaoCoral, label: "Composição Coral", alt: "Composição de colares em tons coral, pulseiras e brincos", category: "Conjuntos", categories: ["Conjuntos", "Colares", "Pulseiras", "Brincos"] },
  { image: colarCoracao, label: "Colar Coração", alt: "Colares em camadas com pingente de coração e brincos", category: "Colares", categories: ["Colares", "Brincos"] },
  { image: composicaoTurquesa, label: "Composição Turquesa", alt: "Composição de colares turquesa, pulseiras e brincos", category: "Conjuntos", categories: ["Conjuntos", "Colares", "Pulseiras", "Brincos"] },
  { image: semijoiasMarinhas, label: "Coleção Marinha", alt: "Colares, pulseiras de contas e brincos com temática do mar", category: "Conjuntos", categories: ["Conjuntos", "Colares", "Brincos", "Pulseiras"] },
  { image: colaresConchas, label: "Colares Conchas", alt: "Colares de miçangas e brincos de concha em busto branco", category: "Colares", categories: ["Colares", "Brincos"] },
  { image: pulseirasContas, label: "Pulseiras Contas", alt: "Pulseiras de contas coloridas com pingentes dourados", category: "Pulseiras", categories: ["Pulseiras"] },
  { image: pulseirasRiviera, label: "Pulseiras Riviera", alt: "Pulseiras cravejadas com pedras coloridas", category: "Pulseiras", categories: ["Pulseiras"] },
  { image: brochesAquaticos, label: "Broches Mar", alt: "Broches cravejados com motivos do mar", category: "Broches", categories: ["Broches"] },
  { image: clutchesColoridas, label: "Carteira Color", alt: "Carteiras de festa em cores vibrantes", category: "Carteiras", categories: ["Carteiras"] },
  { image: clutchesFlores, label: "Carteira Flores", alt: "Carteiras de festa revestidas de flores em relevo", category: "Carteiras", categories: ["Carteiras"] },
  { image: clutchesMostruario, label: "Carteira Festa", alt: "Coleção de carteiras de festa em várias cores e texturas", category: "Carteiras", categories: ["Carteiras"] },
  { image: clutchesGeometricas, label: "Carteira Acetinada", alt: "Carteiras rígidas com acabamento acetinado e fechos dourados", category: "Carteiras", categories: ["Carteiras"] },
  { image: clutchesPlissadas, label: "Carteira Estruturada", alt: "Carteiras estruturadas em cores variadas", category: "Carteiras", categories: ["Carteiras"] },
  { image: clutchesPerolas, label: "Carteira Pérolas", alt: "Carteiras metalizadas e bordadas com pérolas sobre base de mármore", category: "Carteiras", categories: ["Carteiras"] },
  { image: clutchesRigidas, label: "Carteira Clássica", alt: "Carteiras rígidas pretas e redondas cintilantes sobre base de mármore", category: "Carteiras", categories: ["Carteiras"] },
];

export type LookProduct = Product & { alt: string; categories: string[] };

/** Photo pieces ready to request: no price shown, value confirmed on WhatsApp. */
export const lookbookProducts: LookProduct[] = looks.map((l, i) => {
  const n = String(i + 1).padStart(2, "0");
  return {
    id: `look-${n}`,
    name: l.label,
    label: l.label,
    category: l.category,
    categories: l.categories,
    alt: l.alt,
    image: l.image.url,
    price: null,
    samplePrice: 0,
    stock: 10,
    code: `AR-${n}`,
    demo: false,
    consult: true,
  };
});
