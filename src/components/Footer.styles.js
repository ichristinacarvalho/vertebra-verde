import styled from "styled-components";

export const FooterContainer = styled.footer`
  width: 100%;
  box-sizing: border-box;
  background-color: #0b1610; /* Um tom mais escuro que o fundo da página */
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  color: #cddbd1;
  margin-top: 40px;
`;

export const FooterContent = styled.div`
  max-width: 1140px;
  margin: 0 auto;
  padding: 56px 40px 40px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 48px;

  @media (max-width: 768px) {
    flex-direction: column;
    padding: 40px 24px 32px;
    gap: 32px;
  }
`;

export const ColunaMarca = styled.div`
  max-width: 420px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

export const MarcaLogo = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 1.35rem;
  font-weight: 700;
  letter-spacing: -0.5px;
  color: #f4f7f4;
  text-decoration: none;

  &::before {
    content: "";
    display: inline-block;
    width: 11px;
    height: 11px;
    background-color: #198754;
    border-radius: 50% 0 50% 0;
    box-shadow: 0 0 10px rgba(25, 135, 84, 0.6);
  }
`;

export const MarcaDescricao = styled.p`
  font-size: 0.95rem;
  line-height: 1.6;
  color: #9eb3a6;
  margin: 0;
`;

export const ColunaContato = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

export const ColunaTitulo = styled.h3`
  font-size: 1rem;
  font-weight: 600;
  color: #f4f7f4;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  margin: 0;
`;

export const InfoLista = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const InfoItem = styled.li`
  font-size: 0.92rem;
  color: #9eb3a6;
  line-height: 1.5;
`;

export const InfoLink = styled.a`
  color: #7ee2b8;
  text-decoration: none;
  transition: color 0.2s ease, text-decoration 0.2s ease;

  &:hover {
    color: #ffffff;
    text-decoration: underline;
  }
`;

export const FooterBottom = styled.div`
  max-width: 1140px;
  margin: 0 auto;
  padding: 20px 40px 28px;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  text-align: center;
  font-size: 0.85rem;
  color: #798f82;

  @media (max-width: 768px) {
    padding: 20px 24px 24px;
  }
`;
