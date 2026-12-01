import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AntigravityLogo } from "../components/AntigravityLogo";

const COSMIC_STARS_3D = Array.from({ length: 130 }, (_, i) => {
  const sx = ((Math.sin(i * 137.5) * 43758.5453) % 1 + 1) % 1;
  const sy = ((Math.sin(i * 293.1) * 28471.9137) % 1 + 1) % 1;
  const r = 0.65 + (i % 4) * 0.55;
  const warm = i % 3 === 0;
  return { x: sx * 1920, y: sy * 1080, r, warm, phase: i * 0.9 };
});

const KINETIC_WORDS = ["Build", "Swarm", "Code"] as const;

export const Scene6Finale: React.FC = () => {
  const frame = useCurrentFrame(); // Local 0..720
  const globalFrame = 2280 + frame; // Global 2280..3000
  const { fps } = useVideoConfig();

  const sceneEnterOpacity = interpolate(globalFrame, [2280, 2306], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Slow Ken Burns zoom on Rich Cosmic Pillars Nebula (scale: 1.0 -> 1.14)
  const nebulaScale = interpolate(globalFrame, [2280, 3000], [1.0, 1.14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // =========================================================================
  // PHASE 1: Beat-Synced 3D Cylindrical Drum-Roll Typography (2280 - 2680)
  // =========================================================================
  const lockupPhaseOpacity = interpolate(
    globalFrame,
    [2295, 2320, 2672, 2684],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const beat1 = spring({
    frame: globalFrame - 2440,
    fps,
    config: { damping: 16, stiffness: 140, mass: 0.8 },
  });
  const beat2 = spring({
    frame: globalFrame - 2560,
    fps,
    config: { damping: 16, stiffness: 140, mass: 0.8 },
  });
  const drumIndex =
    (globalFrame >= 2440 ? beat1 : 0) + (globalFrame >= 2560 ? beat2 : 0);

  const firstWordEntrance = interpolate(globalFrame, [2316, 2336], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // =========================================================================
  // PHASE 2: At Frame 2680, Three Words Orbit Inward in 3D Vortex & Collide
  // =========================================================================
  const orbitCollapseProgress = interpolate(globalFrame, [2680, 2736], [0, 1], {
    easing: Easing.bezier(0.35, 0, 0.85, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const orbitWordsOpacity = interpolate(
    globalFrame,
    [2678, 2688, 2730, 2739],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // PHASE 3: Bright White 4-Point SVG Starburst Lens Flare (scale: 0 -> 3 -> 0)
  // =========================================================================
  const starburstScale = interpolate(
    globalFrame,
    [2730, 2750, 2794],
    [0, 3, 0],
    {
      easing: Easing.bezier(0.22, 1, 0.36, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const starburstRotation = interpolate(globalFrame, [2730, 2794], [-24, 72], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const flashVeilOpacity = interpolate(
    globalFrame,
    [2734, 2748, 2780],
    [0, 0.72, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // PHASE 4: Final Hero Reveal — Antigravity 2.0 + BUILD WHAT YOU WANT (t_45_6.png)
  // =========================================================================
  const finaleRevealSpring = spring({
    frame: globalFrame - 2746,
    fps,
    config: { damping: 20, stiffness: 110, mass: 0.95 },
  });

  const finaleOpacity = interpolate(globalFrame, [2744, 2768], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const finaleDriftScale = interpolate(globalFrame, [2746, 3000], [0.96, 1.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const finaleSubtitleTracking = interpolate(
    globalFrame,
    [2756, 2980],
    [0.26, 0.38],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      className="bg-[#02050c] overflow-hidden flex items-center justify-center"
      style={{ opacity: sceneEnterOpacity, perspective: "1200px" }}
    >
      {/* Eagle-Nebula Cosmic Pillars matching t_39_5.png & t_45_6.png */}
      <div
        className="absolute inset-0"
        style={{
          transform: `scale(${nebulaScale})`,
          transformOrigin: "50% 50%",
          background: `
            radial-gradient(circle 140px at 32% 62%, rgba(224, 242, 254, 0.65) 0%, rgba(56, 189, 248, 0.38) 38%, transparent 74%),
            radial-gradient(circle 85px at 50% 63%, rgba(186, 230, 253, 0.48) 0%, rgba(37, 99, 235, 0.28) 45%, transparent 78%),
            radial-gradient(ellipse 46% 24% at 62% 38%, rgba(245, 158, 11, 0.52) 0%, rgba(217, 119, 6, 0.25) 48%, transparent 76%),
            radial-gradient(ellipse 38% 30% at 44% 42%, rgba(251, 191, 36, 0.36) 0%, rgba(30, 64, 175, 0.22) 56%, transparent 80%),
            radial-gradient(ellipse 55% 48% at 35% 68%, rgba(29, 78, 216, 0.42) 0%, rgba(12, 74, 110, 0.24) 50%, transparent 78%),
            conic-gradient(from 205deg at 48% 52%, #02040a 0deg, #071936 92deg, #2b1706 180deg, #061329 280deg, #02040a 360deg)
          `,
        }}
      >
        <svg
          className="w-full h-full opacity-45 mix-blend-screen"
          viewBox="0 0 1920 1080"
        >
          <defs>
            <filter id="eagleNebulaClip" x="0%" y="0%" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.0035 0.0058"
                numOctaves="5"
                seed="23"
              />
              <feColorMatrix
                type="matrix"
                values="
                  0.9  0.15 0    0 -0.2
                  0.38 0.36 0.1  0 -0.15
                  0.1  0.38 0.88 0 -0.1
                  0    0    0    0.78 0"
              />
            </filter>
          </defs>
          <rect width="1920" height="1080" filter="url(#eagleNebulaClip)" />
        </svg>

        {/* Dark Cosmic Pillar Silhouette Ridge matching t_39_5.png center-bottom */}
        <svg
          className="pointer-events-none absolute inset-0 w-full h-full opacity-75"
          viewBox="0 0 1920 1080"
          preserveAspectRatio="none"
        >
          <path
            d="M 620 1080 Q 720 720 820 580 Q 860 520 960 560 Q 1015 445 1055 470 Q 1120 590 1280 540 Q 1540 420 1920 480 L 1920 1080 Z"
            fill="rgba(3, 6, 15, 0.65)"
            style={{ filter: "blur(26px)" }}
          />
        </svg>

        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 82% 74% at 50% 50%, transparent 42%, rgba(1, 3, 8, 0.86) 100%)",
          }}
        />

        <svg className="pointer-events-none absolute inset-0 w-full h-full">
          {COSMIC_STARS_3D.map((star, i) => {
            const tw = 0.28 + 0.72 * (0.5 + 0.5 * Math.sin(frame * 0.07 + star.phase));
            return (
              <circle
                key={i}
                cx={star.x}
                cy={star.y}
                r={star.r}
                fill={star.warm ? "#fde68a" : "#e0f2fe"}
                opacity={tw}
              />
            );
          })}
        </svg>
      </div>

      {/* PHASE 1: Authentic Antigravity Logo + 3D Cylindrical Drum-Roll Serif Words */}
      {globalFrame < 2686 && (
        <div
          className="relative z-10 flex items-center justify-center gap-6"
          style={{
            opacity: lockupPhaseOpacity,
            transformStyle: "preserve-3d",
          }}
        >
          <div className="flex items-center gap-5" style={{ transform: "translateZ(30px)" }}>
            <AntigravityLogo size={74} />
            <span
              className="text-[82px] text-white leading-none tracking-[-0.02em]"
              style={{
                fontFamily: "Georgia, 'Playfair Display', 'Times New Roman', serif",
                textShadow: "0 10px 40px rgba(0, 0, 0, 0.88)",
              }}
            >
              Antigravity
            </span>
          </div>

          <div
            className="relative w-[310px] h-[120px] flex items-center justify-start"
            style={{
              opacity: firstWordEntrance,
              perspective: "700px",
              transformStyle: "preserve-3d",
            }}
          >
            {KINETIC_WORDS.map((word, idx) => {
              const offset = idx - drumIndex;
              const angleDeg = offset * -58;
              const rad = (angleDeg * Math.PI) / 180;
              const radius = 64;
              const y3d = -Math.sin(rad) * radius;
              const z3d = Math.cos(rad) * radius - radius;
              const wordAlpha = interpolate(
                Math.abs(offset),
                [0, 0.75, 1.25],
                [1, 0.34, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              );

              if (wordAlpha <= 0.01) return null;

              return (
                <span
                  key={word}
                  className="absolute left-2 pr-4 text-[84px] italic font-normal leading-none bg-gradient-to-b from-amber-200 via-amber-400 to-orange-500 bg-clip-text text-transparent select-none"
                  style={{
                    fontFamily: "Georgia, 'Playfair Display', 'Times New Roman', serif",
                    opacity: wordAlpha,
                    transform: `translate3d(0px, ${y3d}px, ${z3d}px) rotateX(${angleDeg}deg)`,
                    filter: `blur(${Math.abs(offset) * 2.2}px) drop-shadow(0 8px 26px rgba(245, 158, 11, 0.45))`,
                  }}
                >
                  {word}
                </span>
              );
            })}
          </div>
        </div>
      )}

      {/* PHASE 2: At Frame 2680, "Build", "Swarm", "Code" Orbit Inward & Collide */}
      {globalFrame >= 2678 && globalFrame < 2742 && (
        <div
          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
          style={{
            opacity: orbitWordsOpacity,
            perspective: "1000px",
            transformStyle: "preserve-3d",
          }}
        >
          {KINETIC_WORDS.map((word, idx) => {
            const baseTheta = (idx * Math.PI * 2) / 3 - Math.PI / 2;
            const theta = baseTheta + orbitCollapseProgress * Math.PI * 2.25;
            const radiusX = (1 - orbitCollapseProgress) * 440;
            const radiusY = (1 - orbitCollapseProgress) * 190;
            const zVortex = Math.sin(theta) * (1 - orbitCollapseProgress) * 220;
            const wx = Math.cos(theta) * radiusX;
            const wy = Math.sin(theta) * radiusY;
            const wScale = 1.08 - orbitCollapseProgress * 0.68;

            return (
              <span
                key={word}
                className="absolute pr-4 text-[72px] italic bg-gradient-to-r from-amber-200 via-amber-400 to-orange-500 bg-clip-text text-transparent"
                style={{
                  fontFamily: "Georgia, 'Playfair Display', 'Times New Roman', serif",
                  transform: `translate3d(${wx}px, ${wy}px, ${zVortex}px) scale(${wScale})`,
                  filter: `blur(${orbitCollapseProgress * 3.5}px) drop-shadow(0 0 26px rgba(251,191,36,0.8))`,
                }}
              >
                {word}
              </span>
            );
          })}
        </div>
      )}

      {/* PHASE 3: Bright White 4-Point SVG Starburst Lens Flare */}
      {starburstScale > 0.01 && (
        <div className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center">
          <div
            className="absolute h-[4px] rounded-full bg-white"
            style={{
              width: `${starburstScale * 640}px`,
              opacity: Math.min(1, starburstScale * 0.65),
              boxShadow:
                "0 0 35px 8px rgba(255,255,255,0.9), 0 0 85px 16px rgba(56,189,248,0.7)",
            }}
          />
          <svg
            width="360"
            height="360"
            viewBox="-180 -180 360 360"
            fill="none"
            style={{
              transform: `scale(${starburstScale}) rotate(${starburstRotation}deg)`,
              filter:
                "drop-shadow(0 0 32px rgba(255,255,255,0.95)) drop-shadow(0 0 65px rgba(251,191,36,0.8))",
            }}
          >
            <defs>
              <radialGradient id="starCoreClip" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                <stop offset="35%" stopColor="#fef3c7" stopOpacity="0.85" />
                <stop offset="70%" stopColor="#38bdf8" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="0" cy="0" r="95" fill="url(#starCoreClip)" />
            <path
              d="M 0 -170 Q 10 -12 170 0 Q 10 12 0 170 Q -10 12 -170 0 Q -10 -12 0 -170 Z"
              fill="#ffffff"
            />
            <path
              d="M 0 -75 Q 5 -6 75 0 Q 5 6 0 75 Q -5 6 -75 0 Q -5 -6 0 -75 Z"
              fill="#fef3c7"
              transform="rotate(45)"
              opacity="0.85"
            />
          </svg>
        </div>
      )}

      {flashVeilOpacity > 0.01 && (
        <div
          className="pointer-events-none absolute inset-0 z-30 bg-white"
          style={{ opacity: flashVeilOpacity }}
        />
      )}

      {/* PHASE 4: Final Hero Reveal — Antigravity 2.0 & BUILD WHAT YOU WANT (matching t_45_6.png!) */}
      {globalFrame >= 2744 && (
        <div
          className="relative z-20 flex flex-col items-center justify-center"
          style={{
            opacity: finaleOpacity,
            transformStyle: "preserve-3d",
            transform: `scale(${finaleDriftScale * (0.9 + finaleRevealSpring * 0.1)})`,
          }}
        >
          {/* Steep Top-Left to Bottom-Right Cosmic Orbital Ring matching t_45_6.png */}
          <div
            className="pointer-events-none absolute flex items-center justify-center"
            style={{
              transform: "rotateZ(42deg) rotateX(68deg)",
            }}
          >
            <svg width="1020" height="1020" viewBox="0 0 1020 1020" fill="none">
              <circle
                cx="510"
                cy="510"
                r="450"
                stroke="rgba(255, 255, 255, 0.24)"
                strokeWidth="1.5"
              />
              <circle
                cx="510"
                cy="510"
                r="395"
                stroke="rgba(251, 191, 36, 0.16)"
                strokeWidth="1"
              />
            </svg>
          </div>

          <div
            className="flex items-center gap-6"
            style={{ transform: "translateZ(42px)" }}
          >
            <AntigravityLogo
              size={88}
              tilt3D={{
                rotateX: Math.sin(frame * 0.035) * 4,
                rotateY: Math.cos(frame * 0.03) * 6,
              }}
            />

            <h1
              className="text-[102px] leading-none font-normal text-white tracking-[-0.02em]"
              style={{
                fontFamily: "Georgia, 'Playfair Display', 'Times New Roman', serif",
                textShadow: "0 14px 50px rgba(0, 0, 0, 0.88)",
              }}
            >
              Antigravity
            </h1>
          </div>

          <p
            className="mt-8 text-[18px] font-medium uppercase text-white/95"
            style={{
              letterSpacing: `${finaleSubtitleTracking}em`,
              transform: "translateZ(30px)",
              textShadow: "0 4px 24px rgba(0, 0, 0, 0.9)",
            }}
          >
            BUILD WHAT YOU WANT
          </p>

          <div
            className="mt-5 flex items-center gap-4 text-[12px] font-medium uppercase tracking-[0.34em] text-amber-200/85"
            style={{
              transform: "translateZ(26px)",
              textShadow: "0 2px 16px rgba(0, 0, 0, 0.95)",
            }}
          >
            <span className="w-8 h-[1px] bg-amber-300/45" />
            <span>PHẠM LÊ GIA THỊNH</span>
            <span className="w-8 h-[1px] bg-amber-300/45" />
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
