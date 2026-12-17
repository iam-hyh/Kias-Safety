import React, { useState } from 'react';
import { BlueprintVisual } from './BlueprintVisual';

import liftingImg from '../assets/images/insight_lifting_inspections_1797500253908.jpg';
import scaffoldImg from '../assets/images/insight_scaffold_design_1797500253649.jpg';
import constructionSafetyImg from '../assets/images/insight_construction_safety_1797500254692.jpg';

const INSIGHT_IMAGE_MAP: Record<string, { src: string; alt: string }> = {
  'regular-lifting-equipment-inspections': {
    src: liftingImg,
    alt: 'Safety engineer in PPE inspecting a crane wire rope drum and steel rigging hook on a UAE industrial yard',
  },
  'scaffold-design-calculations-uae': {
    src: scaffoldImg,
    alt: 'Multi-tier engineered steel tube-and-coupler facade scaffolding erected on a Dubai construction tower',
  },
  'construction-safety-workers-and-equipment': {
    src: constructionSafetyImg,
    alt: 'Two male safety engineers reviewing pre-lift inspection records beside an orange crane exclusion barrier in Dubai',
  },
};

interface InsightImageProps {
  slug: string;
  mode?: 'background' | 'banner';
  caption?: string;
  className?: string;
}

export const InsightImage: React.FC<InsightImageProps> = ({
  slug,
  mode = 'banner',
  caption,
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);
  const asset = INSIGHT_IMAGE_MAP[slug];

  if (mode === 'background') {
    return (
      <div className={`pointer-events-none absolute inset-0 overflow-hidden bg-[#101C2C] ${className}`}>
        {asset && !hasError ? (
          <img
            src={asset.src}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          />
        ) : (
          <div className="w-full h-full blueprint-frame" aria-hidden="true" />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#101C2C] via-[#101C2C]/85 to-[#101C2C]/60 group-hover:via-[#101C2C]/78 transition-colors duration-300"
          aria-hidden="true"
        />
        <div
          className="absolute right-4 top-4 w-5 h-5 border-r-[1.5px] border-t-[1.5px] border-[#F28C28]/75"
          aria-hidden="true"
        />
      </div>
    );
  }

  if (!asset || hasError) {
    return <BlueprintVisual variant="hero" caption={caption} className={className} />;
  }

  return (
    <div className={`relative overflow-hidden bg-[#141E2B] ${className}`}>
      <img
        src={asset.src}
        alt={asset.alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.025]"
      />
      <div
        className="pointer-events-none absolute right-4 top-4 w-5 h-5 border-r-[1.5px] border-t-[1.5px] border-[#F28C28]/80"
        aria-hidden="true"
      />
      {caption && (
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#101C2C]/90 via-[#101C2C]/50 to-transparent pt-12 pb-3.5 px-6">
          <p className="text-xs font-semibold tracking-wide text-[#E6EAEE]">{caption}</p>
        </div>
      )}
    </div>
  );
};
