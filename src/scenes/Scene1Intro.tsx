import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { AntigravityLogo } from "../components/AntigravityLogo";

const INTRO_STARS = Array.from({ length: 42 }, (_, i) => {
  const sx = ((Math.sin(i * 151.3) * 43758.5453) % 1 + 1) % 1;
  const sy = ((Math.sin(i * 277.9) * 19473.3189) % 1 + 1) % 1;
  const sz = -160 + (((Math.sin(i * 63.7) * 9841.17) % 1 + 1) % 1) * 240;
  return { x: (sx - 0.5) * 1860, y: (sy - 0.5) * 1040, z: sz, r: 0.9 + (i % 3) * 0.65 };
});

export const Scene1Intro: React.FC = () => {
  const frame = useCurrentFrame(); // Global frames 0 - 150
  const { fps } = useVideoConfig();

  // Subtle scale drift 0.95 -> 1.04 across frames 0 - 150
  const titleScale = interpolate(frame, [0, 150], [0.95, 1.04], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Reveal from blur(16px) to blur(0px)
  const revealBlur = interpolate(frame, [4, 50], [16, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const revealOpacity = interpolate(frame, [0, 36], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtitle letterSpacing expanding from 0.15em to 0.38em
  const subtitleTracking = interpolate(frame, [16, 136], [0.15, 0.38], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subtitleOpacity = interpolate(frame, [22, 62], [0, 0.82], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Steep top-left to bottom-right diagonal orbital ring matching t_01_2.png
  const ringEntrance = spring({
    frame: frame - 2,
    fps,
    config: { damping: 24, stiffness: 85, mass: 1.1 },
  });

  const ringOpacity = interpolate(frame, [0, 44], [0, 0.55], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const stageRotateX = interpolate(frame, [0, 150], [4, -2.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stageRotateY = interpolate(frame, [0, 150], [-4, 3.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const sceneExitOpacity = interpolate(frame, [134, 150], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const orbitAngle = (frame / 150) * Math.PI * 1.4 - 1.2;
  const photonX = 500 + Math.cos(orbitAngle) * 415;
  const photonY = 500 + Math.sin(orbitAngle) * 415;

  return (
    <AbsoluteFill
      className="bg-[#050608] overflow-hidden flex items-center justify-center"
      style={{
        opacity: sceneExitOpacity,
        perspective: "1300px",
      }}
    >
      {/* Subtle Ambient Deep Core Glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 46% 36% at 50% 50%, rgba(30, 58, 138, 0.12) 0%, rgba(6, 7, 10, 0) 72%)",
        }}
      />

      {/* True 3D Stage */}
      <div
        className="relative w-full h-full flex items-center justify-center"
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateX(${stageRotateX}deg) rotateY(${stageRotateY}deg)`,
        }}
      >
        {/* 3D Depth Micro-Stars matching t_01_2.png */}
        {INTRO_STARS.map((s, idx) => (
          <div
            key={idx}
            className="pointer-events-none absolute rounded-full bg-slate-200"
            style={{
              width: s.r * 2,
              height: s.r * 2,
              opacity: 0.14 + 0.3 * (0.5 + 0.5 * Math.sin(frame * 0.08 + idx)),
              transform: `translate3d(${s.x}px, ${s.y}px, ${s.z}px)`,
            }}
          />
        ))}

        {/* Top-Left to Bottom-Right Diagonal 3D Orbital Halo Ring (exact orientation of t_01_2.png) */}
        <div
          className="pointer-events-none absolute flex items-center justify-center"
          style={{
            opacity: ringOpacity,
            transformStyle: "preserve-3d",
            transform: `rotateZ(46deg) rotateX(70deg) scale(${
              0.88 + ringEntrance * 0.12
            })`,
          }}
        >
          <svg width="980" height="980" viewBox="0 0 1000 1000" fill="none">
            <defs>
              <linearGradient id="clipRingGrad" x1="100" y1="150" x2="900" y2="850" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.15" />
                <stop offset="35%" stopColor="#cbd5e1" stopOpacity="0.45" />
                <stop offset="65%" stopColor="#60a5fa" stopOpacity="0.38" />
                <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.12" />
              </linearGradient>
              <radialGradient id="clipPhoton" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                <stop offset="40%" stopColor="#93c5fd" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
              </radialGradient>
            </defs>

            <circle
              cx="500"
              cy="500"
              r="415"
              stroke="rgba(148, 163, 184, 0.12)"
              strokeWidth="22"
            />
            <circle
              cx="500"
              cy="500"
              r="415"
              stroke="url(#clipRingGrad)"
              strokeWidth="2"
            />
            <circle
              cx="500"
              cy="500"
              r="365"
              stroke="rgba(148, 163, 184, 0.18)"
              strokeWidth="1"
            />
            <circle cx={photonX} cy={photonY} r="18" fill="url(#clipPhoton)" />
            <circle cx={photonX} cy={photonY} r="3" fill="#ffffff" />
          </svg>
        </div>

        {/* Centered Authentic Antigravity Logo + Serif Lockup */}
        <div
          className="relative z-10 flex flex-col items-center justify-center"
          style={{
            transform: `translateZ(42px) scale(${titleScale})`,
            opacity: revealOpacity,
            filter: `blur(${revealBlur}px)`,
          }}
        >
          <div className="flex items-center gap-6">
            <AntigravityLogo
              size={82}
              tilt3D={{
                rotateX: Math.sin(frame * 0.04) * 4,
                rotateY: Math.cos(frame * 0.035) * 6,
              }}
            />

            <h1
              className="text-[94px] leading-none font-normal text-white tracking-[-0.02em]"
              style={{
                fontFamily: "Georgia, 'Playfair Display', 'Times New Roman', serif",
                textShadow: "0 14px 45px rgba(0, 0, 0, 0.92)",
              }}
            >
              Antigravity
            </h1>
          </div>

          <p
            className="mt-7 text-[14px] font-medium uppercase text-slate-300/85"
            style={{
              letterSpacing: `${subtitleTracking}em`,
              opacity: subtitleOpacity,
            }}
          >
            EXPERIENCE LIFTOFF · GOOGLE ANTIGRAVITY
          </p>
        </div>
      </div>

      {/* Subtle SVG Film Grain */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.04] mix-blend-screen"
        viewBox="0 0 1920 1080"
      >
        <filter id="scene1GrainClip">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            seed={17 + (frame % 3)}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="1920" height="1080" filter="url(#scene1GrainClip)" />
      </svg>
    </AbsoluteFill>
  );
};
