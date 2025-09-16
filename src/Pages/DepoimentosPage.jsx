import {} from "react";
import Depoimentos from "../Components/Depoimentos";
import imgEstrelinhas from "../assets/estrelinhas-avaliacao.png";
import Localizacao from "../Components/Localizacao";

export default function DepoimentosPage() {
  const clientes = [
    {
      nome: "Mariana Souza",
      comentario:
        "Os brigadeiros são simplesmente perfeitos, derretem na boca! Vou comprar sempre.",
      data: "Jun 2025",
    },
    {
      nome: "Carlos Henrique",
      comentario:
        "Amei a pizza de brownie, combinação incrível de sabores. Entrega super rápida!",
      data: "set 2025",
    },
    {
      nome: "Fernanda Lima",
      comentario:
        "Qualidade impecável, tanto nos doces quanto no atendimento. Recomendo demais!",
      data: "ago 2025",
    },
    {
      nome: "João Pedro",
      comentario:
        "Nunca tinha experimentado algo tão criativo quanto a pizza brownie. Nota 10!",
      data: "set 2025",
    },
    {
      nome: "Ana Clara",
      comentario:
        "Atendimento excelente e os doces chegaram fresquinhos. Meus convidados amaram!",
      data: "set 2025",
    },
    {
      nome: "Ricardo Martins",
      comentario:
        "Os brigadeiros gourmet são viciantes e a apresentação é impecável. Super indico!",
      data: "set 2025",
    },
  ];

  return (
    <>
      <Depoimentos
        clientes={clientes}
        starSrc={imgEstrelinhas}
        titulo="O que nossos clientes dizem sobre a loja"
        subtitulo="Clientes satisfeitos, momentos inesquecíveis"
      />
      <Localizacao />
    </>
  );
}
