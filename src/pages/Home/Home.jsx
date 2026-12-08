import React from 'react';
import { Hero } from '../../sections/Hero/Hero';
import { FeaturedProducts } from '../../sections/FeaturedProducts/FeaturedProducts';
import { Experience3D } from '../../sections/Experience3D/Experience3D';
import { CategoriesSection } from '../../sections/CategoriesSection/CategoriesSection';
import { OffersSection } from '../../sections/OffersSection/OffersSection';
import { BenefitsSection } from '../../sections/BenefitsSection/BenefitsSection';
import { AboutSection } from '../../sections/AboutSection/AboutSection';
import { StoresSection } from '../../sections/StoresSection/StoresSection';
import { InstagramSection } from '../../sections/InstagramSection/InstagramSection';
import { FinalCTA } from '../../sections/FinalCTA/FinalCTA';

export function Home() {
  return (
    <main>
      <Hero />
      <FeaturedProducts />
      <Experience3D />
      <CategoriesSection />
      <OffersSection />
      <BenefitsSection />
      <AboutSection />
      <StoresSection />
      <InstagramSection />
      <FinalCTA />
    </main>
  );
}
