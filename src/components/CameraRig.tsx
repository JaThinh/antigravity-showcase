import React from "react";
import { useCurrentFrame } from "remotion";

export interface MacroZoomConfig {
  /** 0 = normal view, 1 = fully zoomed in on (focusX, focusY) */
  progress: number;
  /** Target X in 1920x1080 canvas coordinates */
  focusX: number;
  /** Target Y in 1920x1080 canvas coordinates */
  focusY: number;
  /** Peak zoom multiplier when progress = 1 (default 2.6) */
  zoomScale?: number;
}

export interface CameraRigProps {
  children: React.ReactNode;
  perspective?: number;
  scale?: number;
  x?: number;
  y?: number;
  z?: number;
  rotateX?: number;
  rotateY?: number;
  rotateZ?: number;
  macroZoom?: MacroZoomConfig;
  /** Renders a receding 3D perspective floor grid plane beneath the stage */
  showHorizonGrid?: boolean;
  gridColor?: string;
  /** Renders floating 3D parallax photon particles across negative and positive Z-depths */
  ambientParticles?: boolean;
  particleColor?: string;
  className?: string;
  style?: React.CSSProperties;
}

const DEPTH_PARTICLES = Array.from({ length: 20 }, (_, i) => {
  const hx = ((Math.sin(i * 173.3) * 43758.5453) % 1 + 1) % 1;
  const hy = ((Math.sin(i * 289.7) * 29481.1357) % 1 + 1) % 1;
  const hz = ((Math.sin(i * 97.1) * 19384.7731) % 1 + 1) % 1;
  return {
    x: (hx - 0.5) * 1760,
    y: (hy - 0.5) * 960,
    z: -240 + hz * 390, // Spans -240px behind stage to +150px in front of stage
    size: 2 + (i % 4) * 1.4,
    phase: i * 1.15,
  };
});

export const CameraRig: React.FC<CameraRigProps> = ({
  children,
  perspective = 1350,
  scale = 1,
  x = 0,
  y = 0,
  z = 0,
  rotateX = 0,
  rotateY = 0,
  rotateZ = 0,
  macroZoom,
  showHorizonGrid = false,
  gridColor = "rgba(56, 189, 248, 0.14)",
  ambientParticles = false,
  particleColor = "#38bdf8",
  className = "",
  style,
}) => {
  const frame = useCurrentFrame();
  const macroProgress = macroZoom ? Math.max(0, Math.min(1, macroZoom.progress)) : 0;
  const peakZoom = macroZoom?.zoomScale ?? 2.6;
  const macroScale = 1 + (peakZoom - 1) * macroProgress;

  // Smooth optical dolly centering (focusX, focusY) -> (960, 540)
  const macroPanX = macroZoom ? (960 - macroZoom.focusX) * macroProgress : 0;
  const macroPanY = macroZoom ? (540 - macroZoom.focusY) * macroProgress : 0;

  const combinedScale = scale * macroScale;

  return (
    <div
      className={`relative w-[1920px] h-[1080px] overflow-hidden select-none ${className}`}
      style={{
        transformOrigin: "50% 50%",
        transform: `scale(${combinedScale}) translate3d(${x + macroPanX}px, ${y + macroPanY}px, 0px)`,
        willChange: "transform",
        ...style,
      }}
    >
      <div
        className="w-full h-full flex items-center justify-center"
        style={{
          perspective: `${perspective}px`,
          perspectiveOrigin: "50% 50%",
        }}
      >
        <div
          className="relative w-full h-full flex items-center justify-center"
          style={{
            transformStyle: "preserve-3d",
            transform: `translateZ(${z}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`,
            willChange: "transform",
          }}
        >
          {/* True 3D Receding Horizon Floor Grid */}
          {showHorizonGrid && (
            <div
              className="pointer-events-none absolute w-[2600px] h-[1600px]"
              style={{
                transform: "translateY(430px) translateZ(-320px) rotateX(80deg)",
                backgroundImage: `
                  linear-gradient(to right, ${gridColor} 1px, transparent 1px),
                  linear-gradient(to bottom, ${gridColor} 1px, transparent 1px)
                `,
                backgroundSize: "68px 68px",
                maskImage:
                  "radial-gradient(ellipse 55% 50% at 50% 50%, black 10%, transparent 72%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 55% 50% at 50% 50%, black 10%, transparent 72%)",
              }}
            />
          )}

          {/* True 3D Multi-Depth Parallax Particles */}
          {ambientParticles &&
            DEPTH_PARTICLES.map((p, idx) => {
              const floatY = Math.sin(frame * 0.03 + p.phase) * 14;
              const floatX = Math.cos(frame * 0.024 + p.phase) * 10;
              const alpha = 0.22 + 0.38 * (0.5 + 0.5 * Math.sin(frame * 0.06 + p.phase));
              return (
                <div
                  key={idx}
                  className="pointer-events-none absolute rounded-full"
                  style={{
                    width: p.size,
                    height: p.size,
                    backgroundColor: particleColor,
                    opacity: alpha,
                    boxShadow: `0 0 ${p.size * 4}px ${particleColor}`,
                    transform: `translate3d(${p.x + floatX}px, ${p.y + floatY}px, ${p.z}px)`,
                  }}
                />
              );
            })}

          {children}
        </div>
      </div>
    </div>
  );
};
