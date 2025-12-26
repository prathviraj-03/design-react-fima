import React from 'react';
import styled from 'styled-components';
import { FiFacebook, FiTwitter, FiInstagram } from 'react-icons/fi';

const FooterWrapper = styled.footer`
  background: ${({ theme }) => theme.colors.secondary};
  padding: ${({ theme }) => theme.spacing['4xl']} 0 ${({ theme }) => theme.spacing.xl};
`;

const Container = styled.div`
  max-width: ${({ theme }) => theme.container.maxWidth};
  margin: 0 auto;
  padding: ${({ theme }) => theme.container.padding};
`;

const TopSection = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: ${({ theme }) => theme.spacing['3xl']};
  margin-bottom: ${({ theme }) => theme.spacing['3xl']};

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: repeat(2, 1fr);
    gap: ${({ theme }) => theme.spacing['2xl']};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const BrandSection = styled.div``;

const Logo = styled.h3`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: ${({ theme }) => theme.fontSizes['2xl']};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  color: ${({ theme }) => theme.colors.white};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const BrandDescription = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.text.muted};
  line-height: 1.7;
  max-width: 280px;
`;

const LinkSection = styled.div``;

const LinkTitle = styled.h4`
  font-size: ${({ theme }) => theme.fontSizes.base};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const LinkList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
`;

const LinkItem = styled.li`
  a {
    font-size: ${({ theme }) => theme.fontSizes.sm};
    color: ${({ theme }) => theme.colors.text.muted};
    transition: color ${({ theme }) => theme.transitions.fast};

    &:hover {
      color: ${({ theme }) => theme.colors.white};
    }
  }
`;

const SocialSection = styled.div``;

const SocialTitle = styled.h4`
  font-size: ${({ theme }) => theme.fontSizes.base};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const SocialLinks = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
`;

const SocialLink = styled.a`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.text.muted};
  transition: color ${({ theme }) => theme.transitions.fast};

  svg {
    font-size: ${({ theme }) => theme.fontSizes.lg};
  }

  &:hover {
    color: ${({ theme }) => theme.colors.white};
  }
`;

const BottomSection = styled.div`
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: ${({ theme }) => theme.spacing.xl};
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.md};

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    flex-direction: column;
    text-align: center;
  }
`;

const Copyright = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.text.muted};
`;

const LegalLinks = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.xl};

  a {
    font-size: ${({ theme }) => theme.fontSizes.sm};
    color: ${({ theme }) => theme.colors.text.muted};
    transition: color ${({ theme }) => theme.transitions.fast};

    &:hover {
      color: ${({ theme }) => theme.colors.white};
    }
  }
`;

const Footer = () => {
  return (
    <FooterWrapper>
      <Container>
        <TopSection>
          <BrandSection>
            <Logo>Panto</Logo>
            <BrandDescription>
              The advantage of hiring a workspace with us is that gives you comfortable service and all-around facilities.
            </BrandDescription>
          </BrandSection>

          <LinkSection>
            <LinkTitle>Services</LinkTitle>
            <LinkList>
              <LinkItem><a href="#">Email Marketing</a></LinkItem>
              <LinkItem><a href="#">Campaigns</a></LinkItem>
              <LinkItem><a href="#">Branding</a></LinkItem>
            </LinkList>
          </LinkSection>

          <LinkSection>
            <LinkTitle>Furniture</LinkTitle>
            <LinkList>
              <LinkItem><a href="#">Beds</a></LinkItem>
              <LinkItem><a href="#">Chair</a></LinkItem>
              <LinkItem><a href="#">All</a></LinkItem>
            </LinkList>
          </LinkSection>

          <SocialSection>
            <SocialTitle>Follow Us</SocialTitle>
            <SocialLinks>
              <SocialLink href="#">
                <FiFacebook /> Facebook
              </SocialLink>
              <SocialLink href="#">
                <FiTwitter /> Twitter
              </SocialLink>
              <SocialLink href="#">
                <FiInstagram /> Instagram
              </SocialLink>
            </SocialLinks>
          </SocialSection>
        </TopSection>

        <BottomSection>
          <Copyright>Copyright © 2023</Copyright>
          <LegalLinks>
            <a href="#">Terms & Conditions</a>
            <a href="#">Privacy Policy</a>
          </LegalLinks>
        </BottomSection>
      </Container>
    </FooterWrapper>
  );
};

export default Footer;
