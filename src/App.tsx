/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { DesignCollectionSection } from './components/DesignCollectionSection';
import { GallerySection } from './components/GallerySection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { InstagramSection } from './components/InstagramSection';
import { YouTubeSection } from './components/YouTubeSection';
import { TrustAndContactSection } from './components/TrustAndContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F5EEE4] text-[#37382F] flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#263C32] focus:text-[#FFF9F1] focus:text-sm"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <AboutSection />
        <DesignCollectionSection />
        <GallerySection />
        <WhyChooseUsSection />
        <InstagramSection />
        <YouTubeSection />
        <FaqSection />
        <TrustAndContactSection />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
