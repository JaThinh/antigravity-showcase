import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

export interface SwarmAgentSpec {
  name: string;
  color: string;
}

export interface SwarmCursorsProps {
  agents: SwarmAgentSpec[];
  /** Bounding area inside parent stage where cursors swarm */
  bounds?: {
    minX: number;
    maxX: number;
    minY: number;
    maxY: number;
  };
  /** Frame when cursors fade in */
  startFrame?: number;
  /** Optional frame when cursors calm down / fade slightly */
  settleFrame?: number;
  /** 3D Z-elevation above the board (default 68px) */
  zElevation?: number;
  seedOffset?: number;
}

const detHash = (a: number, b: number, c = 0): number => {
  const x = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453123;
  return x - Math.floor(x);
};

const cubicBezier = (
  p0: number,
  p1: number,
  p2: number,
  p3: number,
  t: number
): number => {
  const inv = 1 - t;
  return (
    inv * inv * inv * p0 +
    3 * inv * inv * t * p1 +
    3 * inv * t * t * p2 +
    t * t * t * p3
  );
};

export const SwarmCursors: React.FC<SwarmCursorsProps> = ({
  agents,
  bounds = { minX: 180, maxX: 1580, minY: 130, maxY: 840 },
  startFrame = 0,
  settleFrame,
  zElevation = 68,
  seedOffset = 1,
}) => {
  const frame = useCurrentFrame();
  const localFrame = Math.max(0, frame - startFrame);

  const fadeIn = interpolate(
    frame,
    [startFrame, startFrame + 18],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const settleOpacity =
    settleFrame !== undefined
      ? interpolate(
          frame,
          [settleFrame, settleFrame + 35],
          [1, 0.78],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        )
      : 1;

  const spanX = bounds.maxX - bounds.minX;
  const spanY = bounds.maxY - bounds.minY;

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-visible z-40"
      style={{
        opacity: fadeIn * settleOpacity,
        transformStyle: "preserve-3d",
        transform: `translateZ(${zElevation}px)`,
      }}
    >
      {agents.map((agent, idx) => {
        const segmentDuration = 52 + (idx % 4) * 9;
        const rawProgress = (localFrame + idx * 17) / segmentDuration;
        const segIdx = Math.floor(rawProgress);
        const t = rawProgress - segIdx;
        const u = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

        const wpX = (s: number) =>
          bounds.minX + detHash(idx + seedOffset, s, 11) * spanX;
        const wpY = (s: number) =>
          bounds.minY + detHash(idx + seedOffset, s, 29) * spanY;

        const x0 = wpX(segIdx);
        const y0 = wpY(segIdx);
        const x3 = wpX(segIdx + 1);
        const y3 = wpY(segIdx + 1);

        const ctrlSpreadX = (detHash(idx + seedOffset, segIdx, 43) - 0.5) * 280;
        const ctrlSpreadY = (detHash(idx + seedOffset, segIdx, 61) - 0.5) * 200;

        const bx = cubicBezier(
          x0,
          x0 + ctrlSpreadX,
          x3 - ctrlSpreadX * 0.7,
          x3,
          u
        );
        const by = cubicBezier(
          y0,
          y0 - ctrlSpreadY * 0.8,
          y3 + ctrlSpreadY,
          y3,
          u
        );

        const trigX = Math.sin(localFrame * 0.065 + idx * 1.9) * 14;
        const trigY = Math.cos(localFrame * 0.052 + idx * 2.3) * 10;
        const hoverZ = Math.sin(localFrame * 0.08 + idx * 1.4) * 14;

        const posX = bx + trigX;
        const posY = by + trigY;

        const clickPulse =
          t > 0.88
            ? interpolate(t, [0.88, 0.94, 1], [0, 1, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            : 0;
        const cursorScale = 1 - clickPulse * 0.14;

        return (
          <div
            key={agent.name}
            className="absolute top-0 left-0"
            style={{
              transform: `translate3d(${posX}px, ${posY}px, ${hoverZ}px) scale(${cursorScale})`,
              willChange: "transform",
            }}
          >
            {clickPulse > 0.02 && (
              <div
                className="absolute -top-3 -left-3 w-7 h-7 rounded-full border-2"
                style={{
                  borderColor: agent.color,
                  opacity: (1 - clickPulse) * 0.85,
                  transform: `scale(${0.6 + clickPulse * 1.4})`,
                }}
              />
            )}

            {/* Crisp Colored Vector Pointer */}
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              style={{
                filter: `drop-shadow(0 12px 16px rgba(0,0,0,0.85)) drop-shadow(0 0 8px ${agent.color}88)`,
              }}
            >
              <path
                d="M4.2 3.4L19.6 10.7C20.5 11.1 20.4 12.4 19.4 12.7L12.7 14.5L9.8 20.6C9.4 21.5 8.1 21.4 7.8 20.4L3.1 4.6C2.8 3.7 3.4 3.0 4.2 3.4Z"
                fill={agent.color}
                stroke="#ffffff"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>

            {/* Vibrant Agent Name Pill Tag */}
            <div
              className="absolute left-3.5 top-3.5 px-2.5 py-[3px] rounded-full flex items-center gap-1.5 text-[11px] font-mono font-bold tracking-tight text-[#05070e] whitespace-nowrap"
              style={{
                backgroundColor: agent.color,
                boxShadow: `0 14px 26px rgba(0,0,0,0.75), 0 0 16px ${agent.color}66`,
              }}
            >
              <span>{agent.name}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export interface HeroCursorProps {
  x: number;
  y: number;
  z?: number;
  clickProgress?: number;
  opacity?: number;
}

export const HeroCursor: React.FC<HeroCursorProps> = ({
  x,
  y,
  z = 48,
  clickProgress = 0,
  opacity = 1,
}) => {
  const scale = 1 - clickProgress * 0.16;
  return (
    <div
      className="pointer-events-none absolute top-0 left-0 z-50"
      style={{
        opacity,
        transform: `translate3d(${x}px, ${y}px, ${z}px) scale(${scale})`,
      }}
    >
      {clickProgress > 0.02 && (
        <div
          className="absolute -top-5 -left-5 w-11 h-11 rounded-full border-2 border-sky-400"
          style={{
            opacity: (1 - clickProgress * 0.7) * 0.9,
            transform: `scale(${0.5 + clickProgress * 1.5})`,
            boxShadow: "0 0 20px rgba(56, 189, 248, 0.65)",
          }}
        />
      )}
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        style={{
          filter: "drop-shadow(0 12px 22px rgba(0,0,0,0.9))",
        }}
      >
        <path
          d="M4.2 3.4L19.6 10.7C20.5 11.1 20.4 12.4 19.4 12.7L12.7 14.5L9.8 20.6C9.4 21.5 8.1 21.4 7.8 20.4L3.1 4.6C2.8 3.7 3.4 3.0 4.2 3.4Z"
          fill="#ffffff"
          stroke="#0f172a"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
