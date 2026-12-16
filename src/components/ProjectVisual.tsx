import React, { useState } from 'react';
import { Layers } from 'lucide-react';
import { Project } from '../types/portfolio';

interface ProjectVisualProps {
  project: Project;
  className?: string;
}

export const ProjectVisual: React.FC<ProjectVisualProps> = ({ project, className = '' }) => {
  const [imgError, setImgError] = useState(false);

  if (project.visualKind === 'photo' && project.imageUrl && !imgError) {
    return (
      <div className={`relative overflow-hidden bg-zinc-100 ${className}`}>
        <img
          src={project.imageUrl}
          alt={project.imageAlt || project.title}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  if (project.visualKind === 'market-structure') {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-[#F4F5F7] border-b border-zinc-200/80 ${className}`}
      >
        <svg
          viewBox="0 0 360 220"
          className="h-full w-full p-5"
          role="img"
          aria-label="Market structure candlestick and liquidity zone diagram"
        >
          <line x1="24" y1="68" x2="336" y2="68" stroke="#CBD5E1" strokeDasharray="4 4" strokeWidth="1" />
          <line x1="24" y1="148" x2="336" y2="148" stroke="#CBD5E1" strokeDasharray="4 4" strokeWidth="1" />
          <rect x="24" y="54" width="312" height="28" fill="#2563EB" fillOpacity="0.06" />
          {/* Candles */}
          <line x1="56" y1="115" x2="56" y2="165" stroke="#18181B" strokeWidth="1.5" />
          <rect x="50" y="128" width="12" height="24" fill="#18181B" rx="1" />
          <line x1="92" y1="98" x2="92" y2="148" stroke="#18181B" strokeWidth="1.5" />
          <rect x="86" y="110" width="12" height="26" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.5" rx="1" />
          <line x1="128" y1="84" x2="128" y2="132" stroke="#18181B" strokeWidth="1.5" />
          <rect x="122" y="96" width="12" height="24" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.5" rx="1" />
          <line x1="164" y1="92" x2="164" y2="142" stroke="#18181B" strokeWidth="1.5" />
          <rect x="158" y="102" width="12" height="28" fill="#18181B" rx="1" />
          <line x1="200" y1="108" x2="200" y2="156" stroke="#18181B" strokeWidth="1.5" />
          <rect x="194" y="120" width="12" height="22" fill="#18181B" rx="1" />
          <line x1="236" y1="74" x2="236" y2="130" stroke="#2563EB" strokeWidth="1.5" />
          <rect x="230" y="84" width="12" height="36" fill="#2563EB" rx="1" />
          <line x1="272" y1="48" x2="272" y2="98" stroke="#2563EB" strokeWidth="1.5" />
          <rect x="266" y="60" width="12" height="26" fill="#2563EB" rx="1" />
          <line x1="308" y1="40" x2="308" y2="86" stroke="#18181B" strokeWidth="1.5" />
          <rect x="302" y="48" width="12" height="24" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.5" rx="1" />
        </svg>
      </div>
    );
  }

  if (project.visualKind === 'broadsheet-os') {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-[#F5F5F4] border-b border-zinc-200/80 ${className}`}
      >
        <svg
          viewBox="0 0 360 220"
          className="h-full w-full p-5"
          role="img"
          aria-label="Broadsheet grid command center layout schematic"
        >
          <rect x="20" y="20" width="320" height="180" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="1.2" rx="6" />
          <line x1="20" y1="48" x2="340" y2="48" stroke="#E4E4E7" strokeWidth="1" />
          <rect x="34" y="30" width="76" height="8" fill="#18181B" rx="2" />
          <rect x="276" y="30" width="50" height="8" fill="#2563EB" rx="2" />
          <line x1="136" y1="48" x2="136" y2="200" stroke="#E4E4E7" strokeWidth="1" />
          <line x1="242" y1="48" x2="242" y2="200" stroke="#E4E4E7" strokeWidth="1" />
          <rect x="34" y="64" width="86" height="10" fill="#3F3F46" rx="2" />
          <rect x="34" y="84" width="68" height="6" fill="#A1A1AA" rx="2" />
          <rect x="34" y="98" width="78" height="6" fill="#A1A1AA" rx="2" />
          <rect x="34" y="122" width="86" height="24" fill="#F4F4F5" stroke="#E4E4E7" rx="3" />
          <rect x="34" y="156" width="86" height="24" fill="#F4F4F5" stroke="#E4E4E7" rx="3" />
          <rect x="150" y="64" width="76" height="44" fill="#2563EB" fillOpacity="0.08" stroke="#2563EB" strokeOpacity="0.35" rx="4" />
          <rect x="150" y="120" width="76" height="60" fill="#F4F4F5" stroke="#E4E4E7" rx="4" />
          <rect x="256" y="64" width="70" height="18" fill="#18181B" fillOpacity="0.06" rx="3" />
          <rect x="256" y="92" width="70" height="18" fill="#18181B" fillOpacity="0.06" rx="3" />
          <rect x="256" y="120" width="70" height="18" fill="#18181B" fillOpacity="0.06" rx="3" />
          <rect x="256" y="148" width="70" height="32" fill="#F4F4F5" stroke="#E4E4E7" rx="3" />
        </svg>
      </div>
    );
  }

  if (project.visualKind === 'stakeholder-graph') {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-[#F4F5F7] border-b border-zinc-200/80 ${className}`}
      >
        <svg
          viewBox="0 0 360 220"
          className="h-full w-full p-5"
          role="img"
          aria-label="Stakeholder segmentation and pitch vector network diagram"
        >
          <line x1="90" y1="110" x2="180" y2="56" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="90" y1="110" x2="180" y2="110" stroke="#2563EB" strokeWidth="2" />
          <line x1="90" y1="110" x2="180" y2="164" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="180" y1="56" x2="280" y2="70" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="180" y1="110" x2="280" y2="110" stroke="#2563EB" strokeWidth="2" />
          <line x1="180" y1="164" x2="280" y2="152" stroke="#CBD5E1" strokeWidth="1.5" />
          <circle cx="90" cy="110" r="18" fill="#111315" />
          <circle cx="180" cy="56" r="12" fill="#FFFFFF" stroke="#71717A" strokeWidth="1.5" />
          <circle cx="180" cy="110" r="15" fill="#2563EB" />
          <circle cx="180" cy="164" r="12" fill="#FFFFFF" stroke="#71717A" strokeWidth="1.5" />
          <rect x="262" y="56" width="60" height="26" fill="#FFFFFF" stroke="#D4D4D8" rx="4" />
          <rect x="262" y="97" width="60" height="26" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.5" rx="4" />
          <rect x="262" y="139" width="60" height="26" fill="#FFFFFF" stroke="#D4D4D8" rx="4" />
        </svg>
      </div>
    );
  }

  // Fallback for photo load errors
  return (
    <div
      className={`flex flex-col items-start justify-between bg-gradient-to-br from-zinc-100 to-zinc-200 p-5 ${className}`}
    >
      <Layers className="h-5 w-5 text-zinc-500" aria-hidden="true" />
      <span className="font-display text-sm font-semibold text-zinc-700">{project.title}</span>
    </div>
  );
};
