import React from 'react';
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
    <>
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
    </>
  );
}

export default App;
