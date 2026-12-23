import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  FOOTWEAR_CATALOGUE,
  type FootwearCatalogueItem,
  type MaisonName,
} from './data/catalogue';
import LightTunnel from './components/LightTunnel';
import { MasterCatalogue } from './components/MasterCatalogue';
import { MonographDrawer } from './components/MonographDrawer';

const HOUSES: (MaisonName | 'All')[] = ['All', 'Nike', 'Adidas', 'Puma', 'Golden Goose', 'Comet'];

export default function App() {
  const [selectedMaison, setSelectedMaison] = useState<MaisonName | 'All'>('All');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<{
    item: FootwearCatalogueItem;
    colorwayIndex: number;
  } | null>(null);

  return (
    <div className="relative min-h-screen flex flex-col bg-[#060B1A] text-[#F4F1EA]">
      {/* Fixed Full-Viewport LightTunnel Background */}
      <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
        <LightTunnel
          cableColor="#4c5f94"
          pulseColor="#D4AF37"
          tunnelColor="#162145"
          tunnelOpacity={0.18}
          cableCount={56}
          pulseDensity={0.5}
          speed={0.08}
          brightness={0.85}
          opacity={0.62}
          fadeNear={0.6}
          flowDirection="inward"
          mouseInteraction
          clickSurge
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(6, 11, 26, 0.25) 0%, rgba(6, 11, 26, 0.72) 100%)',
          }}
        />
      </div>

      {/* Minimal Single-Row Header */}
      <header className="sticky top-0 z-40 bg-[#060B1A]/90 border-b border-[#F4F1EA]/10">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => {
              setSelectedMaison('All');
              setSearchQuery('');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-serif text-xl sm:text-2xl font-medium tracking-wide text-[#F4F1EA] hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0"
          >
            The Footwear Pantheon
          </button>

          {/* Clean Typographic House Navigation */}
          <nav
            className="hidden md:flex items-center gap-7 text-xs tracking-wide"
            aria-label="Filter by house"
          >
            {HOUSES.map((house) => {
              const active = selectedMaison === house;
              return (
                <button
                  key={house}
                  type="button"
                  onClick={() => setSelectedMaison(house)}
                  className={`py-1 border-b transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-[#D4AF37] border-[#D4AF37]'
                      : 'text-[#F4F1EA]/65 border-transparent hover:text-[#F4F1EA]'
                  }`}
                >
                  {house === 'All' ? 'All' : house}
                </button>
              );
            })}
          </nav>

          {/* Single Quiet Search Affordance */}
          <div className="flex items-center justify-end shrink-0">
            {searchOpen ? (
              <div className="flex items-center border-b border-[#D4AF37]/60 pb-1">
                <Search className="w-3.5 h-3.5 text-[#D4AF37] mr-2 shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search..."
                  aria-label="Search catalogue"
                  className="w-32 sm:w-44 bg-transparent text-xs text-[#F4F1EA] placeholder:text-[#F4F1EA]/40 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSearchOpen(false);
                  }}
                  aria-label="Close search"
                  className="text-[#F4F1EA]/60 hover:text-[#F4F1EA] ml-1.5"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search catalogue"
                className="inline-flex items-center gap-2 text-xs text-[#F4F1EA]/70 hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0 py-1.5"
              >
                <Search className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Search</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile House Filter Strip */}
        <div className="md:hidden border-t border-[#F4F1EA]/8 px-6 py-2.5 flex items-center gap-5 overflow-x-auto">
          {HOUSES.map((house) => {
            const active = selectedMaison === house;
            return (
              <button
                key={house}
                type="button"
                onClick={() => setSelectedMaison(house)}
                className={`text-xs whitespace-nowrap shrink-0 transition-colors ${
                  active ? 'text-[#D4AF37]' : 'text-[#F4F1EA]/60'
                }`}
              >
                {house}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Minimal Catalogue Canvas */}
      <main className="relative z-10 flex-1">
        <MasterCatalogue
          items={FOOTWEAR_CATALOGUE}
          selectedMaison={selectedMaison}
          searchQuery={searchQuery}
          onClearFilters={() => {
            setSelectedMaison('All');
            setSearchQuery('');
          }}
          onSelectItem={(item, colorwayIndex) => setSelectedItem({ item, colorwayIndex })}
        />
      </main>

      {/* Whisper-Quiet Colophon Footer */}
      <footer className="relative z-10 border-t border-[#F4F1EA]/10 py-8 mt-12">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F4F1EA]/55">
          <span className="font-serif text-sm text-[#F4F1EA]/80">The Footwear Pantheon</span>
          <span className="font-mono text-[11px]">
            Nike · Adidas · Puma · Golden Goose · Comet
          </span>
        </div>
      </footer>

      {/* Minimal Slide-Over Detail Sheet */}
      <MonographDrawer
        item={selectedItem?.item ?? null}
        initialColorwayIndex={selectedItem?.colorwayIndex ?? 0}
        onClose={() => setSelectedItem(null)}
      />
    </div>
  );
}
