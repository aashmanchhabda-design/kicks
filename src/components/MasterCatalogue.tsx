import React, { useMemo, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import type { FootwearCatalogueItem, MaisonName } from '../data/catalogue';
import FlipCard from './FlipCard';
import { ResilientImage } from './ResilientImage';

interface MasterCatalogueProps {
  items: FootwearCatalogueItem[];
  selectedMaison: MaisonName | 'All';
  searchQuery: string;
  onClearFilters: () => void;
  onSelectItem: (item: FootwearCatalogueItem, colorwayIndex: number) => void;
}

type SortOption = 'year' | 'price-asc' | 'price-desc';

export const MasterCatalogue: React.FC<MasterCatalogueProps> = ({
  items,
  selectedMaison,
  searchQuery,
  onClearFilters,
  onSelectItem,
}) => {
  const [sortBy, setSortBy] = useState<SortOption>('year');
  const [colorwayIndices, setColorwayIndices] = useState<Record<string, number>>({});

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const result = items.filter((item) => {
      if (selectedMaison !== 'All' && item.maison !== selectedMaison) return false;
      if (!q) return true;
      return (
        item.silhouetteName.toLowerCase().includes(q) ||
        item.maison.toLowerCase().includes(q) ||
        item.colorwayTitle.toLowerCase().includes(q) ||
        item.styleCode.toLowerCase().includes(q)
      );
    });

    return [...result].sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceNumericINR - b.priceNumericINR;
      if (sortBy === 'price-desc') return b.priceNumericINR - a.priceNumericINR;
      return a.releaseYear - b.releaseYear;
    });
  }, [items, selectedMaison, searchQuery, sortBy]);

  return (
    <section className="max-w-[1280px] mx-auto px-6 lg:px-10 pt-14 pb-24">
      {/* Quiet Editorial Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-[#F4F1EA]/12">
        <div>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#F4F1EA] tracking-tight">
            {selectedMaison === 'All' ? 'The Footwear Catalogue' : selectedMaison}
          </h1>
          <p className="text-sm text-[#F4F1EA]/60 mt-2">
            Click or drag any card to flip between studio view and archival specifications.
          </p>
        </div>

        <div className="flex items-center gap-5 shrink-0">
          <span className="font-mono text-xs text-[#F4F1EA]/50 tabular-nums">
            {filtered.length} {filtered.length === 1 ? 'pair' : 'pairs'}
          </span>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Sort catalogue"
            className="bg-transparent text-xs text-[#F4F1EA]/85 border-b border-[#F4F1EA]/25 pb-1 pr-2 focus:outline-none focus:border-[#D4AF37] cursor-pointer"
          >
            <option value="year" className="bg-[#0A1128]">Chronological</option>
            <option value="price-asc" className="bg-[#0A1128]">Price: Low to High</option>
            <option value="price-desc" className="bg-[#0A1128]">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* FlipCard Catalogue Grid */}
      {filtered.length === 0 ? (
        <div className="py-24 text-center">
          <p className="font-serif text-2xl text-[#F4F1EA]/85">No matching silhouettes.</p>
          <button
            type="button"
            onClick={onClearFilters}
            className="mt-4 text-xs text-[#D4AF37] hover:underline underline-offset-4"
          >
            View all silhouettes
          </button>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 justify-items-center">
          {filtered.map((item) => {
            const colorIdx = colorwayIndices[item.id] ?? 0;
            const variant = item.colorways[colorIdx] ?? item.colorways[0];

            const frontFace = (
              <div className="relative w-full h-full bg-[#E9E4DA] border border-[#F4F1EA]/15 rounded-[20px] overflow-hidden">
                <ResilientImage
                  src={item.visualAssets.lateralProfileWebP}
                  alt={`${item.maison} ${item.silhouetteName}`}
                  fallbackTitle={item.silhouetteName}
                  className="w-full h-full object-cover"
                  style={{ filter: variant.filterCss }}
                />

                {/* Minimal Bottom Scrim Caption */}
                <div className="absolute inset-x-0 bottom-0 pt-16 pb-5 px-6 bg-gradient-to-t from-[#050814]/92 via-[#050814]/55 to-transparent">
                  <p className="font-mono text-[11px] text-[#D4AF37] tracking-wider tabular-nums">
                    {item.maison} · {item.releaseYear}
                  </p>
                  <div className="mt-1 flex items-baseline justify-between gap-3">
                    <h2 className="font-serif text-2xl font-medium text-[#F4F1EA] leading-tight truncate">
                      {item.silhouetteName}
                    </h2>
                    <span className="font-mono text-xs text-[#F4F1EA]/90 tabular-nums shrink-0">
                      {item.pricingAndAvailability.displayPriceINR}
                    </span>
                  </div>
                </div>
              </div>
            );

            const backFace = (
              <div className="w-full h-full bg-[#F4F1EA] text-[#0A1128] p-6 flex flex-col justify-between border border-[#D4AF37]/35 rounded-[20px]">
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-[#0A1128]/55 tabular-nums">
                    <span>
                      {item.maison} · {item.releaseYear}
                    </span>
                    <span>
                      {item.styleCode.split('-')[0]}-{variant.codeSuffix}
                    </span>
                  </div>

                  <div className="mt-2 flex items-baseline justify-between gap-3">
                    <h3 className="font-serif text-2xl font-semibold text-[#0A1128] leading-tight">
                      {item.silhouetteName}
                    </h3>
                    <span className="font-mono text-xs font-medium text-[#0A1128] tabular-nums shrink-0">
                      {item.pricingAndAvailability.displayPriceINR}
                    </span>
                  </div>

                  <p className="text-[11px] text-[#8A6D1D] mt-0.5">{variant.name}</p>

                  <p className="mt-3 text-xs text-[#0A1128]/75 leading-relaxed line-clamp-3">
                    {item.editorialStory}
                  </p>

                  <dl className="mt-4 divide-y divide-[#0A1128]/10 border-y border-[#0A1128]/12 text-[11px]">
                    <div className="py-2 flex justify-between gap-3">
                      <dt className="font-mono text-[#0A1128]/50">Designer</dt>
                      <dd className="text-[#0A1128] text-right truncate">{item.designer}</dd>
                    </div>
                    <div className="py-2 flex justify-between gap-3">
                      <dt className="font-mono text-[#0A1128]/50">Upper</dt>
                      <dd className="text-[#0A1128] text-right truncate">
                        {item.technicalSpecs.upperMaterials[0]}
                      </dd>
                    </div>
                    <div className="py-2 flex justify-between gap-3">
                      <dt className="font-mono text-[#0A1128]/50">Sole</dt>
                      <dd className="text-[#0A1128] text-right truncate">
                        {item.technicalSpecs.midsoleTechnology}
                      </dd>
                    </div>
                    <div className="py-2 flex justify-between gap-3">
                      <dt className="font-mono text-[#0A1128]/50">Fit</dt>
                      <dd className="text-[#0A1128] text-right">{item.technicalSpecs.fitProfile}</dd>
                    </div>
                  </dl>
                </div>

                {/* Colorway Dots + Quiet Actions */}
                <div className="pt-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5">
                    {item.colorways.map((cw, idx) => (
                      <button
                        key={cw.name}
                        type="button"
                        data-no-flip="true"
                        onClick={(e) => {
                          e.stopPropagation();
                          setColorwayIndices((prev) => ({ ...prev, [item.id]: idx }));
                        }}
                        aria-label={`${item.silhouetteName} in ${cw.name}`}
                        title={cw.name}
                        className={`w-3.5 h-3.5 rounded-full border transition-transform ${
                          idx === colorIdx
                            ? 'border-[#0A1128] scale-115'
                            : 'border-[#0A1128]/25 opacity-70 hover:opacity-100'
                        }`}
                        style={{ backgroundColor: cw.swatches[0] }}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-3 text-[11px] font-medium">
                    <button
                      type="button"
                      data-no-flip="true"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectItem(item, colorIdx);
                      }}
                      className="text-[#0A1128]/75 hover:text-[#0A1128] underline underline-offset-4 whitespace-nowrap"
                    >
                      Details
                    </button>
                    <a
                      href={item.pricingAndAvailability.officialReferenceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-[#0A1128] hover:text-[#8A6D1D] whitespace-nowrap"
                    >
                      {item.maison}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            );

            return (
              <div key={item.id} className="w-full max-w-[380px]">
                <FlipCard
                  front={frontFace}
                  back={backFace}
                  axis="y"
                  flipOnClick
                  draggable
                  tilt
                  tiltMax={10}
                  glare
                  glareOpacity={0.2}
                  hoverScale={1.03}
                  perspective={1100}
                  stiffness={170}
                  damping={20}
                  width={380}
                  height={420}
                  radius={20}
                  background="#0A1128"
                  color="#F4F1EA"
                  shadow
                  shadowColor="#000000"
                  shadowOpacity={0.5}
                  ariaLabel={`${item.maison} ${item.silhouetteName} — flip for specifications`}
                  className="w-full"
                />
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
