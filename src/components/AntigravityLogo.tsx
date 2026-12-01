import React, { useId } from "react";

export interface AntigravityLogoProps {
  size?: number;
  variant?: "color" | "mono";
  glow?: boolean;
  tilt3D?: { rotateX?: number; rotateY?: number };
  className?: string;
}

/**
 * Authentic Google Antigravity aerodynamic curved arch ribbon ("Λ" wing)
 * matching the official multi-stop coral-orange-gold apex -> cyan -> royal-blue gradient,
 * enhanced with multi-layer 3D bevel depth and specular glass rim lighting.
 */
export const AntigravityLogo: React.FC<AntigravityLogoProps> = ({
  size = 76,
  variant = "color",
  glow = true,
  tilt3D,
  className = "",
}) => {
  const uid = useId().replace(/:/g, "");

  // Smooth aerodynamic parabolic arch with thick sculpted crown and flared wing-tips
  const archPath =
    "M 50 9 " +
    "C 61 9, 69 24, 79 50 " +
    "C 84 63, 88 73, 93 81 " +
    "C 94.8 83.8, 92.6 86.5, 89.4 85.4 " +
    "C 84.5 83.8, 79.5 76.5, 73.5 66.5 " +
    "C 65.5 53.2, 58.5 45.5, 50 45.5 " +
    "C 41.5 45.5, 34.5 53.2, 26.5 66.5 " +
    "C 20.5 76.5, 15.5 83.8, 10.6 85.4 " +
    "C 7.4 86.5, 5.2 83.8, 7 81 " +
    "C 12 73, 16 63, 21 50 " +
    "C 31 24, 39 9, 50 9 Z";

  const transform3D = tilt3D
    ? `perspective(600px) rotateX(${tilt3D.rotateX ?? 0}deg) rotateY(${
        tilt3D.rotateY ?? 0
      }deg)`
    : undefined;

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 ${className}`}
      style={{
        width: size,
        height: size,
        transform: transform3D,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 96"
        fill="none"
        className="relative overflow-visible"
        style={
          glow && variant === "color"
            ? {
                filter:
                  "drop-shadow(0 6px 18px rgba(59, 130, 246, 0.45)) drop-shadow(0 -2px 14px rgba(249, 115, 22, 0.28))",
              }
            : undefined
        }
      >
        <defs>
          {/* Base Royal-to-Sky Blue Body Gradient */}
          <linearGradient
            id={`agBase_${uid}`}
            x1="50"
            y1="10"
            x2="50"
            y2="86"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="48%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>

          {/* Warm Coral-Red-Orange-Amber Apex Radial Glow (exact match to reference) */}
          <radialGradient
            id={`agApexWarm_${uid}`}
            cx="55"
            cy="15"
            r="34"
            fx="56"
            fy="13"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="34%" stopColor="#f97316" />
            <stop offset="62%" stopColor="#facc15" stopOpacity="0.88" />
            <stop offset="84%" stopColor="#38bdf8" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </radialGradient>

          {/* Cool Cyan-Mint Left Shoulder Glow */}
          <radialGradient
            id={`agLeftCyan_${uid}`}
            cx="35"
            cy="28"
            r="32"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.72" />
            <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </radialGradient>

          {/* Monochrome Metallic Studio Gradient */}
          <linearGradient
            id={`agMono_${uid}`}
            x1="50"
            y1="9"
            x2="50"
            y2="86"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.58" />
            <stop offset="55%" stopColor="#475569" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#1e293b" stopOpacity="0.18" />
          </linearGradient>

          {/* 3D Top Specular Highlight Gradient */}
          <linearGradient
            id={`agRim_${uid}`}
            x1="25"
            y1="8"
            x2="75"
            y2="84"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
            <stop offset="40%" stopColor="#ffffff" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.32" />
          </linearGradient>

          <clipPath id={`agClip_${uid}`}>
            <path d={archPath} />
          </clipPath>
        </defs>

        {/* Subtle 3D Extruded Depth Shadow Layer */}
        <path
          d={archPath}
          transform="translate(0, 3.2)"
          fill={variant === "color" ? "rgba(15, 23, 42, 0.72)" : "rgba(0, 0, 0, 0.5)"}
        />
        {variant === "color" && (
          <path
            d={archPath}
            transform="translate(0, 1.8)"
            fill="#1d4ed8"
            opacity="0.55"
          />
        )}

        {/* Clipped Multi-Stop Mesh Surface */}
        <g clipPath={`url(#agClip_${uid})`}>
          {variant === "color" ? (
            <>
              <rect x="0" y="0" width="100" height="96" fill={`url(#agBase_${uid})`} />
              <rect x="0" y="0" width="100" height="96" fill={`url(#agLeftCyan_${uid})`} />
              <rect x="0" y="0" width="100" height="96" fill={`url(#agApexWarm_${uid})`} />
              {/* Inner Vault Depth Shading for 3D Sculpted Curvature */}
              <ellipse
                cx="50"
                cy="54"
                rx="26"
                ry="14"
                fill="rgba(15, 23, 42, 0.28)"
              />
            </>
          ) : (
            <rect x="0" y="0" width="100" height="96" fill={`url(#agMono_${uid})`} />
          )}
        </g>

        {/* Crisp 3D Specular Bevel Rim */}
        <path
          d={archPath}
          stroke={`url(#agRim_${uid})`}
          strokeWidth={variant === "color" ? "1.15" : "0.9"}
        />
      </svg>
    </div>
  );
};
