import {} from "react";
import {
  DescricaoPizza,
  ImagensDescricao,
  TituloDescricao,
} from "../Styles/styled";
import imgBrigadeiro from "../assets/brigadeiros.jpg";
import imgPizzaBrow from "../assets/pizza-bombom.jpg";

const Descricao = () => {
  return (
    <>
      <ImagensDescricao>
        <img src={imgBrigadeiro} alt="imagem brigadeiros gourmet" />
        <p>
          Delicadeza em cada detalhe: nossos brigadeiros gourmet unem sabor e
          sofisticação para transformar qualquer momento em especial.
        </p>
      </ImagensDescricao>

      <DescricaoPizza>
        <p>
          Brownie Pizza a união perfeita entre o brownie macio e a pizza
          criativa: uma explosão de sabores que surpreende em cada pedaço.
        </p>
        <img src={imgPizzaBrow} alt="imagem pizza brownie" />
      </DescricaoPizza>

      <TituloDescricao>
        <h2>
          {" "}
          Brigadeiros que derretem na boca e Brownie Pizza na medida certa de
          sabor. Escolha o seu favorito{" "}
        </h2>
      </TituloDescricao>
    </>
  );
};

export default Descricao;
