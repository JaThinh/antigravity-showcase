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
import { CameraRig } from "../components/CameraRig";
import { HeroCursor } from "../components/SwarmCursors";

const USER_ID_TEXT = "Gemini 4 Carbon";
const PASS_TEXT = "Neon extra high";

const STATIONS = [
  { id: "STATION 01", baseTps: 118, latency: "21ms", targetPct: 85 },
  { id: "STATION 02", baseTps: 134, latency: "16ms", targetPct: 96 },
  { id: "STATION 03", baseTps: 98, latency: "18ms", targetPct: 83 },
  { id: "STATION 04", baseTps: 126, latency: "21ms", targetPct: 94 },
  { id: "STATION 05", baseTps: 139, latency: "16ms", targetPct: 91 },
  { id: "STATION 06", baseTps: 104, latency: "18ms", targetPct: 92 },
  { id: "STATION 07", baseTps: 131, latency: "21ms", targetPct: 89 },
  { id: "STATION 08", baseTps: 95, latency: "16ms", targetPct: 98 },
  { id: "STATION 09", baseTps: 122, latency: "18ms", targetPct: 87 },
  { id: "STATION 10", baseTps: 114, latency: "21ms", targetPct: 93 },
];

// Dense Milky-Way / Rose-Violet Star Cluster inside Browser (matching t_11_5.png!)
const GALAXY_STARS = Array.from({ length: 180 }, (_, i) => {
  const sx = ((Math.sin(i * 91.7) * 43758.5453) % 1 + 1) % 1;
  const sy = ((Math.sin(i * 213.3) * 19283.1127) % 1 + 1) % 1;
  const size = 0.7 + (i % 4) * 0.55;
  const tint =
    i % 4 === 0
      ? "#fbcfe8"
      : i % 3 === 0
      ? "#e9d5ff"
      : i % 2 === 0
      ? "#fed7aa"
      : "#e0e7ff";
  return { x: sx * 1540, y: sy * 820, size, tint, phase: i * 1.1 };
});

export const Scene3Stations: React.FC = () => {
  const frame = useCurrentFrame(); // Local 0..600
  const globalFrame = 600 + frame; // Global 600..1200
  const { fps } = useVideoConfig();

  const sceneOpacity = interpolate(
    globalFrame,
    [600, 618, 1182, 1200],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const browserEnter = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 100, mass: 0.95 },
  });

  // 3D Camera Orbit matching reference clip (t_11_5 -> t_15_5 -> t_21_0)
  const rotateX = interpolate(globalFrame, [600, 810, 920, 1200], [8.0, 4.5, 5.5, 2.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rotateY = interpolate(globalFrame, [600, 810, 960, 1200], [-8.5, -2.5, 4.5, -2.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // --- Phase 1: Glassmorphism Login (Global 600 - 810) ---
  const userChars = Math.floor(
    interpolate(globalFrame, [626, 680], [0, USER_ID_TEXT.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const passChars = Math.floor(
    interpolate(globalFrame, [688, 734], [0, PASS_TEXT.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const loginCursorOpacity = interpolate(globalFrame, [618, 632, 795, 810], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const loginCursorGlide = interpolate(globalFrame, [725, 766], [0, 1], {
    easing: Easing.bezier(0.2, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const loginCursorX = interpolate(loginCursorGlide, [0, 1], [740, 770]);
  const loginCursorY = interpolate(loginCursorGlide, [0, 1], [450, 628]);

  const signInClick = interpolate(globalFrame, [770, 777, 786], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const loginOpacity = interpolate(globalFrame, [792, 814], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const loginZ = interpolate(globalFrame, [792, 814], [54, 105], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const gridContainerOpacity = interpolate(globalFrame, [806, 826], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      className="bg-[#030306] overflow-hidden"
      style={{ opacity: sceneOpacity }}
    >
      <CameraRig
        perspective={1350}
        scale={0.92 + browserEnter * 0.08}
        rotateX={rotateX}
        rotateY={rotateY}
        showHorizonGrid
        gridColor="rgba(168, 85, 247, 0.1)"
      >
        {/* Floating Browser Window over Pitch-Dark Space */}
        <div
          className="relative w-[1540px] h-[860px]"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* 3D Backplate Bevel (-24px Z) */}
          <div
            className="pointer-events-none absolute inset-0 rounded-2xl border border-white/10 bg-[#04050a]"
            style={{
              transform: "translateZ(-24px) translateY(14px)",
              boxShadow:
                "0 60px 140px rgba(0, 0, 0, 0.96), 0 0 85px rgba(139, 92, 246, 0.18)",
            }}
          />

          <div
            className="relative w-full h-full rounded-2xl border border-white/15 bg-[#08090f] flex flex-col overflow-visible"
            style={{
              transformStyle: "preserve-3d",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.14)",
            }}
          >
            {/* Browser Chrome Header matching t_11_5.png & t_21_0.png */}
            <div className="h-11 px-5 border-b border-white/10 bg-[#0d0e14] rounded-t-2xl flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
              </div>

              <div className="w-[440px] h-7 px-4 rounded-md bg-white/[0.04] border border-white/10 flex items-center justify-center gap-2 text-xs font-mono text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>http://127.0.0.1:3000/agents</span>
              </div>

              <div className="text-[10px] font-mono tracking-widest text-slate-500">
                LOCALHOST
              </div>
            </div>

            {/* Browser Viewport */}
            <div
              className="relative flex-1 flex items-center justify-center rounded-b-2xl"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Rich Milky-Way Violet/Warm Rose Nebula inside Viewport during Login (matching t_11_5.png) */}
              <div
                className="pointer-events-none absolute inset-0 rounded-b-2xl overflow-hidden"
                style={{
                  opacity: interpolate(globalFrame, [790, 825], [1, 0.18], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                  background: `
                    radial-gradient(ellipse 65% 42% at 68% 36%, rgba(192, 132, 252, 0.32) 0%, rgba(147, 51, 234, 0.14) 48%, transparent 78%),
                    radial-gradient(ellipse 58% 45% at 28% 72%, rgba(217, 119, 6, 0.18) 0%, rgba(124, 58, 237, 0.14) 50%, transparent 78%),
                    linear-gradient(135deg, #090612 0%, #1a1025 50%, #090812 100%)
                  `,
                }}
              >
                <svg className="w-full h-full">
                  {GALAXY_STARS.map((s, idx) => {
                    const tw = 0.3 + 0.65 * (0.5 + 0.5 * Math.sin(frame * 0.08 + s.phase));
                    return (
                      <circle
                        key={idx}
                        cx={s.x}
                        cy={s.y}
                        r={s.size}
                        fill={s.tint}
                        opacity={tw}
                      />
                    );
                  })}
                </svg>
              </div>

              {/* PHASE 1: Frosted Glassmorphism Login Card (exact match to t_11_5.png & t_15_5.png) */}
              {globalFrame < 818 && (
                <div
                  className="relative z-20 w-[460px] rounded-2xl border border-white/20 p-8 flex flex-col gap-4"
                  style={{
                    opacity: loginOpacity,
                    transform: `translateZ(${loginZ}px)`,
                    backgroundColor: "rgba(14, 13, 22, 0.68)",
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                    boxShadow:
                      "0 40px 95px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.22)",
                  }}
                >
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400">
                      LOCALHOST CONTROL PLANE
                    </div>
                    <h2
                      className="text-[34px] font-normal text-white mt-1 leading-tight"
                      style={{
                        fontFamily: "Georgia, 'Playfair Display', serif",
                      }}
                    >
                      Agent Access
                    </h2>
                    <p className="text-xs text-slate-300/80 mt-1">
                      Đăng nhập để quản lý 10 API Key Stations
                    </p>
                  </div>

                  {/* Tên đăng nhập */}
                  <div className="flex flex-col gap-1.5 mt-1">
                    <label className="text-xs font-medium text-slate-200">
                      Tên đăng nhập
                    </label>
                    <div className="h-11 px-3.5 rounded-lg bg-black/55 border border-white/12 flex items-center text-sm font-mono text-white">
                      <span className={userChars > 0 ? "text-white" : "text-slate-500"}>
                        {userChars > 0
                          ? USER_ID_TEXT.slice(0, userChars)
                          : "Nhập tên đăng nhập..."}
                      </span>
                    </div>
                  </div>

                  {/* Mật khẩu */}
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-medium text-slate-200">
                        Mật khẩu
                      </label>
                      <span className="text-[10px] font-mono uppercase text-slate-400">
                        VISIBLE
                      </span>
                    </div>
                    <div className="h-11 px-3.5 rounded-lg bg-black/55 border border-white/12 flex items-center text-sm font-mono text-white">
                      <span className={passChars > 0 ? "text-slate-100" : "text-slate-500"}>
                        {passChars > 0
                          ? PASS_TEXT.slice(0, passChars)
                          : "Nhập mật khẩu..."}
                      </span>
                    </div>
                  </div>

                  {/* Crisp White "Đăng nhập" / Sign In Button */}
                  <button
                    type="button"
                    className="mt-2 h-11 w-full rounded-lg bg-white text-slate-950 font-semibold text-sm flex items-center justify-center"
                    style={{
                      transform: `scale(${1 - signInClick * 0.05})`,
                      backgroundColor: signInClick > 0.2 ? "#cbd5e1" : "#ffffff",
                      boxShadow: "0 12px 28px rgba(255,255,255,0.18)",
                    }}
                  >
                    <span>Đăng nhập</span>
                  </button>
                </div>
              )}

              {/* PHASE 2: Widescreen 5x2 Grid of 10 Dark Station Cards (exact match to t_21_0.png) */}
              {globalFrame >= 806 && (
                <div
                  className="relative z-10 w-full h-full px-8 py-6 flex flex-col justify-between"
                  style={{
                    opacity: gridContainerOpacity,
                    transformStyle: "preserve-3d",
                  }}
                >
                  {/* Top Header Bar */}
                  <div
                    className="flex items-center justify-between"
                    style={{ transform: "translateZ(26px)" }}
                  >
                    <div className="flex items-center gap-4">
                      <AntigravityLogo size={42} />
                      <div>
                        <h2 className="text-[23px] font-bold text-white tracking-tight">
                          AI Agent · 10-Station API KeyPool
                        </h2>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-[11px] text-slate-300">
                            Managed by <strong className="text-white">Google Antigravity</strong>
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-[11px] text-slate-200">
                            ✦ Default: Gemini 4 Hydrogen High
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-[11px] font-mono font-semibold text-emerald-300">
                      10 / 10 STATIONS ONLINE · 127.0.0.1:3000
                    </div>
                  </div>

                  {/* 5x2 3D-Cascading Station Cards (4 frames apart) */}
                  <div
                    className="grid grid-cols-5 grid-rows-2 gap-4 my-auto py-3"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    {STATIONS.map((st, i) => {
                      const cardStart = 816 + i * 4;
                      const cardSpring = spring({
                        frame: globalFrame - cardStart,
                        fps,
                        config: { damping: 16, stiffness: 140, mass: 0.75 },
                      });

                      const cardOpacity = interpolate(
                        globalFrame,
                        [cardStart, cardStart + 12],
                        [0, 1],
                        { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                      );

                      const pulseWave = 0.5 + 0.5 * Math.sin(frame * 0.22 + i * 0.65);
                      const hoverZ =
                        Math.sin(frame * 0.07 + (i % 5) * 0.6 + Math.floor(i / 5) * 0.8) *
                        7;
                      const entryZ = (1 - cardSpring) * 105 + 20 + hoverZ;
                      const entryRotX = (1 - cardSpring) * -24;

                      const rawPct = interpolate(
                        globalFrame,
                        [cardStart + 10, 1140],
                        [24 + (i % 4) * 9, st.targetPct],
                        { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                      );
                      const pct = Math.round(rawPct);

                      const ramp = interpolate(
                        globalFrame,
                        [cardStart, cardStart + 70],
                        [0.35, 1],
                        { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                      );
                      const jitter = Math.round(Math.sin(frame * 0.18 + i * 1.9) * 8);
                      const currentTps = Math.max(45, Math.round(st.baseTps * ramp + jitter));

                      return (
                        <div
                          key={st.id}
                          className="rounded-xl border border-white/10 bg-[#101218]/95 p-4 flex flex-col justify-between"
                          style={{
                            opacity: cardOpacity,
                            transform: `translateZ(${entryZ}px) rotateX(${entryRotX}deg)`,
                            boxShadow:
                              "0 24px 48px rgba(0, 0, 0, 0.78), inset 0 1px 0 rgba(255,255,255,0.08)",
                          }}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-mono font-bold tracking-wider text-slate-200">
                              {st.id}
                            </span>

                            <div
                              className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-emerald-400"
                              style={{ opacity: 0.65 + pulseWave * 0.35 }}
                            >
                              <span
                                className="w-2 h-2 rounded-full bg-emerald-400"
                                style={{
                                  boxShadow: `0 0 ${6 + pulseWave * 8}px #34d399`,
                                }}
                              />
                              <span>ACTIVE</span>
                            </div>
                          </div>

                          <div className="my-5 px-3.5 py-3 rounded-xl bg-white/[0.04] border border-white/[0.07] flex items-center gap-3">
                            <svg width="18" height="18" viewBox="-12 -12 24 24" fill="none">
                              <path
                                d="M 0 -11 Q 1.5 -1.5 11 0 Q 1.5 1.5 0 11 Q -1.5 1.5 -11 0 Q -1.5 -1.5 0 -11 Z"
                                fill="#38bdf8"
                              />
                            </svg>
                            <div>
                              <div className="text-[13.5px] font-semibold text-white leading-tight">
                                Gemini 4 Hydrogen
                              </div>
                              <div className="text-[11px] font-mono text-slate-400 mt-0.5">
                                Thinking: High
                              </div>
                            </div>
                          </div>

                          <div>
                            <div className="flex items-center justify-between text-[11px] font-mono mb-2">
                              <span className="text-slate-400">
                                {currentTps} token/s
                              </span>
                              <span className="text-emerald-400">{st.latency}</span>
                              <span className="text-slate-300 font-semibold">{pct}%</span>
                            </div>
                            <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-white"
                                style={{
                                  width: `${rawPct}%`,
                                  boxShadow: "0 0 10px rgba(255, 255, 255, 0.7)",
                                }}
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Bottom Orchestration Strip matching t_21_0.png */}
                  <div
                    className="px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/8 flex items-center justify-between text-xs font-mono text-slate-400"
                    style={{ transform: "translateZ(20px)" }}
                  >
                    <div className="flex items-center gap-2.5 text-slate-300">
                      <AntigravityLogo size={18} glow={false} />
                      <span>
                        Tất cả 10 API Key được điều phối tập trung bởi{" "}
                        <strong className="text-white">Google Antigravity</strong>
                      </span>
                    </div>
                    <span>Rotation: Round-Robin · Thinking: High · Circuit Breaker: Armed</span>
                  </div>
                </div>
              )}
            </div>

            <HeroCursor
              x={loginCursorX}
              y={loginCursorY}
              z={78}
              clickProgress={signInClick}
              opacity={loginCursorOpacity}
            />
          </div>
        </div>
      </CameraRig>
    </AbsoluteFill>
  );
};
