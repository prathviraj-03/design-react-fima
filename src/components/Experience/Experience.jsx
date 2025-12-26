import React from 'react';
import styled from 'styled-components';
import { FiArrowRight } from 'react-icons/fi';

const Section = styled.section`
  padding: ${({ theme }) => theme.spacing['4xl']} 0;
  background: ${({ theme }) => theme.colors.white};
`;

const Container = styled.div`
  max-width: ${({ theme }) => theme.container.maxWidth};
  margin: 0 auto;
  padding: ${({ theme }) => theme.container.padding};
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing['4xl']};
  align-items: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing['2xl']};
  }
`;

const ImageWrapper = styled.div`
  position: relative;
`;

const ExperienceImage = styled.div`
  width: 100%;
  aspect-ratio: 4/3;
  background: url('/assets/experience.jpg') center/cover no-repeat;
  background-color: ${({ theme }) => theme.colors.lightGray};
  border-radius: ${({ theme }) => theme.borderRadius['2xl']};
`;

const Content = styled.div`
  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    text-align: center;
  }
`;

const Label = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  color: ${({ theme }) => theme.colors.primary};
  text-transform: uppercase;
  letter-spacing: 2px;
`;

const Title = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes['4xl']};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin: ${({ theme }) => theme.spacing.md} 0 ${({ theme }) => theme.spacing.xl};
  line-height: 1.2;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    font-size: ${({ theme }) => theme.fontSizes['3xl']};
  }
`;

const Description = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.base};
  color: ${({ theme }) => theme.colors.text.secondary};
  line-height: 1.8;
  margin-bottom: ${({ theme }) => theme.spacing['2xl']};
  max-width: 500px;

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    margin: 0 auto ${({ theme }) => theme.spacing['2xl']};
  }
`;

const MoreLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  font-size: ${({ theme }) => theme.fontSizes.base};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  color: ${({ theme }) => theme.colors.primary};
  transition: gap ${({ theme }) => theme.transitions.fast};

  &:hover {
    gap: ${({ theme }) => theme.spacing.md};
  }
`;

const Experience = () => {
  return (
    <Section>
      <Container>
        <ImageWrapper>
          <ExperienceImage />
        </ImageWrapper>
        <Content>
          <Label>Experiences</Label>
          <Title>
            We Provide You The
            Best Experience
          </Title>
          <Description>
            You don't have to worry about the result because all of these
            interiors are made by people who are professionals in their fields
            with an elegant and luxurious style and with premium quality
            materials.
          </Description>
          <MoreLink href="#">
            More Info <FiArrowRight />
          </MoreLink>
        </Content>
      </Container>
    </Section>
  );
};

export default Experience;
