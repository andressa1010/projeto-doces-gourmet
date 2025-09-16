import { FaWhatsapp } from "react-icons/fa";
import styled from "styled-components";

const DivButton = styled.div`
display: flex;
justify-content: end;


`

const BotaoFinalizar = styled.a`
  display: inline-block;
  margin-top: 20px;
  padding: 12px 20px;
  background-color: #25d366;
  color: white;
  font-size: 18px;
  font-weight: bold;
  text-decoration: none;
  border-radius: 8px;
  text-align: center;
  transition: 0.3s;
  cursor: pointer;

  &:hover {
    background-color: #1ebe57;
    transform: scale(1.05);
  }
`;

export default function BotaoWhatsApp() {
  const numero = "5511986414262";
  const mensagem = encodeURIComponent("Olá, gostaria de finalizar minha compra!");
  const linkWhatsApp = `https://wa.me/${numero}?text=${mensagem}`;

  return (
    <>
    <DivButton>
       <BotaoFinalizar href={linkWhatsApp} target="_blank" rel="noopener noreferrer">
      Finalizar Compra pelo WhatsApp   <FaWhatsapp />
    </BotaoFinalizar>
    </DivButton>
    
    </>
  );
}
