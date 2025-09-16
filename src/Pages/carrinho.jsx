import {
  CarrinhoContainer,
  ProdutoCard,
  ImagemProduto,
  Informacoes,
  Nome,
  Preco,
  Quantidade,
  Acoes,
  Botao,
  BotaoRemover,
  Total,
} from "../Styles/styled";
import { useCarrinho } from "../Context/CarrinhoContext"
import BotaoWhatsApp from "../Components/BotaoWhatsapp";
import BotaoVoltarHome from "../Components/BotaoVoltar";

const Carrinho = () => {
  const {
    carrinho,
    removerDoCarrinho,
    alterarQuantidade,
    valorTotal,
  } = useCarrinho();

  return (
    <>
    <CarrinhoContainer>
      

      {carrinho.length === 0 ? (
        <p>O carrinho está vazio.</p>
      ) : (
        carrinho.map((item) => (
          <ProdutoCard key={item.id}>
            <ImagemProduto src={item.imagem} alt={item.nome} />
            <Informacoes>
              <Nome>{item.nome}</Nome>
              <Preco>R$ {item.preco.toFixed(2)}</Preco>
              <Quantidade>Quantidade: {item.quantidade}</Quantidade>
            </Informacoes>
            <Acoes>
              <Botao onClick={() => alterarQuantidade(item.id, "aumentar")}>+</Botao>
              <Botao onClick={() => alterarQuantidade(item.id, "diminuir")}>-</Botao>
              <BotaoRemover onClick={() => removerDoCarrinho(item.id)}>
                Remover
              </BotaoRemover>
            </Acoes>
          </ProdutoCard>
        ))
      )}

      <Total>Total: R$ {valorTotal.toFixed(2)}</Total>
        <BotaoWhatsApp/>
        <BotaoVoltarHome/>
    </CarrinhoContainer>
  
</>
  );
};

export default Carrinho;
