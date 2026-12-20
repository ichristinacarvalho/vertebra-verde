import styled from "styled-components";

export const HeroContainer = styled.section`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 64px;
  max-width: 1280px;
  margin: 0 auto;
  padding: 64px 40px 72px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);

  @media (max-width: 850px) {
    flex-direction: column;
    padding: 40px 24px 48px;
    gap: 32px;
  }
`;

export const HeroImg = styled.img`
  width: 55%;
  max-width: 680px;
  height: 460px;
  object-fit: cover;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.35);

  @media (max-width: 850px) {
    width: 100%;
    max-width: 100%;
    height: 300px;
  }
`;

export const TextoContainer = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 20px;
  color: #f7f8f5;
`;

export const TagHero = styled.span`
  background-color: rgba(25, 135, 84, 0.2);
  color: #7ee2b8;
  border: 1px solid rgba(126, 226, 184, 0.3);
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.8px;
  text-transform: uppercase;
`;

export const TituloHero = styled.h1`
  font-size: 3rem;
  line-height: 1.12;
  font-weight: 700;
  letter-spacing: -0.5px;
  color: #ffffff;
  margin: 0;

  @media (max-width: 850px) {
    font-size: 2.1rem;
  }
`;

export const TextoHero = styled.p`
  font-size: 1.08rem;
  line-height: 1.65;
  color: #cddbd1;
  margin: 0 0 8px 0;
  max-width: 480px;
`;

export const BotaoHero = styled.a`
  display: inline-block;
  text-align: center;
  text-decoration: none;
  background-color: #198754;
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 8px;
  padding: 14px 32px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  box-shadow: 0 6px 20px rgba(25, 135, 84, 0.3);
  transition: background-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    background-color: #157347;
    transform: translateY(-2px);
    box-shadow: 0 10px 24px rgba(25, 135, 84, 0.45);
  }
`;
