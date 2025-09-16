import styled from "styled-components";
import { Link } from "react-router-dom";

const BotaoDiv = styled.div`
display: flex;
justify-content: end;


`

const BotaoVoltar = styled(Link)`
  display: inline-block;
  margin-top: 20px;
  padding: 10px 18px;
    background-color: #25d366;
  color: #fff;
  font-size: 16px;
  font-weight: bold;
  text-decoration: none;
  border-radius: 8px;
  text-align: center;
  transition: 0.3s;
  cursor: pointer;

  &:hover {
    background-color: #25d365a7;
    transform: scale(1.05);
  }
`;

export default function BotaoVoltarHome() {
  return (
    <>
    <BotaoDiv>
          <BotaoVoltar to="/">Voltar</BotaoVoltar>
    </BotaoDiv>
   
    </>
  );
}
