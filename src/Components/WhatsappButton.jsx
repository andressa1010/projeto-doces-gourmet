import { FaWhatsapp } from "react-icons/fa";
import styled from "styled-components";

const BotaoDiv = styled.div`
display: flex;
justify-content: end;

`
    

const BotaoWhatsApp = styled.a`
  background-color: #25d366;
  color: white;
  border-radius: 50%;
  padding: 15px;
  font-size: 40px;
  box-shadow: 0px 4px 10px rgba(0,0,0,0.2);
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    background-color: #1ebe57;
    transform: scale(1.1);
  }
`;

export default function WhatsAppButton() {
  return (
    <>
    
    <BotaoDiv>
         <BotaoWhatsApp
      href="https://wa.me/5511986414262"
      target="_blank"
      rel="noopener noreferrer"
    >
      <FaWhatsapp />
    </BotaoWhatsApp>
    </BotaoDiv>
    </>
  );
}
