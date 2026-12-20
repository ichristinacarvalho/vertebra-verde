import styled from "styled-components";

/* --- CONTAINER DA SEÇÃO E GRID (3 -> 2 -> 1 COLUNAS) --- */

export const CatalogoContainer = styled.section`
  max-width: 1140px;
  margin: 0 auto;
  padding: 64px 40px 80px;
  scroll-margin-top: 80px;

  @media (max-width: 600px) {
    padding: 48px 24px 64px;
  }
`;

export const CabecalhoSecao = styled.div`
  text-align: center;
  margin-bottom: 48px;
`;

export const Titulo = styled.h2`
  color: #ffffff;
  font-size: 2.2rem;
  font-weight: 700;
  margin: 0 0 8px 0;
`;

export const Subtitulo = styled.p`
  color: #cddbd1;
  font-size: 1.05rem;
  margin: 0;
`;

export const GridProdutos = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* 3 colunas no Desktop */
  gap: 28px;
  justify-items: center;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, 1fr); /* 2 colunas no Tablet */
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr; /* 1 coluna no Celular */
  }
`;

/* --- CARD INDIVIDUAL --- */

export const Card = styled.article`
  display: flex;
  flex-direction: column;
  gap: 12px;
  text-align: left;
  background: #ffffff;
  border: 1px solid #e2e6df;
  border-radius: 16px;
  width: 100%;
  max-width: 340px;
  box-sizing: border-box;
  padding: 20px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  transition: transform 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 16px 32px rgba(0, 0, 0, 0.3);
  }
`;

export const Imagem = styled.img`
  width: 100%;
  height: 220px;
  object-fit: cover;
  border-radius: 10px;
`;

export const Tag = styled.span`
  background: #e9f2ec;
  color: #198754;
  font-weight: 600;
  border-radius: 999px;
  padding: 4px 12px;
  align-self: flex-start;
  font-size: 0.75rem;
  letter-spacing: 0.3px;
`;

export const NomeCard = styled.h3`
  color: #1f2923;
  font-size: 1.2rem;
  font-weight: 700;
  line-height: 1.3;
  margin: 0;
`;

export const Descricao = styled.p`
  color: #5c6660;
  font-size: 0.92rem;
  line-height: 1.5;
  margin: 0;
`;

export const Preco = styled.p`
  color: #1f2923;
  font-size: 1.25rem;
  font-weight: 700;
  margin: 4px 0 0 0;
`;

export const Botao = styled.button`
  background: ${(props) => (props.$adicionado ? "#198754" : "#6c757d")};
  color: #ffffff;
  border: none;
  border-radius: 8px;
  width: 100%;
  padding: 13px;
  margin-top: auto; /* Mantém todos os botões alinhados na mesma base */
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.15s ease;

  &:hover {
    filter: brightness(1.06);
  }

  &:active {
    transform: scale(0.98);
  }
`;
