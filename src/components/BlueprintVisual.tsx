import React from 'react';
import type { VisualVariant } from '../data/kiasData';

interface BlueprintVisualProps {
  variant: VisualVariant;
  caption?: string;
  className?: string;
}

const renderTechnicalDiagram = (variant: VisualVariant) => {
  switch (variant) {
    case 'hero':
    case 'spotlight':
      return (
        <svg viewBox="0 0 400 320" className="w-full h-full" aria-hidden="true">
          <g stroke="rgba(255,255,255,0.2)" strokeWidth="1" fill="none">
            <line x1="28" y1="276" x2="372" y2="276" />
            <path d="M96 276V56h20l18 220" />
            <path d="M96 106h20M96 146h24M96 186h28M96 226h32" />
            <path d="M96 56l218 14-218 26" />
            <path d="M106 32l120 32M106 32l-46 36" stroke="rgba(242,140,40,0.45)" />
            <rect x="60" y="68" width="28" height="22" stroke="rgba(255,255,255,0.35)" />
          </g>
          <g stroke="#F28C28" strokeWidth="1.75" fill="none">
            <line x1="242" y1="68" x2="242" y2="168" />
            <line x1="254" y1="68" x2="254" y2="168" />
            <rect x="234" y="168" width="28" height="18" />
            <path d="M248 186v18c0 12 14 14 14 25a14 14 0 1 1-28 0" />
            <circle cx="248" cy="177" r="3" fill="#F28C28" />
          </g>
          <g stroke="rgba(255,255,255,0.22)" strokeWidth="1" strokeDasharray="4 4" fill="none">
            <line x1="248" y1="243" x2="248" y2="276" />
            <line x1="176" y1="210" x2="320" y2="210" />
          </g>
        </svg>
      );
    case 'lifting-equipment':
      return (
        <svg viewBox="0 0 400 260" className="w-full h-full" aria-hidden="true">
          <g stroke="rgba(255,255,255,0.24)" strokeWidth="1.2" fill="none">
            <line x1="36" y1="54" x2="364" y2="54" />
            <line x1="36" y1="74" x2="364" y2="74" />
            <rect x="52" y="54" width="14" height="170" />
            <rect x="334" y="54" width="14" height="170" />
            <line x1="28" y1="224" x2="372" y2="224" />
          </g>
          <g stroke="#F28C28" strokeWidth="1.75" fill="none">
            <rect x="166" y="46" width="68" height="32" />
            <line x1="190" y1="78" x2="190" y2="146" />
            <line x1="210" y1="78" x2="210" y2="146" />
            <rect x="182" y="146" width="36" height="20" />
            <path d="M200 166v14c0 9 11 10 11 18a11 11 0 1 1-22 0" />
          </g>
        </svg>
      );
    case 'lifting-accessories':
      return (
        <svg viewBox="0 0 400 260" className="w-full h-full" aria-hidden="true">
          <g stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" fill="none">
            <circle cx="200" cy="64" r="18" />
            <line x1="186" y1="78" x2="132" y2="176" />
            <line x1="214" y1="78" x2="268" y2="176" />
            <rect x="116" y="188" width="168" height="24" />
          </g>
          <g stroke="#F28C28" strokeWidth="2" fill="none">
            <path d="M120 176a14 14 0 1 1 28 0v12h-28z" />
            <path d="M252 176a14 14 0 1 1 28 0v12h-28z" />
            <line x1="112" y1="184" x2="156" y2="184" />
            <line x1="244" y1="184" x2="288" y2="184" />
          </g>
        </svg>
      );
    case 'scaffolding':
      return (
        <svg viewBox="0 0 400 260" className="w-full h-full" aria-hidden="true">
          <g stroke="rgba(255,255,255,0.28)" strokeWidth="1.4" fill="none">
            <line x1="50" y1="224" x2="350" y2="224" />
            <line x1="92" y1="42" x2="92" y2="224" />
            <line x1="164" y1="42" x2="164" y2="224" />
            <line x1="236" y1="42" x2="236" y2="224" />
            <line x1="308" y1="42" x2="308" y2="224" />
            <line x1="92" y1="90" x2="308" y2="90" />
            <line x1="92" y1="154" x2="308" y2="154" />
          </g>
          <g stroke="#F28C28" strokeWidth="1.6" fill="none">
            <line x1="92" y1="90" x2="164" y2="154" />
            <line x1="164" y1="154" x2="236" y2="224" />
            <line x1="236" y1="90" x2="308" y2="154" />
            <rect x="84" y="220" width="16" height="4" fill="#F28C28" />
            <rect x="156" y="220" width="16" height="4" fill="#F28C28" />
            <rect x="228" y="220" width="16" height="4" fill="#F28C28" />
            <rect x="300" y="220" width="16" height="4" fill="#F28C28" />
          </g>
        </svg>
      );
    case 'safety-audits':
      return (
        <svg viewBox="0 0 400 260" className="w-full h-full" aria-hidden="true">
          <g stroke="rgba(255,255,255,0.28)" strokeWidth="1.4" fill="none">
            <rect x="118" y="38" width="164" height="184" />
            <line x1="154" y1="86" x2="254" y2="86" />
            <line x1="154" y1="126" x2="254" y2="126" />
            <line x1="154" y1="166" x2="230" y2="166" />
          </g>
          <g stroke="#F28C28" strokeWidth="2" fill="none">
            <rect x="166" y="28" width="68" height="20" />
            <path d="M134 86l6 6 10-12" />
            <path d="M134 126l6 6 10-12" />
            <path d="M134 166l6 6 10-12" />
          </g>
        </svg>
      );
    case 'evaluation':
      return (
        <svg viewBox="0 0 400 260" className="w-full h-full" aria-hidden="true">
          <g stroke="rgba(255,255,255,0.28)" strokeWidth="1.4" fill="none">
            <circle cx="200" cy="130" r="76" />
            <circle cx="200" cy="130" r="44" />
            <line x1="92" y1="130" x2="308" y2="130" />
            <line x1="200" y1="28" x2="200" y2="232" />
          </g>
          <g stroke="#F28C28" strokeWidth="1.8" fill="none">
            <path d="M158 148l28-30 22 18 34-42" />
            <circle cx="242" cy="94" r="4" fill="#F28C28" />
          </g>
        </svg>
      );
    case 'training':
      return (
        <svg viewBox="0 0 400 260" className="w-full h-full" aria-hidden="true">
          <g stroke="rgba(255,255,255,0.28)" strokeWidth="1.4" fill="none">
            <rect x="86" y="44" width="228" height="128" />
            <line x1="156" y1="204" x2="244" y2="204" />
            <line x1="200" y1="172" x2="200" y2="204" />
          </g>
          <g stroke="#F28C28" strokeWidth="1.8" fill="none">
            <polygon points="200,72 238,140 162,140" />
            <line x1="200" y1="96" x2="200" y2="118" />
            <circle cx="200" cy="129" r="2.5" fill="#F28C28" />
          </g>
        </svg>
      );
    case 'about':
      return (
        <svg viewBox="0 0 400 320" className="w-full h-full" aria-hidden="true">
          <g stroke="rgba(255,255,255,0.24)" strokeWidth="1.2" fill="none">
            <circle cx="200" cy="160" r="96" />
            <circle cx="200" cy="160" r="64" />
            <line x1="70" y1="160" x2="330" y2="160" />
            <line x1="200" y1="30" x2="200" y2="290" />
          </g>
          <g stroke="#F28C28" strokeWidth="2" fill="none">
            <polygon points="200,78 214,160 200,242 186,160" />
            <circle cx="200" cy="160" r="8" fill="#101C2C" />
          </g>
        </svg>
      );
    case 'industry-construction':
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" aria-hidden="true">
          <g stroke="rgba(255,255,255,0.28)" strokeWidth="1.3" fill="none">
            <rect x="64" y="64" width="60" height="118" />
            <rect x="138" y="92" width="52" height="90" />
            <line x1="40" y1="182" x2="280" y2="182" />
          </g>
          <g stroke="#F28C28" strokeWidth="1.7" fill="none">
            <path d="M222 182V46h12v136" />
            <line x1="176" y1="54" x2="278" y2="54" />
            <line x1="262" y1="54" x2="262" y2="108" />
          </g>
        </svg>
      );
    case 'industry-industrial':
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" aria-hidden="true">
          <g stroke="rgba(255,255,255,0.28)" strokeWidth="1.3" fill="none">
            <path d="M48 182V98l48-26v26l48-26v26l48-26v110H48z" />
            <rect x="214" y="54" width="24" height="128" />
          </g>
          <g stroke="#F28C28" strokeWidth="1.7" fill="none">
            <circle cx="116" cy="136" r="18" />
            <circle cx="116" cy="136" r="7" />
          </g>
        </svg>
      );
    case 'industry-warehousing':
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" aria-hidden="true">
          <g stroke="rgba(255,255,255,0.28)" strokeWidth="1.3" fill="none">
            <path d="M46 182V82l114-34 114 34v100H46z" />
            <rect x="80" y="106" width="56" height="76" />
          </g>
          <g stroke="#F28C28" strokeWidth="1.7" fill="none">
            <rect x="164" y="138" width="44" height="44" />
            <rect x="214" y="152" width="32" height="30" />
            <line x1="156" y1="118" x2="254" y2="118" />
          </g>
        </svg>
      );
    case 'industry-marine':
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" aria-hidden="true">
          <g stroke="rgba(255,255,255,0.28)" strokeWidth="1.3" fill="none">
            <path d="M48 144h164l-20 30H68z" />
            <path d="M36 184c20-8 40 8 60 0s40 8 60 0 40 8 60 0 40 8 60 0" />
          </g>
          <g stroke="#F28C28" strokeWidth="1.7" fill="none">
            <path d="M230 174V54l-64 36" />
            <line x1="184" y1="80" x2="184" y2="128" />
          </g>
        </svg>
      );
    case 'industry-facilities':
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" aria-hidden="true">
          <g stroke="rgba(255,255,255,0.28)" strokeWidth="1.3" fill="none">
            <rect x="64" y="54" width="192" height="128" />
            <line x1="64" y1="98" x2="256" y2="98" />
            <line x1="140" y1="98" x2="140" y2="182" />
          </g>
          <g stroke="#F28C28" strokeWidth="1.7" fill="none">
            <path d="M174 140h54M201 118v44" />
            <circle cx="102" cy="140" r="14" />
          </g>
        </svg>
      );
  }
};

export const BlueprintVisual: React.FC<BlueprintVisualProps> = ({
  variant,
  caption,
  className = '',
}) => {
  return (
    <div className={`blueprint-frame flex flex-col justify-between ${className}`}>
      <div className="flex-1 flex items-center justify-center p-4">
        {renderTechnicalDiagram(variant)}
      </div>
      {caption && (
        <div className="px-5 py-3.5 border-t border-white/10 bg-[#101C2C]/75 text-xs font-semibold tracking-wide text-[#C9D0D7]">
          {caption}
        </div>
      )}
    </div>
  );
};
