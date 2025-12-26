import React, { useState } from 'react';
import styled from 'styled-components';
import { FiShoppingCart, FiUser, FiMenu, FiX, FiChevronDown } from 'react-icons/fi';

const HeaderWrapper = styled.header`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  padding: ${({ theme }) => theme.spacing.lg} 0;
`;

const Container = styled.div`
  max-width: ${({ theme }) => theme.container.maxWidth};
  margin: 0 auto;
  padding: ${({ theme }) => theme.container.padding};
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Logo = styled.a`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: ${({ theme }) => theme.fontSizes['2xl']};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  color: ${({ theme }) => theme.colors.white};
  cursor: pointer;
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing['2xl']};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    position: fixed;
    top: 0;
    right: ${({ $isOpen }) => ($isOpen ? '0' : '-100%')};
    width: 280px;
    height: 100vh;
    background: ${({ theme }) => theme.colors.dark};
    flex-direction: column;
    justify-content: flex-start;
    padding-top: ${({ theme }) => theme.spacing['4xl']};
    gap: ${({ theme }) => theme.spacing.xl};
    transition: right ${({ theme }) => theme.transitions.normal};
    box-shadow: ${({ $isOpen }) => ($isOpen ? '-5px 0 20px rgba(0,0,0,0.3)' : 'none')};
  }
`;

const NavLink = styled.a`
  font-size: ${({ theme }) => theme.fontSizes.base};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  color: ${({ theme }) => theme.colors.white};
  opacity: 0.9;
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
  transition: opacity ${({ theme }) => theme.transitions.fast};

  &:hover {
    opacity: 1;
  }
`;

const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.lg};
`;

const IconButton = styled.button`
  background: transparent;
  color: ${({ theme }) => theme.colors.white};
  font-size: ${({ theme }) => theme.fontSizes.xl};
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  transition: opacity ${({ theme }) => theme.transitions.fast};

  &:hover {
    opacity: 0.8;
  }
`;

const CartBadge = styled.span`
  position: absolute;
  top: -8px;
  right: -8px;
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.white};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  width: 18px;
  height: 18px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  display: flex;
  align-items: center;
  justify-content: center;
`;

const MenuButton = styled.button`
  display: none;
  background: transparent;
  color: ${({ theme }) => theme.colors.white};
  font-size: ${({ theme }) => theme.fontSizes['2xl']};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

const CloseButton = styled.button`
  display: none;
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: transparent;
  color: ${({ theme }) => theme.colors.white};
  font-size: ${({ theme }) => theme.fontSizes['2xl']};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    display: flex;
  }
`;

const Overlay = styled.div`
  display: none;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    display: ${({ $isOpen }) => ($isOpen ? 'block' : 'none')};
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 99;
  }
`;

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <Overlay $isOpen={isMenuOpen} onClick={() => setIsMenuOpen(false)} />
      <HeaderWrapper>
        <Container>
          <Logo href="#">Panto</Logo>

          <Nav $isOpen={isMenuOpen}>
            <CloseButton onClick={() => setIsMenuOpen(false)}>
              <FiX />
            </CloseButton>
            <NavLink href="#">
              Furniture <FiChevronDown />
            </NavLink>
            <NavLink href="#">Shop</NavLink>
            <NavLink href="#">About Us</NavLink>
            <NavLink href="#">Contact</NavLink>
          </Nav>

          <RightSection>
            <IconButton aria-label="User account">
              <FiUser />
            </IconButton>
            <IconButton aria-label="Shopping cart">
              <FiShoppingCart />
              <CartBadge>2</CartBadge>
            </IconButton>
            <MenuButton onClick={() => setIsMenuOpen(true)} aria-label="Open menu">
              <FiMenu />
            </MenuButton>
          </RightSection>
        </Container>
      </HeaderWrapper>
    </>
  );
};

export default Header;
