import styled from "styled-components";

export const LogoTipo = styled.div`
  display: flex;
  justify-content: center;
`;
export const ContainerProdutos = styled.div`
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  padding: 10px;

  .produtos {
    margin: 10px;
    padding: 10px;
    width: 300px;
    text-align: center;
    border: 1px solid #eee;
    border-radius: 12px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  }

  img {
    width: 100%;
    height: 300px;
    object-fit: cover;
    border-radius: 20px;
  }

  .avaliacoes {
    width: 100px;
    height: auto;
    margin: 5px auto;
    display: block;
  }

  button {
    margin: 10px;
    border-style: none;
    padding: 10px 12px;
    background-color: deeppink;
    color: #ffffff;
    border-radius: 12px;
  }

 @media (max-width: 432px){
    display: flex;
    justify-content: center;
 }

 
`;

export const CarrinhoContainer = styled.div`
  max-width: 800px;
  margin: 40px auto;
  padding: 20px;

  border-radius: 10px;
  box-shadow: 0px 0px 10px #ccc;
`;

export const ProdutoCard = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 20px;
  gap: 20px;
  padding: 15px;
  border-radius: 8px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
`;

export const ImagemProduto = styled.img`
  width: 100px;
  height: auto;
  border-radius: 8px;
  object-fit: contain;
`;

export const Informacoes = styled.div`
  flex: 1;
`;

export const Nome = styled.h3`
  font-size: 18px;
  margin: 0 0 5px;
`;

export const Preco = styled.p`
  font-weight: bold;
  color: #2d8f60;
`;

export const Quantidade = styled.p`
  margin-top: 5px;
`;

export const Acoes = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
`;

export const Botao = styled.button`
  background: #2d8f60;
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;

  &:hover {
    background: #246d4a;
  }
`;

export const Total = styled.h2`
  text-align: right;
  color: #333;
  margin-top: 30px;
`;

export const BotaoRemover = styled(Botao)`
  background: #e74c3c;

  &:hover {
    background: #c0392b;
  }
`;

export const HeaderCarrinho = styled.header`
  display: flex;
  justify-content: end;

  button {
    border-style: none;
    color: #ffffff;
    background-color: deeppink;
    padding: 10px;
    border-radius: 20px;
    font-size: 20px;
  }
`;

export const ImagensDescricao = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

  img {
    width: 400px;
    border-radius: 20px;
  }

  p {
    max-width: 600px;
    text-align: center;
    font-size: 40px;
    font-family: "Great Vibes", cursive;
    font-weight: 400;
    font-style: normal;
  }

  @media (max-width: 432px){
     img{
        width: 200px;
     }

     p{
       font-size: 30px;
     }
  }
`;

export const DescricaoPizza = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

  img {
    width: 400px;
    border-radius: 40px;
  }

  p {
    max-width: 600px;
    text-align: center;
    font-size: 40px;
    font-family: "Great Vibes", cursive;
    font-weight: 400;
    font-style: normal;
  }

  @media (max-width: 432px){
     img{
        width: 200px;
     }

     p{
       margin: 10px;
       font-size: 30px;
     }
  }
`;

export const TituloDescricao = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

  h2 {
    margin: 20px;
    font-size: 40px;
    max-width: 600px;
    text-align: center;
    font-family: "Great Vibes", cursive;
  font-weight: 400;
  font-style: normal;
  }
`;


