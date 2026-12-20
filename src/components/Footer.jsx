import {
    FooterContainer,
    FooterContent,
    ColunaMarca,
    MarcaLogo,
    MarcaDescricao,
    ColunaContato,
    ColunaTitulo,
    InfoLista,
    InfoItem,
    InfoLink,
    FooterBottom,
} from "./Footer.styles";

function Footer() {
    return (
        <FooterContainer id="contato">
            <FooterContent>
                <ColunaMarca>
                    <MarcaLogo href="#">Vértebra Verde</MarcaLogo>
                    <MarcaDescricao>
                        Botânica de coleção & plantas raras. Espécies aclimatadas em estufa
                        com cuidado individual para colecionadores exigentes.
                    </MarcaDescricao>
                </ColunaMarca>

                <ColunaContato>
                    <ColunaTitulo>Contato & Atendimento</ColunaTitulo>
                    <InfoLista>
                        <InfoItem>
                            E-mail:{" "}
                            <InfoLink href="mailto:contato@vertebraverde.com.br">
                                contato@vertebraverde.com.br
                            </InfoLink>
                        </InfoItem>
                        <InfoItem>
                            Instagram:{" "}
                            <InfoLink
                                href="https://instagram.com"
                                target="_blank"
                                rel="noreferrer"
                            >
                                @vertebraverde.botanica
                            </InfoLink>
                        </InfoItem>
                        <InfoItem>
                            Seg a Sex, das 9h às 18h · Envios para todo o Brasil
                        </InfoItem>
                    </InfoLista>
                </ColunaContato>
            </FooterContent>

            <FooterBottom>
                © 2026 Vértebra Verde · Desenvolvido com React & Styled Components.
            </FooterBottom>
        </FooterContainer>
    );
}

export default Footer;
