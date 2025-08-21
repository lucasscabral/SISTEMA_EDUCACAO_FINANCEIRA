import Poupanca from "@/assets/images/investiments/poupanca_imagem.jpg";
import Tesouro from "@/assets/images/investiments/tesouro.jpg";
import Acoes from "@/assets/images/investiments/acoes_imagem.jpg";
import FundosImobiliarios from "@/assets/images/investiments/fundos_imob_imagem.jpg";
import CBD from "@/assets/images/investiments/cdb_imagem.jpg";
import FundosInvestimento from "@/assets/images/investiments/fundos_invest_imagem.jpg";
import Criptomoedas from "@/assets/images/investiments/criptomoeda_imagem.jpg";

export const investimentos = [
  {
    id: 1,
    title: "Ações",
    description: "Descubra mais sobre ações e como investir",
    image: `${Acoes}`,
    route: "/acoes",
  },
  {
    id: 2,
    title: "Poupança",
    description: "Descubra mais sobre poupança e como investir",
    image: `${Poupanca}`,
    route: "/poupanca",
  },
  {
    id: 3,
    title: "Fundos Imobiliários (FIIs)",
    description: "Descubra mais sobre fundos imobiliários e como investir",
    image: `${FundosImobiliarios}`,
    route: "/fiis",
  },
  {
    id: 4,
    title: "Tesouro Direto",
    description: "Descubra mais sobre tesouro direto e como investir",
    image: `${Tesouro}`,
    route: "/tesouro-direto",
  },
  {
    id: 5,
    title: "CDBs",
    description: "Descubra mais sobre CDBs e como investir",
    image: `${CBD}`,
    route: "/cdb",
  },
  {
    id: 6,
    title: "Fundos de Investimento",
    description: "Descubra mais sobre fundos de investimento e como investir",
    image: `${FundosInvestimento}`,
    route: "/fundos",
  },
  {
    id: 7,
    title: "Criptomoedas",
    description: "Descubra mais sobre criptomoedas e como investir",
    image: `${Criptomoedas}`,
    route: "/criptomoedas",
  },
];
