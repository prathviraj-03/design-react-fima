import React from 'react';
import styled from 'styled-components';
import { FiSearch } from 'react-icons/fi';

const HeroWrapper = styled.section`
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.secondary} 0%, ${({ theme }) => theme.colors.dark} 100%);
  min-height: 100vh;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    min-height: auto;
    padding: ${({ theme }) => theme.spacing['5xl']} 0 ${({ theme }) => theme.spacing['3xl']};
  }
`;

const Container = styled.div`
  max-width: ${({ theme }) => theme.container.maxWidth};
  margin: 0 auto;
  padding: ${({ theme }) => theme.container.padding};
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing['3xl']};
  align-items: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
    text-align: center;
  }
`;

const Content = styled.div`
  z-index: 2;
`;

const Title = styled.h1`
  font-size: clamp(2.5rem, 5vw, ${({ theme }) => theme.fontSizes['6xl']});
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  color: ${({ theme }) => theme.colors.white};
  line-height: 1.1;
  margin-bottom: ${({ theme }) => theme.spacing.lg};

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    font-size: ${({ theme }) => theme.fontSizes['4xl']};
  }
`;

const Subtitle = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  color: ${({ theme }) => theme.colors.text.muted};
  margin-bottom: ${({ theme }) => theme.spacing['2xl']};
  max-width: 450px;

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    margin: 0 auto ${({ theme }) => theme.spacing['2xl']};
  }
`;

const SearchBox = styled.div`
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.1);
  border-radius: ${({ theme }) => theme.borderRadius.pill};
  padding: ${({ theme }) => theme.spacing.sm};
  max-width: 400px;

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    margin: 0 auto;
  }
`;

const SearchInput = styled.input`
  flex: 1;
  background: transparent;
  border: none;
  color: ${({ theme }) => theme.colors.white};
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};
  font-size: ${({ theme }) => theme.fontSizes.base};

  &::placeholder {
    color: ${({ theme }) => theme.colors.text.muted};
  }
`;

const SearchButton = styled.button`
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.white};
  width: 48px;
  height: 48px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${({ theme }) => theme.fontSizes.xl};
  transition: background ${({ theme }) => theme.transitions.fast};

  &:hover {
    background: ${({ theme }) => theme.colors.primaryDark};
  }
`;

const Indicators = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.sm};
  margin-top: ${({ theme }) => theme.spacing.xl};

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    justify-content: center;
  }
`;

const Indicator = styled.span`
  width: 12px;
  height: 12px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background: ${({ $active, theme }) => ($active ? theme.colors.primary : theme.colors.mediumGray)};
  cursor: pointer;
  transition: background ${({ theme }) => theme.transitions.fast};
`;

const ImageWrapper = styled.div`
  position: relative;

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    display: flex;
    justify-content: center;
  }
`;

const HeroImage = styled.div`
  position: relative;
  width: 100%;
  max-width: 600px;
  aspect-ratio: 4/3;
  border-radius: ${({ theme }) => theme.borderRadius['2xl']};
  overflow: hidden;
  background: url('/assets/hero-sofa.jpg') center/cover no-repeat;
  background-color: ${({ theme }) => theme.colors.darkGray};

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    max-width: 500px;
  }
`;

const SlideNav = styled.div`
  position: absolute;
  right: -20px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    right: 10px;
  }
`;

const SlideIndicator = styled.span`
  width: 8px;
  height: 8px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background: ${({ $active, theme }) => ($active ? theme.colors.white : 'rgba(255,255,255,0.3)')};
`;

const Hero = () => {
  return (
    <HeroWrapper>
      <Container>
        <Content>
          <Title>
            Make Your Interior More
            Minimalistic & Modern
          </Title>
          <Subtitle>
            Turn your room with panto into a lot more minimalist
            and modern with ease and speed
          </Subtitle>
          <SearchBox>
            <SearchInput type="text" placeholder="Search furniture" />
            <SearchButton aria-label="Search">
              <FiSearch />
            </SearchButton>
          </SearchBox>
          <Indicators>
            <Indicator $active />
            <Indicator />
            <Indicator />
          </Indicators>
        </Content>

        <ImageWrapper>
          <HeroImage />
          <SlideNav>
            <SlideIndicator $active />
            <SlideIndicator />
            <SlideIndicator />
          </SlideNav>
        </ImageWrapper>
      </Container>
    </HeroWrapper>
  );
};

export default Hero;
