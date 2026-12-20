import styled from "styled-components";

export const EstufaSection = styled.section`
  width: 100%;
  box-sizing: border-box;
  scroll-margin-top: 80px;
  background-color: rgba(15, 28, 21, 0.55);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
`;

export const EstufaContainer = styled.div`
  max-width: 1140px;
  margin: 0 auto;
  padding: 56px 40px;

  @media (max-width: 850px) {
    padding: 40px 24px;
  }
`;

export const EstufaHeader = styled.div`
  text-align: center;
  margin-bottom: 36px;
`;

export const EstufaTitulo = styled.h2`
  color: #ffffff;
  font-size: 2rem;
  font-weight: 700;
  margin: 0 0 8px 0;
`;

export const EstufaSubtitulo = styled.p`
  color: #cddbd1;
  font-size: 1.02rem;
  margin: 0;
`;

export const EstufaGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;

  @media (max-width: 850px) {
    grid-template-columns: 1fr;
    gap: 24px;
  }
`;

export const DiferencialCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  padding: 24px;
  border-radius: 12px;
  background-color: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.06);
  transition: border-color 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: rgba(126, 226, 184, 0.25);
    transform: translateY(-2px);
  }
`;

export const IconeWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 10px;
  background-color: rgba(25, 135, 84, 0.2);
  color: #7ee2b8;
  margin-bottom: 4px;
`;

export const DiferencialTitulo = styled.h3`
  color: #f4f7f4;
  font-size: 1.05rem;
  font-weight: 600;
  margin: 0;
`;

export const DiferencialTexto = styled.p`
  color: #9eb3a6;
  font-size: 0.92rem;
  line-height: 1.55;
  margin: 0;
`;
