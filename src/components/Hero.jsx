import estufaHero from '../assets/hero.jpeg';
import { HeroContainer, HeroImg, TextoContainer, TagHero, TituloHero, TextoHero, BotaoHero } from "./Hero.styles"

function Hero() {
    return (
        <HeroContainer>
            <HeroImg src={estufaHero} alt="Estufa Vértebra Verde" />

            <TextoContainer>
                <TagHero>Curadoria Botânica · Lote Limitado</TagHero>
                <TituloHero>Espécies raras para quem coleciona vida.</TituloHero>
                <TextoHero>Plantas tropicais singulares, aclimatadas em estufa e preparadas individualmente para chegar íntegras até você.</TextoHero>
                <BotaoHero href="#catalogo">Ver catálogo</BotaoHero>
            </TextoContainer>
        </HeroContainer>
    )
}

export default Hero;