import { HeaderContainer, Logo, Nav, NavLink } from "./Header.styles";

function Header(){
    return(
        <HeaderContainer>
            <Logo href="#">Vértebra Verde</Logo>

            <Nav>
                <NavLink href="#estufa">Estufa</NavLink>
                <NavLink href="#catalogo">Catálogo</NavLink>
                <NavLink href="#contato">Contato</NavLink>
            </Nav>
            </HeaderContainer>
    )
}

export default Header;