import React from 'react';
import { SketchTheme } from '../types/corporate';

interface TechnicalSketchProps {
  theme: SketchTheme;
  className?: string;
  compact?: boolean;
}

export const TechnicalSketch: React.FC<TechnicalSketchProps> = ({
  theme,
  className = '',
  compact = false,
}) => {
  return (
    <svg
      viewBox="0 0 640 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`w-full h-full select-none ${className}`}
      preserveAspectRatio="xMidYMid slice"
    >
      {/* Subtle architectural drafting datum grid */}
      <g stroke="#171717" strokeOpacity="0.08" strokeWidth="0.75">
        <line x1="0" y1="72" x2="640" y2="72" />
        <line x1="0" y1="144" x2="640" y2="144" />
        <line x1="0" y1="216" x2="640" y2="216" />
        <line x1="0" y1="288" x2="640" y2="288" />
        <line x1="96" y1="0" x2="96" y2="360" />
        <line x1="224" y1="0" x2="224" y2="360" />
        <line x1="352" y1="0" x2="352" y2="360" />
        <line x1="480" y1="0" x2="480" y2="360" />
      </g>

      {theme === 'commercial' && (
        <g>
          {/* Left architectural perspective elevation of modern commercial office */}
          <g stroke="#171717" strokeWidth={compact ? '1.35' : '1.15'} strokeLinecap="square">
            {/* Horizon / datum baseline */}
            <line x1="32" y1="294" x2="608" y2="294" strokeWidth="1.4" />
            <line x1="44" y1="306" x2="520" y2="306" strokeOpacity="0.45" strokeDasharray="4 4" />
            {/* Main perspective volume */}
            <polygon points="150,282 150,126 392,62 392,282" fill="none" />
            <polygon points="392,62 496,104 496,282 392,282" fill="none" />
            {/* Curtain wall horizontal floor plates */}
            <line x1="150" y1="180" x2="392" y2="136" />
            <line x1="150" y1="232" x2="392" y2="208" />
            {/* Vertical curtain wall mullions */}
            <line x1="182" y1="118" x2="182" y2="282" />
            <line x1="216" y1="109" x2="216" y2="282" />
            <line x1="252" y1="99" x2="252" y2="282" />
            <line x1="292" y1="88" x2="292" y2="282" />
            <line x1="338" y1="76" x2="338" y2="282" />
            {/* Canopy & plinth detail */}
            <polyline points="356,238 442,238 442,250 356,250" />
            <line x1="442" y1="100" x2="442" y2="282" strokeOpacity="0.6" />
            {/* Perspective guide rays */}
            <line x1="60" y1="150" x2="150" y2="126" strokeOpacity="0.35" strokeDasharray="3 3" />
            <line x1="60" y1="282" x2="150" y2="282" strokeOpacity="0.35" strokeDasharray="3 3" />
            {/* Tree/landscape schematic */}
            <line x1="94" y1="294" x2="94" y2="220" strokeOpacity="0.6" />
            <circle cx="94" cy="204" r="24" strokeOpacity="0.45" strokeDasharray="2 3" />
          </g>
          {/* Orange drafting callouts */}
          <g stroke="#F07824" strokeWidth="1.2">
            <line x1="126" y1="126" x2="126" y2="282" />
            <line x1="120" y1="126" x2="132" y2="126" />
            <line x1="120" y1="282" x2="132" y2="282" />
            <circle cx="392" cy="62" r="3.5" fill="#F07824" />
          </g>
        </g>
      )}

      {(theme === 'civil' || theme === 'projects') && (
        <g>
          <g stroke="#171717" strokeWidth={compact ? '1.35' : '1.15'} strokeLinecap="square">
            <line x1="36" y1="292" x2="604" y2="292" strokeWidth="1.4" />
            {/* Portal structural frame & cantilevered canopy */}
            <polygon points="96,292 96,114 316,74 316,292" fill="none" />
            <polygon points="316,74 528,118 528,292 316,292" fill="none" />
            {/* Steel roof truss */}
            <polyline points="96,114 146,126 196,96 256,114 316,74" />
            <line x1="96" y1="168" x2="316" y2="146" />
            <line x1="96" y1="228" x2="316" y2="218" />
            {/* Cantilever canopy */}
            <polygon points="184,124 358,92 384,108 208,140" fill="none" />
            {/* Structural column grid */}
            <line x1="158" y1="103" x2="158" y2="292" />
            <line x1="228" y1="90" x2="228" y2="292" />
            <line x1="404" y1="92" x2="404" y2="292" />
            <line x1="468" y1="105" x2="468" y2="292" />
            {/* Pad footing cross section below ground */}
            <rect x="82" y="292" width="28" height="22" strokeOpacity="0.65" />
            <rect x="302" y="292" width="28" height="22" strokeOpacity="0.65" />
          </g>
          <g stroke="#F07824" strokeWidth="1.2">
            <line x1="96" y1="54" x2="316" y2="54" />
            <line x1="96" y1="48" x2="96" y2="60" />
            <line x1="316" y1="48" x2="316" y2="60" />
            <circle cx="316" cy="74" r="3" fill="#F07824" />
          </g>
        </g>
      )}

      {theme === 'mep' && (
        <g>
          <g stroke="#171717" strokeWidth={compact ? '1.35' : '1.15'} strokeLinecap="square">
            {/* Mechanical Plant & Electrical Switchgear Schematic */}
            <line x1="32" y1="292" x2="608" y2="292" strokeWidth="1.4" />
            {/* Vertical chilled water pipes & manifold loops on left */}
            <polyline points="86,292 86,88 210,88 210,270" />
            <polyline points="104,292 104,106 192,106 192,270" />
            <polyline points="122,292 122,124 174,124 174,270" />
            {/* Valve & gauge symbols */}
            <circle cx="86" cy="184" r="9" fill="#FFFFFF" />
            <line x1="80" y1="184" x2="92" y2="184" />
            <circle cx="104" cy="212" r="9" fill="#FFFFFF" />
            <line x1="98" y1="212" x2="110" y2="212" />
            {/* Central chiller / AHU plant unit */}
            <rect x="234" y="152" width="136" height="140" />
            <rect x="252" y="172" width="44" height="58" />
            <rect x="310" y="172" width="44" height="32" />
            {/* Overhead cable tray containment lines */}
            <polyline points="204,54 492,54 548,96" />
            <polyline points="204,68 484,68 548,112" />
            <line x1="258" y1="54" x2="258" y2="68" />
            <line x1="312" y1="54" x2="312" y2="68" />
            <line x1="366" y1="54" x2="366" y2="68" />
            <line x1="420" y1="54" x2="420" y2="68" />
            {/* Switchgear panels on right */}
            <rect x="424" y="138" width="54" height="154" />
            <rect x="478" y="138" width="54" height="154" />
            <rect x="436" y="156" width="30" height="24" />
            <rect x="490" y="156" width="30" height="24" />
          </g>
          <g stroke="#F07824" strokeWidth="1.2">
            <line x1="174" y1="72" x2="174" y2="124" />
            <circle cx="210" cy="88" r="3.5" fill="#F07824" />
            <line x1="424" y1="124" x2="532" y2="124" />
          </g>
        </g>
      )}

      {theme === 'interior' && (
        <g>
          <g stroke="#171717" strokeWidth={compact ? '1.35' : '1.15'} strokeLinecap="square">
            {/* Architectural interior one-point perspective + acoustic box */}
            <polygon points="40,44 600,44 600,316 40,316" strokeOpacity="0.25" />
            <rect x="196" y="114" width="248" height="132" />
            {/* Perspective ceiling/wall/floor lines */}
            <line x1="40" y1="44" x2="196" y2="114" />
            <line x1="600" y1="44" x2="444" y2="114" />
            <line x1="40" y1="316" x2="196" y2="246" />
            <line x1="600" y1="316" x2="444" y2="246" />
            {/* Ceiling linear timber baffles in perspective */}
            <line x1="130" y1="44" x2="232" y2="114" />
            <line x1="210" y1="44" x2="268" y2="114" />
            <line x1="296" y1="44" x2="308" y2="114" />
            <line x1="382" y1="44" x2="348" y2="114" />
            <line x1="468" y1="44" x2="388" y2="114" />
            <line x1="544" y1="44" x2="424" y2="114" />
            {/* Left glass acoustic meeting enclosure */}
            <polygon points="74,98 184,132 184,264 74,292" fill="none" />
            <line x1="128" y1="115" x2="128" y2="278" />
            {/* Workstation outline on right */}
            <polygon points="348,214 510,236 532,262 332,236" fill="none" />
          </g>
          <g stroke="#F07824" strokeWidth="1.2">
            <line x1="196" y1="100" x2="444" y2="100" />
            <circle cx="184" cy="132" r="3" fill="#F07824" />
          </g>
        </g>
      )}

      {theme === 'furniture' && (
        <g>
          <g stroke="#171717" strokeWidth={compact ? '1.35' : '1.15'} strokeLinecap="square">
            {/* Orthographic Shop Drawing: Steel Frame Shelving & Floating Credenza */}
            <line x1="40" y1="306" x2="600" y2="306" strokeWidth="1.4" />
            {/* Upper steel box frame shelving */}
            <rect x="88" y="64" width="380" height="96" />
            <line x1="88" y1="112" x2="468" y2="112" />
            <line x1="214" y1="64" x2="214" y2="160" />
            <line x1="340" y1="64" x2="340" y2="160" />
            {/* Floating credenza cabinet */}
            <rect x="88" y="206" width="420" height="74" />
            <line x1="168" y1="206" x2="168" y2="280" />
            <line x1="248" y1="206" x2="248" y2="280" />
            <line x1="336" y1="206" x2="336" y2="280" />
            <line x1="424" y1="206" x2="424" y2="280" />
            {/* Drawer split lines */}
            <line x1="248" y1="243" x2="424" y2="243" />
            {/* Elevation & joinery reveal dashed guides */}
            <line x1="88" y1="184" x2="508" y2="184" strokeOpacity="0.35" strokeDasharray="4 4" />
            {/* Side profile cross-section on right */}
            <rect x="538" y="206" width="32" height="74" strokeOpacity="0.65" />
            <rect x="538" y="64" width="24" height="96" strokeOpacity="0.65" />
          </g>
          <g stroke="#F07824" strokeWidth="1.2">
            <line x1="66" y1="206" x2="66" y2="280" />
            <line x1="60" y1="206" x2="72" y2="206" />
            <line x1="60" y1="280" x2="72" y2="280" />
            <line x1="88" y1="46" x2="468" y2="46" />
            <circle cx="88" cy="206" r="3" fill="#F07824" />
          </g>
        </g>
      )}

      {(theme === 'materials' || theme === 'about' || theme === 'resources' || theme === 'contact') && (
        <g>
          <g stroke="#171717" strokeWidth={compact ? '1.35' : '1.15'} strokeLinecap="square">
            {/* Extruded Aluminum Section + Structural Gusset Plate + Concrete Block */}
            {/* Left: Isometric Aluminum Mullion Extrusion */}
            <polygon points="78,128 158,92 212,116 132,152" fill="none" />
            <polyline points="78,128 78,258 132,282 212,246 212,116" />
            <line x1="132" y1="152" x2="132" y2="282" />
            <polyline points="154,142 154,242 188,226 188,126" strokeOpacity="0.7" />
            {/* Center: Steel Structural L-Bracket */}
            <polyline points="264,124 264,252 384,252 384,224 294,224 294,124 264,124" />
            <line x1="294" y1="156" x2="352" y2="224" />
            <circle cx="279" cy="146" r="5" />
            <circle cx="279" cy="196" r="5" />
            <circle cx="344" cy="238" r="5" />
            {/* Right: Architectural Concrete Unit & Datum Axis */}
            <polygon points="434,112 544,112 566,132 566,262 456,262 434,242" fill="none" />
            <line x1="434" y1="112" x2="456" y2="132" />
            <line x1="544" y1="112" x2="566" y2="132" />
            <line x1="456" y1="132" x2="566" y2="132" />
            <line x1="456" y1="132" x2="456" y2="262" />
          </g>
          <g stroke="#F07824" strokeWidth="1.2">
            <line x1="78" y1="298" x2="212" y2="298" />
            <circle cx="264" cy="252" r="3" fill="#F07824" />
            <line x1="434" y1="92" x2="544" y2="92" />
          </g>
        </g>
      )}
    </svg>
  );
};
