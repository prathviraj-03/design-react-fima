import React from 'react';
import styled from 'styled-components';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { FaStar } from 'react-icons/fa';

const Section = styled.section`
  padding: ${({ theme }) => theme.spacing['4xl']} 0;
  background: ${({ theme }) => theme.colors.white};
`;

const Container = styled.div`
  max-width: ${({ theme }) => theme.container.maxWidth};
  margin: 0 auto;
  padding: ${({ theme }) => theme.container.padding};
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: ${({ theme }) => theme.spacing['3xl']};
`;

const Label = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  color: ${({ theme }) => theme.colors.primary};
  text-transform: uppercase;
  letter-spacing: 2px;
`;

const Title = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes['3xl']};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-top: ${({ theme }) => theme.spacing.md};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    font-size: ${({ theme }) => theme.fontSizes['2xl']};
  }
`;

const TestimonialsWrapper = styled.div`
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

const TestimonialsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${({ theme }) => theme.spacing.xl};

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

const TestimonialCard = styled.div`
  position: relative;
  border-radius: ${({ theme }) => theme.borderRadius['2xl']};
  overflow: hidden;
`;

const TestimonialImage = styled.div`
  width: 100%;
  aspect-ratio: 3/4;
  background: url(${({ $image }) => $image}) center/cover no-repeat;
  background-color: ${({ theme }) => theme.colors.lightGray};
`;

const TestimonialContent = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: ${({ theme }) => theme.spacing.xl};
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
  color: ${({ theme }) => theme.colors.white};
`;

const Avatar = styled.div`
  width: 48px;
  height: 48px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background: ${({ theme }) => theme.colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  font-size: ${({ theme }) => theme.fontSizes.lg};
  margin-bottom: ${({ theme }) => theme.spacing.md};
  overflow: hidden;
`;

const AvatarImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const ClientName = styled.h4`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

const Review = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.6;
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const Rating = styled.div`
  display: flex;
  gap: 4px;
`;

const Star = styled(FaStar)`
  color: ${({ theme }) => theme.colors.star};
  font-size: ${({ theme }) => theme.fontSizes.sm};
`;

const testimonials = [
  {
    id: 1,
    name: 'Bang Upin',
    review: 'Terima satisfait, un compartment mereka dan pilihan tapi sekalal',
    rating: 5,
    image: '/assets/testimonial-1.jpg',
    avatar: '/assets/avatar-1.jpg',
  },
  {
    id: 2,
    name: 'Ibuk Sukijan',
    review: 'Makasih Panto, aku sangng senna barang-barangnya bang yang sangat awuuuh',
    rating: 5,
    image: '/assets/testimonial-2.jpg',
    avatar: '/assets/avatar-2.jpg',
  },
  {
    id: 3,
    name: 'Mpok Ina',
    review: 'Terimyat ternyata paken belaifiang saya jadi lebih bahagia!!',
    rating: 5,
    image: '/assets/testimonial-3.jpg',
    avatar: '/assets/avatar-3.jpg',
  },
];

const Testimonials = () => {
  return (
    <Section>
      <Container>
        <Header>
          <Label>Testimonials</Label>
          <Title>Our Client Reviews</Title>
        </Header>

        <TestimonialsWrapper>
          <NavigationButton>
            <FiChevronLeft />
          </NavigationButton>

          <TestimonialsGrid>
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id}>
                <TestimonialImage $image={testimonial.image} />
                <TestimonialContent>
                  <Avatar>
                    {testimonial.avatar ? (
                      <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                    ) : (
                      testimonial.name.charAt(0)
                    )}
                  </Avatar>
                  <ClientName>{testimonial.name}</ClientName>
                  <Review>"{testimonial.review}"</Review>
                  <Rating>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} />
                    ))}
                  </Rating>
                </TestimonialContent>
              </TestimonialCard>
            ))}
          </TestimonialsGrid>

          <NavigationButton>
            <FiChevronRight />
          </NavigationButton>
        </TestimonialsWrapper>
      </Container>
    </Section>
  );
};

export default Testimonials;
