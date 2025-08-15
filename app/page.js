'use client';

import EcoTourismSection from "./components/ecotourism";
import Header from "./components/header";
import HeroSection from "./components/hero";
import MeukartSection from "./components/meucart";
import ProductsSection from "./components/productssection";
import Footer from "./footer";

export default function Home() {
  return (
   <>
   <Header />
   <HeroSection />
   <ProductsSection />
   <EcoTourismSection />
   <MeukartSection  />
    <Footer />
   </>
  );
}
