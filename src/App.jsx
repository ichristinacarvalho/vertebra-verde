import { plantas } from './data/plantas';
import CardProduto from './components/CardProduto';
import {
  CatalogoContainer,
  CabecalhoSecao,
  Titulo,
  Subtitulo,
  GridProdutos,
} from './components/CardProduto.styles';
import Header from './components/Header';
import Hero from './components/Hero';
import Footer from './components/Footer';
import Estufa from './components/Estufa';

function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />

        <Estufa />

        <CatalogoContainer id="catalogo">
          <CabecalhoSecao>
            <Titulo>Coleção Atual</Titulo>
            <Subtitulo>Espécies disponíveis nesta temporada</Subtitulo>
          </CabecalhoSecao>

          <GridProdutos>
            {plantas.map((planta) => (
              <CardProduto
                key={planta.id}
                nome={planta.nome}
                descricao={planta.descricao}
                tag={planta.tag}
                preco={planta.preco}
                imagem={planta.imagem}
              />
            ))}
          </GridProdutos>
        </CatalogoContainer>
      </main>

      <Footer />
    </>
  );
}

export default App;