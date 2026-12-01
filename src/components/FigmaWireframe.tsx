import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export interface FigmaWireframeProps {
  children: React.ReactNode;
  /** Pixel dimension pill text, e.g. "1280 x 56" */
  dimensions: string;
  /** Optional Figma frame/layer label in top-left */
  label?: string;
  /** Scene-local frame when wireframe box draws in */
  drawStartFrame?: number;
  /** Scene-local frame when real child UI fades in */
  uiRevealFrame?: number;
  /** Resting wireframe overlay opacity after child UI is revealed */
  settledWireframeOpacity?: number;
  /** Resting 3D Z-elevation in pixels */
  zElevation?: number;
  /** Accent color for the dimension pill */
  pillColor?: string;
  /** Placement of pixel dimension pill */
  pillPosition?: "bottom" | "top-right";
  className?: string;
  style?: React.CSSProperties;
}

export const FigmaWireframe: React.FC<FigmaWireframeProps> = ({
  children,
  dimensions,
  label,
  drawStartFrame = 0,
  uiRevealFrame = 45,
  settledWireframeOpacity = 0.42,
  zElevation = 22,
  pillColor = "#ffffff",
  pillPosition = "bottom",
  className = "",
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const boxEntrance = spring({
    frame: frame - drawStartFrame,
    fps,
    config: { damping: 18, stiffness: 145, mass: 0.75 },
  });

  const boxOpacity = interpolate(
    frame,
    [drawStartFrame, drawStartFrame + 12],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const uiOpacity = interpolate(
    frame,
    [uiRevealFrame, uiRevealFrame + 24],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Exploded 3D assembly: starts higher in Z-depth during wireframe stage, locks cleanly into zElevation
  const dynamicZ = interpolate(
    frame,
    [drawStartFrame, drawStartFrame + 22, uiRevealFrame, uiRevealFrame + 32],
    [zElevation + 58, zElevation + 26, zElevation + 26, zElevation],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const wireOverlayOpacity = interpolate(
    frame,
    [uiRevealFrame + 8, uiRevealFrame + 38],
    [1, settledWireframeOpacity],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const blueprintGridOpacity = interpolate(
    frame,
    [drawStartFrame, drawStartFrame + 14, uiRevealFrame, uiRevealFrame + 20],
    [0, 0.7, 0.7, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const boxScale = interpolate(boxEntrance, [0, 1], [0.95, 1]);
  const isWhitePill = pillColor === "#ffffff";

  return (
    <div
      className={`relative ${className}`}
      style={{
        opacity: boxOpacity,
        transformStyle: "preserve-3d",
        transform: `translateZ(${dynamicZ}px) scale(${boxScale})`,
        boxShadow: "0 22px 48px rgba(0, 0, 0, 0.62)",
        ...style,
      }}
    >
      {/* Real Child UI */}
      <div
        className="w-full h-full"
        style={{
          opacity: uiOpacity,
          transformStyle: "preserve-3d",
        }}
      >
        {children}
      </div>

      {/* Dark Schematic Wireframe Surface before UI Reveal */}
      {blueprintGridOpacity > 0.01 && (
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] bg-[#0c101a]/90"
          style={{
            opacity: blueprintGridOpacity,
            backgroundImage: `
              linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)
            `,
            backgroundSize: "24px 24px",
          }}
        />
      )}

      {/* 1px Crisp White Figma Bounding Border Floating Slightly Above Child UI in 3D (+8px Z) */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{
          border: "1px solid rgba(255, 255, 255, 0.92)",
          opacity: wireOverlayOpacity,
          transform: "translateZ(8px)",
        }}
      >
        {/* Optional Layer Label */}
        {label && (
          <div className="absolute -top-5 left-0 flex items-center gap-1.5 text-[10px] font-mono tracking-tight text-sky-300/90 whitespace-nowrap">
            <span className="inline-block w-2 h-2 border border-sky-400 bg-sky-500/30" />
            <span>{label}</span>
          </div>
        )}

        {/* 4 Corner Square Anchor Handles with subtle blue Figma selection glow */}
        <div
          className="absolute -top-[4px] -left-[4px] w-[8px] h-[8px] bg-white border-[1.5px] border-[#3b82f6]"
          style={{ boxShadow: "0 0 8px rgba(59,130,246,0.9)" }}
        />
        <div
          className="absolute -top-[4px] -right-[4px] w-[8px] h-[8px] bg-white border-[1.5px] border-[#3b82f6]"
          style={{ boxShadow: "0 0 8px rgba(59,130,246,0.9)" }}
        />
        <div
          className="absolute -bottom-[4px] -left-[4px] w-[8px] h-[8px] bg-white border-[1.5px] border-[#3b82f6]"
          style={{ boxShadow: "0 0 8px rgba(59,130,246,0.9)" }}
        />
        <div
          className="absolute -bottom-[4px] -right-[4px] w-[8px] h-[8px] bg-white border-[1.5px] border-[#3b82f6]"
          style={{ boxShadow: "0 0 8px rgba(59,130,246,0.9)" }}
        />

        {/* Crisp Pixel Dimension Pill (matching reference video's crisp white/accent badge) */}
        <div
          className={`absolute px-2 py-[2px] rounded-[4px] text-[10px] font-mono font-bold whitespace-nowrap ${
            pillPosition === "bottom"
              ? "-bottom-[12px] left-1/2 -translate-x-1/2"
              : "-top-[12px] right-3"
          }`}
          style={{
            backgroundColor: pillColor,
            color: isWhitePill ? "#090d16" : "#ffffff",
            boxShadow: isWhitePill
              ? "0 4px 14px rgba(0,0,0,0.65), 0 0 10px rgba(255,255,255,0.35)"
              : `0 4px 14px rgba(0,0,0,0.65), 0 0 12px ${pillColor}77`,
          }}
        >
          {dimensions}
        </div>
      </div>
    </div>
  );
};
