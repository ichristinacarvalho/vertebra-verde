import {
    EstufaSection,
    EstufaContainer,
    EstufaHeader,
    EstufaTitulo,
    EstufaSubtitulo,
    EstufaGrid,
    DiferencialCard,
    IconeWrapper,
    DiferencialTitulo,
    DiferencialTexto,
} from "./Estufa.styles";

function Estufa() {
    return (
        <EstufaSection id="estufa">
            <EstufaContainer>
                <EstufaHeader>
                    <EstufaTitulo>Nossa Estufa & Cuidados</EstufaTitulo>
                    <EstufaSubtitulo>
                        Da aclimatação controlada até a entrega segura na sua casa
                    </EstufaSubtitulo>
                </EstufaHeader>

                <EstufaGrid>
                    {/* Bloco 1 */}
                    <DiferencialCard>
                        <IconeWrapper>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                                <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                            </svg>
                        </IconeWrapper>
                        <DiferencialTitulo>Aclimatadas em estufa</DiferencialTitulo>
                        <DiferencialTexto>
                            Cada muda passa por adaptação rigorosa antes do envio.
                        </DiferencialTexto>
                    </DiferencialCard>

                    {/* Bloco 2 */}
                    <DiferencialCard>
                        <IconeWrapper>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                <path d="m9 12 2 2 4-4" />
                            </svg>
                        </IconeWrapper>
                        <DiferencialTitulo>Embalagem protegida</DiferencialTitulo>
                        <DiferencialTexto>
                            Proteção térmica e substrato firme para viagens seguras.
                        </DiferencialTexto>
                    </DiferencialCard>

                    {/* Bloco 3 */}
                    <DiferencialCard>
                        <IconeWrapper>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 2v2" />
                                <path d="m4.93 4.93 1.41 1.41" />
                                <path d="M20 12h2" />
                                <path d="m19.07 4.93-1.41 1.41" />
                                <path d="M15.947 12.65a4 4 0 0 0-5.925-4.128" />
                                <path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z" />
                            </svg>
                        </IconeWrapper>
                        <DiferencialTitulo>Guia de cultivo</DiferencialTitulo>
                        <DiferencialTexto>
                            Ficha de luz, rega e umidade enviada junto com a planta.
                        </DiferencialTexto>
                    </DiferencialCard>
                </EstufaGrid>
            </EstufaContainer>
        </EstufaSection>
    );
}

export default Estufa;