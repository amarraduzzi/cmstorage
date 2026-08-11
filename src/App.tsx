import React, { useState } from 'react';
import { StorageSpace, StorageType, QuoteRequest } from './types';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SpaceGrid } from './components/SpaceGrid';
import { SpaceDetailModal } from './components/SpaceDetailModal';
import { WhyCoqMagic } from './components/WhyCoqMagic';
import { PricingSection } from './components/PricingSection';
import { HowItWorks } from './components/HowItWorks';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedTab, setSelectedTab] = useState<StorageType | 'all'>('all');
  const [activeDetailSpace, setActiveDetailSpace] = useState<StorageSpace | null>(null);
  const [quoteState, setQuoteState] = useState<Partial<QuoteRequest>>({
    storageType: 'positive',
    palletCount: 10,
    durationMonths: 3
  });

  const handleOpenQuote = (type?: StorageType) => {
    if (type) {
      setQuoteState((prev) => ({ ...prev, storageType: type }));
    }
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToSpaces = () => {
    const spacesElem = document.getElementById('nos-espaces');
    if (spacesElem) {
      spacesElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectSpaceForQuote = (spaceId: StorageSpace['id']) => {
    setQuoteState((prev) => ({ ...prev, storageType: spaceId }));
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePreFillQuote = (type: StorageType, pallets: number, durationMonths: number) => {
    setQuoteState({
      storageType: type,
      palletCount: pallets,
      durationMonths: durationMonths
    });
  };

  return (
    <div className="min-h-screen bg-white text-[#1A1A1A] font-sans antialiased selection:bg-[#D42A1F]/10 selection:text-[#D42A1F]">
      {/* 1. Header (with language switcher FR / EN / AR) */}
      <Navbar onOpenQuote={handleOpenQuote} />

      {/* Main Sections */}
      <main>
        {/* 2. Hero Section */}
        <HeroSection
          onOpenQuote={handleOpenQuote}
          onScrollToSpaces={handleScrollToSpaces}
        />

        {/* 3. Nos espaces (with inline text tabs) */}
        <SpaceGrid
          selectedTab={selectedTab}
          onSelectTab={setSelectedTab}
          onOpenDetailModal={setActiveDetailSpace}
          onSelectSpaceForQuote={handleSelectSpaceForQuote}
        />

        {/* 4. Pourquoi nous (Merged section, no icon boxes, 1-sentence Coq Magic credibility) */}
        <WhyCoqMagic />

        {/* 5. Tarifs (3 cards, no simulator) */}
        <PricingSection onPreFillQuote={handlePreFillQuote} />

        {/* 6. Comment ça marche (4 steps sequence 01/02/03/04) */}
        <HowItWorks />

        {/* 7. Contact (form + compact address block + 3-item FAQ) */}
        <ContactSection initialQuoteState={quoteState} />
      </main>

      {/* 8. Footer (with Coq Magic chef logo credit) */}
      <Footer />

      {/* Fiche Technique Modal */}
      <SpaceDetailModal
        space={activeDetailSpace}
        onClose={() => setActiveDetailSpace(null)}
        onSelectSpaceForQuote={handleSelectSpaceForQuote}
      />
    </div>
  );
}
