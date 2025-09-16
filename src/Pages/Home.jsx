import {} from "react";
import Logo from "../Components/logo";
import { ContainerProdutos, HeaderCarrinho } from "../Styles/styled";
import { useCarrinho } from "../Context/CarrinhoContext";
import { Link } from "react-router-dom";
import Descricao from "../Components/descricao";
import DepoimentosPage from "./DepoimentosPage";
import WhatsAppButton from "../Components/WhatsappButton";



const produtosDisponivel =[
    {
    id: 1, 
    nome:"Brigadeiros Gourmet",
    imagem:"/img1.jpg",
    avaliacoes:"/estrelinhas-avaliacao.png",
    preco: 59.99,
    descricao:"caixa com 16 brigadeiros gourmet"
   },
   {
    id: 2, 
    nome:"Brigadeiros Gourmet",
    imagem:"/img7.jpg",
    avaliacoes:"/estrelinhas-avaliacao.png",
    preco: 79.99,
    descricao:"caixa com 20 brigadeiros gourmet"
   },
   {
    id: 3, 
    nome:"Brigadeiros Gourmet",
    imagem:"/img8.jpg",
    avaliacoes:"/estrelinhas-avaliacao.png",
    preco: 29.99,
    descricao:"caixa com 12 brigadeiros gourmet"
   },
 {
    id: 4, 
    nome:"Brigadeiros Gourmet",
    imagem:"/img9.jpg",
    avaliacoes:"/estrelinhas-avaliacao.png",
    preco: 59.99,
    descricao:"caixa com 16 brigadeiros gourmet"
   },
   {
    id: 5, 
    nome:"Pão de mel",
    imagem:"/pao-de-mel.jpg",
    avaliacoes:"/estrelinhas-avaliacao.png",
    preco: 59.99,
    descricao:"caixa com 20 pão de mel"
   },
    {
    id: 6, 
    nome:"brownie pizza",
    imagem:"/pizza-choco.jpg",
    avaliacoes:"/estrelinhas-avaliacao.png",
    preco: 79.99,
    descricao:"caixa brownie pizza "
   },
     {
    id: 7, 
    nome:"brownie pizza",
    imagem:"/pizza-bombom.jpg",
    avaliacoes:"/estrelinhas-avaliacao.png",
    preco: 79.99,
    descricao:"caixa brownie pizza "
   },
     {
    id: 8, 
    nome:"brownie pizza",
    imagem:"/pizza-chocolate.jpg",
    avaliacoes:"/estrelinhas-avaliacao.png",
    preco: 79.99,
    descricao:"caixa brownie pizza "
   },
     {
    id: 9, 
    nome:"brownie pizza",
    imagem:"/pizza-brow.jpg",
    avaliacoes:"/estrelinhas-avaliacao.png",
    preco: 79.99,
    descricao:"caixa brownie pizza "
   },
     {
    id: 10, 
    nome:"brownie pizza",
    imagem:"/pizza-chocolate-mm.jpg",
    avaliacoes:"/estrelinhas-avaliacao.png",
    preco: 79.99,
    descricao:"caixa brownie pizza "
   },
        {
    id: 11, 
    nome:"brownie pizza",
    imagem:"/pizza-kit.jpg",
    avaliacoes:"/estrelinhas-avaliacao.png",
    preco: 79.99,
    descricao:"caixa brownie pizza "
   },
   {
    id: 12, 
    nome:"brownie pizza",
    imagem:"/pizza-mm.jpg",
    avaliacoes:"/estrelinhas-avaliacao.png",
    preco: 79.99,
    descricao:"caixa brownie pizza "
   },







]



const Home = () => {
    const {adicionarAoCarrinho} = useCarrinho()
    return (  
        <>
      <HeaderCarrinho>
             <Link to="/carrinho" className="botao-carrinho">
          <button>🛒 Carrinho</button>
        </Link>
      </HeaderCarrinho>
        <Logo/>
        <Descricao/>
        <ContainerProdutos>
            {
                produtosDisponivel.map((produto)=>(
                  <div key={produto.id} className="produtos">
                      <h2> {produto.nome}  </h2>
                      <img src={produto.imagem} alt={produto.nome}/>
                      <img src={produto.avaliacoes} alt={produto.nome} className="avaliacoes"/>
                      <p> {produto.preco}  </p>
                      <p> {produto.descricao}  </p>
                      <button onClick={() => adicionarAoCarrinho(produto)}>Adicionar ao Carrinho</button>
                  </div>
                ))
            }
        </ContainerProdutos>

        <DepoimentosPage/>

       <WhatsAppButton/>
        </>
    );
}
 
export default Home;