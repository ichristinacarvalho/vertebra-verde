import styled from "styled-components";

export const HeaderContainer = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  width: 100%;
  box-sizing: border-box;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 40px;
  background-color: rgba(15, 28, 21, 0.85);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);

  @media (max-width: 600px) {
    padding: 16px 24px;
  }
`;

export const Logo = styled.a`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.45rem;
  font-weight: 700;
  letter-spacing: -0.5px;
  color: #f4f7f4;
  text-decoration: none;
  transition: opacity 0.2s ease;

  &::before {
    content: "";
    display: inline-block;
    width: 12px;
    height: 12px;
    background-color: #198754;
    border-radius: 50% 0 50% 0;
    box-shadow: 0 0 10px rgba(25, 135, 84, 0.6);
  }

  &:hover {
    opacity: 0.9;
  }
`;

export const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 32px;

  @media (max-width: 600px) {
    gap: 18px;
  }
`;

export const NavLink = styled.a`
  position: relative;
  color: #cddbd1;
  text-decoration: none;
  font-size: 0.95rem;
  font-weight: 500;
  letter-spacing: 0.3px;
  padding: 4px 0;
  transition: color 0.2s ease;

  &::after {
    content: "";
    position: absolute;
    left: 0;
    bottom: 0;
    width: 0%;
    height: 2px;
    background-color: #7ee2b8;
    border-radius: 2px;
    transition: width 0.25s ease;
  }

  &:hover {
    color: #ffffff;

    &::after {
      width: 100%;
    }
  }
`;
