import React, { useState } from 'react';
import styled from 'styled-components';
import { FiPlus, FiChevronLeft, FiChevronRight, FiArrowRight } from 'react-icons/fi';
import { FaStar } from 'react-icons/fa';

const Section = styled.section`
  padding: ${({ theme }) => theme.spacing['4xl']} 0;
  background: ${({ theme }) => theme.colors.background.cream};
`;

const Container = styled.div`
  max-width: ${({ theme }) => theme.container.maxWidth};
  margin: 0 auto;
  padding: ${({ theme }) => theme.container.padding};
`;

const Header = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  margin-bottom: ${({ theme }) => theme.spacing['3xl']};
`;

const Title = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes['3xl']};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing.xl};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    font-size: ${({ theme }) => theme.fontSizes['2xl']};
  }
`;

const Tabs = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.md};
  flex-wrap: wrap;
  justify-content: center;
`;

const Tab = styled.button`
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.lg};
  border-radius: ${({ theme }) => theme.borderRadius.pill};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  background: ${({ $active, theme }) => ($active ? theme.colors.dark : 'transparent')};
  color: ${({ $active, theme }) => ($active ? theme.colors.white : theme.colors.text.secondary)};
  border: 1px solid ${({ $active, theme }) => ($active ? theme.colors.dark : theme.colors.lightGray)};
  transition: all ${({ theme }) => theme.transitions.fast};

  &:hover {
    background: ${({ $active, theme }) => ($active ? theme.colors.dark : theme.colors.lightGray)};
  }
`;

const ProductsWrapper = styled.div`
  position: relative;
`;

const NavigationButton = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 48px;
  height: 48px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background: ${({ theme }) => theme.colors.white};
  box-shadow: ${({ theme }) => theme.shadows.md};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${({ theme }) => theme.fontSizes.xl};
  color: ${({ theme }) => theme.colors.text.primary};
  z-index: 10;
  transition: all ${({ theme }) => theme.transitions.fast};

  &:hover {
    box-shadow: ${({ theme }) => theme.shadows.lg};
  }

  &:first-of-type {
    left: -24px;
  }

  &:last-of-type {
    right: -24px;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    display: none;
  }
`;

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: ${({ theme }) => theme.spacing.xl};

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const ProductCard = styled.div`
  background: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  overflow: hidden;
  transition: transform ${({ theme }) => theme.transitions.normal}, box-shadow ${({ theme }) => theme.transitions.normal};

  &:hover {
    transform: translateY(-5px);
    box-shadow: ${({ theme }) => theme.shadows.card};
  }
`;

const ProductImage = styled.div`
  width: 100%;
  aspect-ratio: 1;
  background: ${({ $bg, theme }) => $bg || theme.colors.lightGray};
  background-image: ${({ $image }) => ($image ? `url(${$image})` : 'none')};
  background-size: cover;
  background-position: center;
`;

const ProductInfo = styled.div`
  padding: ${({ theme }) => theme.spacing.lg};
`;

const ProductCategory = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  color: ${({ theme }) => theme.colors.text.muted};
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const ProductName = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin: ${({ theme }) => theme.spacing.sm} 0;
`;

const Rating = styled.div`
  display: flex;
  gap: 2px;
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const Star = styled(FaStar)`
  color: ${({ $filled, theme }) => ($filled ? theme.colors.star : theme.colors.lightGray)};
  font-size: ${({ theme }) => theme.fontSizes.sm};
`;

const PriceRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Price = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  color: ${({ theme }) => theme.colors.text.primary};
`;

const AddButton = styled.button`
  width: 36px;
  height: 36px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.white};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${({ theme }) => theme.fontSizes.lg};
  transition: background ${({ theme }) => theme.transitions.fast};

  &:hover {
    background: ${({ theme }) => theme.colors.primaryDark};
  }
`;

const ViewAllWrapper = styled.div`
  display: flex;
  justify-content: center;
  margin-top: ${({ theme }) => theme.spacing['3xl']};
`;

const ViewAllLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  font-size: ${({ theme }) => theme.fontSizes.base};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  color: ${({ theme }) => theme.colors.text.primary};
  transition: gap ${({ theme }) => theme.transitions.fast};

  &:hover {
    gap: ${({ theme }) => theme.spacing.md};
  }
`;

const categories = ['Chair', 'Beds', 'Sofa', 'Lamp'];

const products = [
  {
    id: 1,
    name: 'Sakarias Armchair',
    category: 'Chair',
    price: 392,
    rating: 5,
    image: '/assets/chair-1.jpg',
    bg: '#F5F5F5',
  },
  {
    id: 2,
    name: 'Baltsar Chair',
    category: 'Chair',
    price: 299,
    rating: 5,
    image: '/assets/chair-2.jpg',
    bg: '#E8E8E8',
  },
  {
    id: 3,
    name: 'Anjay Chair',
    category: 'Chair',
    price: 519,
    rating: 5,
    image: '/assets/chair-3.jpg',
    bg: '#F0F0F0',
  },
  {
    id: 4,
    name: 'Nyantuy Chair',
    category: 'Chair',
    price: 921,
    rating: 5,
    image: '/assets/chair-4.jpg',
    bg: '#E5E5E5',
  },
];

const BestSelling = () => {
  const [activeTab, setActiveTab] = useState('Chair');

  return (
    <Section>
      <Container>
        <Header>
          <Title>Best Selling Product</Title>
          <Tabs>
            {categories.map((category) => (
              <Tab
                key={category}
                $active={activeTab === category}
                onClick={() => setActiveTab(category)}
              >
                {category}
              </Tab>
            ))}
          </Tabs>
        </Header>

        <ProductsWrapper>
          <NavigationButton>
            <FiChevronLeft />
          </NavigationButton>

          <ProductsGrid>
            {products.map((product) => (
              <ProductCard key={product.id}>
                <ProductImage $image={product.image} $bg={product.bg} />
                <ProductInfo>
                  <ProductCategory>{product.category}</ProductCategory>
                  <ProductName>{product.name}</ProductName>
                  <Rating>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} $filled={star <= product.rating} />
                    ))}
                  </Rating>
                  <PriceRow>
                    <Price>$ {product.price}</Price>
                    <AddButton aria-label="Add to cart">
                      <FiPlus />
                    </AddButton>
                  </PriceRow>
                </ProductInfo>
              </ProductCard>
            ))}
          </ProductsGrid>

          <NavigationButton>
            <FiChevronRight />
          </NavigationButton>
        </ProductsWrapper>

        <ViewAllWrapper>
          <ViewAllLink href="#">
            View All <FiArrowRight />
          </ViewAllLink>
        </ViewAllWrapper>
      </Container>
    </Section>
  );
};

export default BestSelling;
