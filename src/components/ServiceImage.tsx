import React, { useState } from 'react';
import type { VisualVariant } from '../data/kiasData';
import { BlueprintVisual } from './BlueprintVisual';

import liftingEquipmentImg from '../assets/images/service_lifting_equipment_male_1797492956667.jpg';
import liftingAccessoriesImg from '../assets/images/service_lifting_accessories_1797492725165.jpg';
import scaffoldingImg from '../assets/images/service_scaffolding_1797492725438.jpg';
import safetyAuditsImg from '../assets/images/service_safety_audits_male_1797492957263.jpg';
import evaluationImg from '../assets/images/service_equipment_evaluation_1797492726941.jpg';
import trainingImg from '../assets/images/service_safety_training_1797492727239.jpg';

const SERVICE_IMAGE_MAP: Record<string, { src: string; alt: string }> = {
  'lifting-equipment': {
    src: liftingEquipmentImg,
    alt: 'Safety inspection engineer in PPE examining a 100T crane hook block and wire ropes at a Dubai construction site',
  },
  'lifting-accessories': {
    src: liftingAccessoriesImg,
    alt: 'Forged shackles, alloy chain slings, webbing slings, and wire rope slings laid out with inspection tags on a steel workbench',
  },
  scaffolding: {
    src: scaffoldingImg,
    alt: 'Certified scaffold inspector checking galvanized steel scaffolding ledgers and couplers on a commercial facade in Dubai',
  },
  'safety-audits': {
    src: safetyAuditsImg,
    alt: 'HSE safety consultant conducting a workplace safety audit with checklist inside a UAE logistics warehouse',
  },
  evaluation: {
    src: evaluationImg,
    alt: 'Technical inspection engineer measuring gear tolerances on a steel hoist assembly using digital calipers and an inspection lamp',
  },
  training: {
    src: trainingImg,
    alt: 'Safety instructor demonstrating fall-arrest harness and rigging inspection equipment to construction supervisors in Dubai',
  },
};

interface ServiceImageProps {
  serviceId: string;
  visual: VisualVariant;
  caption?: string;
  className?: string;
  zoomOnHover?: boolean;
}

export const ServiceImage: React.FC<ServiceImageProps> = ({
  serviceId,
  visual,
  caption,
  className = '',
  zoomOnHover = false,
}) => {
  const [hasError, setHasError] = useState(false);
  const asset = SERVICE_IMAGE_MAP[serviceId];

  if (!asset || hasError) {
    return <BlueprintVisual variant={visual} caption={caption} className={className} />;
  }

  return (
    <div className={`relative overflow-hidden bg-[#141E2B] ${className}`}>
      <img
        src={asset.src}
        alt={asset.alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover object-center ${
          zoomOnHover ? 'transition-transform duration-200 group-hover:scale-[1.03]' : ''
        }`}
      />
      <div
        className="pointer-events-none absolute right-3.5 top-3.5 w-5 h-5 border-r-[1.5px] border-t-[1.5px] border-[#F28C28]/80"
        aria-hidden="true"
      />
      {caption && (
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#101C2C]/90 via-[#101C2C]/55 to-transparent pt-12 pb-3.5 px-5">
          <p className="text-xs font-semibold tracking-wide text-[#E6EAEE]">{caption}</p>
        </div>
      )}
    </div>
  );
};
