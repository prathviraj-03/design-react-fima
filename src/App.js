import React from 'react';
import { ThemeProvider } from 'styled-components';
import { theme, GlobalStyles } from './styles';
import {
  Header,
  Hero,
  WhyChooseUs,
  BestSelling,
  Experience,
  Materials,
  Testimonials,
  Footer,
} from './components';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <Header />
      <main>
        <Hero />
        <WhyChooseUs />
        <BestSelling />
        <Experience />
        <Materials />
        <Testimonials />
      </main>
      <Footer />
    </ThemeProvider>
  );
}

export default App;
