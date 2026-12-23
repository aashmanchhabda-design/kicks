import React, { useEffect, useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import type { FootwearCatalogueItem } from '../data/catalogue';
import { ResilientImage } from './ResilientImage';

interface MonographDrawerProps {
  item: FootwearCatalogueItem | null;
  initialColorwayIndex?: number;
  onClose: () => void;
}

export const MonographDrawer: React.FC<MonographDrawerProps> = ({
  item,
  initialColorwayIndex = 0,
  onClose,
}) => {
  const [colorIdx, setColorIdx] = useState(initialColorwayIndex);

  useEffect(() => {
    setColorIdx(initialColorwayIndex);
  }, [item?.id, initialColorwayIndex]);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const variant = item.colorways[colorIdx] ?? item.colorways[0];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#050814]/75"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.maison} ${item.silhouetteName}`}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close detail sheet"
        className="flex-1 cursor-default"
      />

      <div className="w-full max-w-lg h-full overflow-y-auto bg-[#F4F1EA] text-[#0A1128] shadow-2xl flex flex-col">
        {/* Quiet Top Close Row */}
        <div className="flex items-center justify-between px-7 py-5 border-b border-[#0A1128]/10">
          <span className="font-mono text-[11px] text-[#0A1128]/55 tabular-nums">
            {item.maison} · {item.releaseYear} · {item.styleCode.split('-')[0]}-{variant.codeSuffix}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-1.5 text-[#0A1128]/65 hover:text-[#0A1128] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-7 space-y-7 flex-1">
          <div className="aspect-[4/3] w-full rounded-lg overflow-hidden bg-[#E9E4DA]">
            <ResilientImage
              src={item.visualAssets.lateralProfileWebP}
              alt={`${item.maison} ${item.silhouetteName}`}
              fallbackTitle={item.silhouetteName}
              className="w-full h-full object-cover"
              style={{ filter: variant.filterCss }}
            />
          </div>

          {/* Title & Price */}
          <div className="flex items-baseline justify-between gap-4">
            <div>
              <h2 className="font-serif text-3xl font-medium text-[#0A1128]">
                {item.silhouetteName}
              </h2>
              <p className="text-xs text-[#0A1128]/60 mt-1">{variant.name}</p>
            </div>
            <span className="font-mono text-base font-medium text-[#0A1128] tabular-nums shrink-0">
              {item.pricingAndAvailability.displayPriceINR}
            </span>
          </div>

          {/* Colorway Selector */}
          <div className="flex items-center gap-2">
            {item.colorways.map((cw, idx) => (
              <button
                key={cw.name}
                type="button"
                onClick={() => setColorIdx(idx)}
                className={`px-3 py-1.5 text-xs rounded border transition-colors whitespace-nowrap ${
                  idx === colorIdx
                    ? 'bg-[#0A1128] text-[#F4F1EA] border-[#0A1128]'
                    : 'bg-transparent text-[#0A1128]/70 border-[#0A1128]/15 hover:border-[#0A1128]/45'
                }`}
              >
                {cw.name}
              </button>
            ))}
          </div>

          {/* Concise Story */}
          <p className="text-sm text-[#0A1128]/80 leading-[1.7]">{item.editorialStory}</p>

          {/* Essential 4-Row Spec Ledger */}
          <dl className="divide-y divide-[#0A1128]/10 border-y border-[#0A1128]/12 text-xs">
            <div className="py-3 flex justify-between gap-4">
              <dt className="font-mono text-[#0A1128]/50">Designer</dt>
              <dd className="text-[#0A1128] text-right">{item.designer}</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="font-mono text-[#0A1128]/50">Upper</dt>
              <dd className="text-[#0A1128] text-right">
                {item.technicalSpecs.upperMaterials.slice(0, 2).join(', ')}
              </dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="font-mono text-[#0A1128]/50">Sole</dt>
              <dd className="text-[#0A1128] text-right">{item.technicalSpecs.midsoleTechnology}</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="font-mono text-[#0A1128]/50">Fit</dt>
              <dd className="text-[#0A1128] text-right">{item.technicalSpecs.fitProfile}</dd>
            </div>
          </dl>

          {/* Direct House Link */}
          <div className="pt-1">
            <a
              href={item.pricingAndAvailability.officialReferenceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium bg-[#0A1128] text-[#F4F1EA] rounded-md hover:bg-[#16234d] transition-colors"
            >
              Visit {item.maison}
              <ExternalLink className="w-3.5 h-3.5 text-[#D4AF37]" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
