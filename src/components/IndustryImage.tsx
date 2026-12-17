import React, { useState } from 'react';
import type { VisualVariant } from '../data/kiasData';
import { BlueprintVisual } from './BlueprintVisual';

import constructionImg from '../assets/images/industry_construction_equipment_1797494216178.jpg';
import industrialImg from '../assets/images/industry_industrial_hall_1797494216299.jpg';
import warehousingImg from '../assets/images/industry_warehousing_aisle_1797494218171.jpg';
import marineImg from '../assets/images/industry_marine_terminal_1797494216686.jpg';
import facilitiesImg from '../assets/images/industry_facilities_bay_1797494218318.jpg';

const INDUSTRY_IMAGE_MAP: Record<string, { src: string; alt: string }> = {
  construction: {
    src: constructionImg,
    alt: 'Commercial construction site in Dubai featuring yellow tower cranes and structural steelwork against the city skyline',
  },
  industrial: {
    src: industrialImg,
    alt: 'Steel fabrication and manufacturing hall equipped with an overhead yellow bridge gantry crane and CNC cutting bed',
  },
  warehousing: {
    src: warehousingImg,
    alt: 'High-bay warehousing and logistics facility aisle with tall pallet racking and a parked counterbalance forklift',
  },
  marine: {
    src: marineImg,
    alt: 'Marine port terminal with quayside ship-to-shore container gantry cranes, stacked containers, and moored cargo vessel',
  },
  facilities: {
    src: facilitiesImg,
    alt: 'Facilities and equipment maintenance bay featuring a yellow scissor-lift MEWP platform and two-post hydraulic vehicle lifts',
  },
};

interface IndustryImageProps {
  industryId: string;
  visual: VisualVariant;
  className?: string;
  zoomOnHover?: boolean;
}

export const IndustryImage: React.FC<IndustryImageProps> = ({
  industryId,
  visual,
  className = '',
  zoomOnHover = true,
}) => {
  const [hasError, setHasError] = useState(false);
  const asset = INDUSTRY_IMAGE_MAP[industryId];

  if (!asset || hasError) {
    return <BlueprintVisual variant={visual} className={className} />;
  }

  return (
    <div className={`relative overflow-hidden bg-[#141E2B] ${className}`}>
      <img
        src={asset.src}
        alt={asset.alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover object-center ${
          zoomOnHover ? 'transition-transform duration-300 ease-out group-hover:scale-[1.03]' : ''
        }`}
      />
      <div
        className="pointer-events-none absolute right-3 top-3 w-4 h-4 border-r-[1.5px] border-t-[1.5px] border-[#F28C28]/80"
        aria-hidden="true"
      />
    </div>
  );
};
