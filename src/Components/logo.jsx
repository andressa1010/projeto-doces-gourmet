import {} from "react"
import { LogoTipo } from "../Styles/styled";
import imgLogo from "../assets/logo.png"

const Logo = () => {
    return ( 
        <>
        <LogoTipo>
            <img src={imgLogo} className="imagem logo encanto gourmet"/>
        </LogoTipo>
        </>
     );
}
 
export default Logo;