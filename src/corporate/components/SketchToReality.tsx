import React, { useState } from 'react';
import { SketchTheme } from '../types/corporate';
import { TechnicalSketch } from './TechnicalSketch';

interface ResilientImageProps {
  src: string;
  alt: string;
  sketchTheme: SketchTheme;
  className?: string;
  compactFallback?: boolean;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  sketchTheme,
  className = '',
  compactFallback = false,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative w-full h-full bg-[#F2F1ED] flex items-center justify-center overflow-hidden ${className}`}
      >
        <TechnicalSketch theme={sketchTheme} compact={compactFallback} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

interface SketchToRealityProps {
  imageUrl: string;
  imageAlt: string;
  sketchTheme: SketchTheme;
  eyebrow?: string;
  stageLabels?: boolean;
  interactiveCompare?: boolean;
  heightClass?: string;
  className?: string;
}

/**
 * Signature visual: Architectural & engineering black-ink sketch on clean white (LEFT)
 * transitioning smoothly through blended structural wireframe into realistic photography (RIGHT).
 * Adapts vertically/responsively on narrow mobile screens.
 */
export const SketchToReality: React.FC<SketchToRealityProps> = ({
  imageUrl,
  imageAlt,
  sketchTheme,
  stageLabels = false,
  interactiveCompare = false,
  heightClass = 'h-[300px] sm:h-[380px] lg:h-[460px]',
  className = '',
}) => {
  const [imageError, setImageError] = useState(false);
  const [splitPercent, setSplitPercent] = useState<number>(42);

  return (
    <div className={`relative w-full overflow-hidden border border-[#EAEAEA] bg-white ${heightClass} ${className}`}>
      {/* Layer 1 (Base Left): Clean White + Technical Black Ink Concept Sketch */}
      <div className="absolute inset-0 bg-white">
        <div
          className="absolute inset-0 opacity-95"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 25%, rgba(242,241,237,0.8) 0%, rgba(255,255,255,1) 65%)',
          }}
        />
        <TechnicalSketch theme={sketchTheme} />
      </div>

      {/* Layer 2 (Right): Photorealistic Completed Reality with Horizontal Transition Mask */}
      {!imageError && (
        <div
          className="absolute inset-0 transition-opacity duration-200"
          style={
            interactiveCompare
              ? {
                  WebkitMaskImage: `linear-gradient(90deg, rgba(0,0,0,0) ${Math.max(
                    0,
                    splitPercent - 14
                  )}%, rgba(0,0,0,0.55) ${splitPercent}%, rgba(0,0,0,1) ${Math.min(
                    100,
                    splitPercent + 16
                  )}%)`,
                  maskImage: `linear-gradient(90deg, rgba(0,0,0,0) ${Math.max(
                    0,
                    splitPercent - 14
                  )}%, rgba(0,0,0,0.55) ${splitPercent}%, rgba(0,0,0,1) ${Math.min(
                    100,
                    splitPercent + 16
                  )}%)`,
                }
              : undefined
          }
        >
          <img
            src={imageUrl}
            alt={imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className={`w-full h-full object-cover ${
              interactiveCompare ? '' : 'sketch-reality-photo-mask'
            }`}
          />
        </div>
      )}

      {/* Middle subtle architectural drafting overlay lines reinforcing Stage 2: Engineering */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[38%] right-[38%] hidden md:block border-x border-[#171717]/10"
      />

      {interactiveCompare && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-px bg-[#F07824]"
            style={{ left: `${splitPercent}%` }}
          >
            <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-[#171717] border border-[#F07824] flex items-center justify-center text-white text-[10px] font-mono">
              ↔
            </div>
          </div>
          <label className="sr-only" htmlFor="sketch-to-reality-slider">
            Adjust Sketch to Reality Blend Position
          </label>
          <input
            id="sketch-to-reality-slider"
            type="range"
            min={15}
            max={85}
            value={splitPercent}
            onChange={(e) => setSplitPercent(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
            aria-label="Adjust Sketch to Reality Blend Position"
          />
        </>
      )}

      {stageLabels && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-4 sm:px-6 py-3 bg-gradient-to-t from-white/90 via-white/60 to-transparent md:from-transparent md:via-transparent">
          <div className="bg-white/95 border border-[#EAEAEA] px-2.5 py-1 text-[11px] font-mono tracking-wider uppercase text-[#171717]">
            <span className="text-[#F07824] mr-1.5">01</span>CONCEPT
          </div>
          <div className="hidden sm:block bg-white/95 border border-[#EAEAEA] px-2.5 py-1 text-[11px] font-mono tracking-wider uppercase text-[#444444]">
            <span className="text-[#F07824] mr-1.5">02</span>ENGINEERING
          </div>
          <div className="bg-[#171717]/90 text-white px-2.5 py-1 text-[11px] font-mono tracking-wider uppercase">
            <span className="text-[#F07824] mr-1.5">03</span>REALITY
          </div>
        </div>
      )}
    </div>
  );
};
