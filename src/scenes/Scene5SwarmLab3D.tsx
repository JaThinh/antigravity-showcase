import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ArrowRight } from "lucide-react";
import { AntigravityLogo } from "../components/AntigravityLogo";
import { CameraRig } from "../components/CameraRig";
import { FigmaWireframe } from "../components/FigmaWireframe";
import { HeroCursor, SwarmAgentSpec, SwarmCursors } from "../components/SwarmCursors";

const SPOTLIGHT_CMD_2 = "/swarm rebuild dev_dacs/backend";

const SWARM_12_AGENTS: SwarmAgentSpec[] = [
  { name: "@coordinator", color: "#38bdf8" },
  { name: "@db-manager", color: "#f472b6" },
  { name: "@postgres-15", color: "#34d399" },
  { name: "@pglite-core", color: "#fbbf24" },
  { name: "@oop-nguoidung", color: "#818cf8" },
  { name: "@oop-thietbi", color: "#60a5fa" },
  { name: "@api-router", color: "#a78bfa" },
  { name: "@bcrypt-auth", color: "#facc15" },
  { name: "@cloud-hybrid", color: "#2dd4bf" },
  { name: "@csv-exporter", color: "#fb7185" },
  { name: "@e2e-tester", color: "#c084fc" },
  { name: "@verifier", color: "#4ade80" },
];

interface ArchNode {
  id: number;
  code: string;
  name: string;
  tag: string;
  col: number; // 1..6 3D Holographic Matrix
  row: number; // 1..3
  group: "oop" | "db" | "service" | "hero";
}

// Authentic 18-Module Backend & OOP Architecture Lattice of D:\dev_dacs
const DEV_DACS_3D_MATRIX: ArchNode[] = [
  // Row 1: 4 Trụ Cột OOP (src/oop/)
  { id: 1, code: "OOP", name: "NguoiDung.js", tag: "Base", col: 1, row: 1, group: "hero" },
  { id: 2, code: "QTV", name: "QuanTriVien", tag: "Extend", col: 2, row: 1, group: "oop" },
  { id: 3, code: "SV", name: "SinhVien", tag: "Extend", col: 3, row: 1, group: "oop" },
  { id: 4, code: "TBB", name: "ThietBiBase", tag: "Abstract", col: 4, row: 1, group: "oop" },
  { id: 5, code: "TBIT", name: "ThietBiIT", tag: "Poly", col: 5, row: 1, group: "oop" },
  { id: 6, code: "TBDI", name: "ThietBiDien", tag: "Poly", col: 6, row: 1, group: "oop" },
  // Row 2: 3-Tier PostgreSQL 15 & Cloud Hybrid (src/db/ & src/services/)
  { id: 7, code: "CSQL", name: "Cloud SQL", tag: "Tier 1", col: 1, row: 2, group: "db" },
  { id: 8, code: "PG15", name: "postgresql_15", tag: ":5432", col: 2, row: 2, group: "hero" },
  { id: 9, code: "PGLT", name: "PGlite Offline", tag: "Tier 3", col: 3, row: 2, group: "db" },
  { id: 10, code: "DBM", name: "DatabaseMgr", tag: "Pool", col: 4, row: 2, group: "db" },
  { id: 11, code: "LBOT", name: "LabBot AI", tag: "Gemini", col: 5, row: 2, group: "service" },
  { id: 12, code: "GCS", name: "Cloud Storage", tag: "Sync", col: 6, row: 2, group: "service" },
  // Row 3: Security, REST API, Reports & 7 Automated Test Suites
  { id: 13, code: "BCRP", name: "BCrypt Hash", tag: "Auth", col: 1, row: 3, group: "service" },
  { id: 14, code: "OWSP", name: "OWASP Guard", tag: "app.js", col: 2, row: 3, group: "service" },
  { id: 15, code: "API", name: "apiRouter.js", tag: "/v1/*", col: 3, row: 3, group: "oop" },
  { id: 16, code: "CSV", name: "CsvExporter", tag: "Report", col: 4, row: 3, group: "oop" },
  { id: 17, code: "DKR", name: "Docker PG15", tag: "Alpine", col: 5, row: 3, group: "db" },
  { id: 18, code: "E2E", name: "hlab.test.js", tag: "7/7 OK", col: 6, row: 3, group: "hero" },
];

const PG_3D_ORBITS = [
  { rx: 162, ry: 56, tiltDeg: -32, speed: 0.052, electrons: 2, color: "#38bdf8" },
  { rx: 162, ry: 56, tiltDeg: 34, speed: -0.045, electrons: 2, color: "#22d3ee" },
  { rx: 162, ry: 56, tiltDeg: 88, speed: 0.038, electrons: 2, color: "#60a5fa" },
];

export const Scene5SwarmLab3D: React.FC = () => {
  const frame = useCurrentFrame(); // Local 0..540
  const globalFrame = 1740 + frame; // Global 1740..2280
  const { fps } = useVideoConfig();

  const sceneOpacity = interpolate(
    globalFrame,
    [1740, 1756, 2262, 2280],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // PHASE 1: Spotlight Command (Global 1740 - 1860)
  // =========================================================================
  const typedCount = Math.floor(
    interpolate(globalFrame, [1750, 1812], [0, SPOTLIGHT_CMD_2.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const caretBlink = Math.sin(frame * 0.35) > -0.15 ? 1 : 0;

  const arrowBtnX = 1352;
  const arrowBtnY = 515;

  const spotZoomIn = interpolate(globalFrame, [1814, 1834], [0, 1], {
    easing: Easing.bezier(0.22, 1, 0.36, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const spotZoomOut = interpolate(globalFrame, [1844, 1860], [0, 1], {
    easing: Easing.bezier(0.4, 0, 0.2, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const spotMacroProgress = Math.max(0, spotZoomIn - spotZoomOut);

  const spotCursorGlide = interpolate(globalFrame, [1804, 1830], [0, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const spotCursorX = interpolate(spotCursorGlide, [0, 1], [1040, arrowBtnX - 2]);
  const spotCursorY = interpolate(spotCursorGlide, [0, 1], [700, arrowBtnY - 2]);
  const spotClick = interpolate(globalFrame, [1833, 1839, 1846], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const spotlightOpacity = interpolate(globalFrame, [1848, 1862], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // =========================================================================
  // PHASE 2: 3D-Tilted dev_dacs Backend & PostgreSQL 15 Architecture (Global 1860 - 2280)
  // =========================================================================
  const labEnter = spring({
    frame: globalFrame - 1860,
    fps,
    config: { damping: 20, stiffness: 105, mass: 0.9 },
  });

  const labOpacity = interpolate(globalFrame, [1858, 1876], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const labRotateX = interpolate(globalFrame, [1860, 2280], [12.0, 5.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const labRotateY = interpolate(globalFrame, [1860, 2280], [10.5, 3.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const completedLayers = Math.round(
    interpolate(globalFrame, [1875, 2150], [4, 84], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const isVerified = completedLayers >= 84;

  return (
    <AbsoluteFill
      className="bg-[#030407] overflow-hidden"
      style={{ opacity: sceneOpacity }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle 660px at 50% 48%, rgba(255, 255, 255, 0.05) 0%, rgba(6, 182, 212, 0.06) 45%, transparent 75%)",
        }}
      />

      {/* PHASE 1: Spotlight Command Bar */}
      {globalFrame < 1864 && (
        <div className="absolute inset-0 z-30" style={{ opacity: spotlightOpacity }}>
          <CameraRig
            perspective={1200}
            showHorizonGrid
            gridColor="rgba(148, 163, 184, 0.08)"
            macroZoom={{
              progress: spotMacroProgress,
              focusX: arrowBtnX,
              focusY: arrowBtnY,
              zoomScale: 2.5,
            }}
          >
            <div className="flex flex-col items-center gap-4 -mt-6" style={{ transformStyle: "preserve-3d" }}>
              <div
                className="w-[880px] h-[74px] rounded-2xl border border-white/18 bg-[#12141c]/95 px-6 flex items-center justify-between"
                style={{
                  transform: "translateZ(35px)",
                  boxShadow:
                    "0 40px 100px rgba(0,0,0,0.92), inset 0 1px 0 rgba(255,255,255,0.14)",
                }}
              >
                <div className="flex items-center font-mono text-[22px] tracking-tight text-white">
                  <span className="text-slate-400 mr-3 text-xl">⌘</span>
                  <span>{SPOTLIGHT_CMD_2.slice(0, typedCount)}</span>
                  <span
                    className="inline-block w-[2px] h-6 ml-1 bg-white"
                    style={{ opacity: caretBlink }}
                  />
                </div>

                <button
                  type="button"
                  className="w-11 h-11 rounded-full flex items-center justify-center text-white border"
                  style={{
                    backgroundColor: typedCount > 12 ? "#2563eb" : "#242836",
                    borderColor:
                      typedCount > 12
                        ? "rgba(125, 211, 252, 0.7)"
                        : "rgba(255, 255, 255, 0.14)",
                    transform: `scale(${1 - spotClick * 0.12})`,
                    boxShadow:
                      typedCount > 12
                        ? "0 0 28px rgba(59, 130, 246, 0.85)"
                        : "none",
                  }}
                >
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>

              <div className="text-xs font-mono tracking-wider text-slate-500">
                Dispatch 12 parallel agents · dev_dacs · 4 Trụ Cột OOP + PostgreSQL 15 Hybrid
              </div>
            </div>

            <HeroCursor
              x={spotCursorX}
              y={spotCursorY}
              z={65}
              clickProgress={spotClick}
              opacity={interpolate(globalFrame, [1798, 1810], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}
            />
          </CameraRig>
        </div>
      )}

      {/* PHASE 2: 3D-Tilted dev_dacs Backend & PostgreSQL 15 Core */}
      {globalFrame >= 1858 && (
        <div className="absolute inset-0" style={{ opacity: labOpacity }}>
          <div className="pointer-events-none absolute top-7 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center">
            <span className="px-3.5 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/35 text-[10px] font-mono tracking-[0.22em] uppercase text-indigo-300">
              SWARM REBUILD · DEV_DACS · MODULE 02
            </span>
            <h2
              className="text-[44px] text-white leading-tight mt-1.5"
              style={{
                fontFamily: "Georgia, 'Playfair Display', serif",
                textShadow: "0 10px 30px rgba(0,0,0,0.95)",
              }}
            >
              H-Lab · PostgreSQL 15 &amp; OOP Core
            </h2>
            <span className="text-xs font-mono text-slate-400">
              D:\dev_dacs\backend · Node.js ESM + DatabaseManager.js + Google Cloud Hybrid
            </span>
          </div>

          <CameraRig
            perspective={1350}
            y={56}
            scale={0.86 + labEnter * 0.08}
            rotateX={labRotateX}
            rotateY={labRotateY}
            showHorizonGrid
            gridColor="rgba(34, 211, 238, 0.1)"
          >
            <div
              className="relative w-[1380px] h-[700px]"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div
                className="pointer-events-none absolute inset-0 rounded-2xl border border-cyan-400/15 bg-[#050810]"
                style={{
                  transform: "translateZ(-26px) translateY(15px)",
                  boxShadow: "0 65px 140px rgba(0, 0, 0, 0.96)",
                }}
              />

              <div
                className="relative w-full h-full rounded-2xl border border-white/15 bg-[#080c14]/96 p-5 flex flex-col gap-4"
                style={{
                  transformStyle: "preserve-3d",
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.14)",
                }}
              >
                {/* Top Header Wireframe (1320 x 54) */}
                <FigmaWireframe
                  dimensions="1320 × 54"
                  drawStartFrame={124}
                  uiRevealFrame={178}
                  zElevation={26}
                  className="w-full h-[52px] rounded-xl shrink-0"
                >
                  <div className="w-full h-full px-5 rounded-xl bg-[#0c111d] border border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <AntigravityLogo size={22} glow={false} />
                      <span className="font-bold tracking-wide text-white text-sm">
                        DEV_DACS BACKEND ENGINE
                      </span>
                      <span className="px-2 py-0.5 rounded bg-white/[0.06] border border-white/10 text-[10px] font-mono text-emerald-300">
                        Node.js ESM · Express
                      </span>
                    </div>
                    <div className="flex items-center gap-6 text-xs font-mono text-slate-300">
                      <span>
                        Architecture: <strong className="text-white">4 Trụ Cột OOP</strong>
                      </span>
                      <span>
                        REST Routes: <strong className="text-cyan-300">/api/v1/*</strong>
                      </span>
                      <span>
                        System Tests: <strong className="text-emerald-300">7/7 Suites PASS</strong>
                      </span>
                    </div>
                  </div>
                </FigmaWireframe>

                {/* Center Split: Left 3D dev_dacs Module Matrix + Right 3D PostgreSQL 15 Sphere */}
                <div
                  className="flex-1 grid grid-cols-12 gap-5 min-h-0"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* LEFT: 3D Tilted 18-Module dev_dacs Architecture Lattice (840 × 380) */}
                  <FigmaWireframe
                    dimensions="840 × 380"
                    drawStartFrame={134}
                    uiRevealFrame={192}
                    zElevation={34}
                    className="col-span-8 h-full rounded-xl"
                  >
                    <div
                      className="w-full h-full rounded-xl bg-[#090e19] border border-white/10 p-4 flex flex-col justify-between overflow-hidden"
                      style={{ perspective: "900px" }}
                    >
                      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em] text-slate-400">
                        <span>DEV_DACS 3D MODULE LATTICE · OOP + DB + SERVICES</span>
                        <span className="text-cyan-300">PHẠM LÊ GIA THỊNH</span>
                      </div>

                      <div
                        className="grid grid-cols-6 grid-rows-3 gap-3 my-auto py-3 px-4"
                        style={{
                          transformStyle: "preserve-3d",
                          transform: `scale(0.95) rotateX(16deg) rotateY(-11deg) rotateZ(-1.5deg)`,
                        }}
                      >
                        {DEV_DACS_3D_MATRIX.map((node) => {
                          const wave =
                            0.5 +
                            0.5 *
                              Math.sin(frame * 0.11 - node.col * 0.4 - node.row * 0.45);
                          const isHero = node.group === "hero";

                          let borderCol = "rgba(56, 189, 248, 0.42)";
                          let bgCol = "rgba(14, 165, 233, 0.11)";
                          if (node.group === "oop") {
                            borderCol = "rgba(251, 191, 36, 0.48)";
                            bgCol = "rgba(245, 158, 11, 0.12)";
                          } else if (node.group === "db") {
                            borderCol = "rgba(129, 140, 248, 0.45)";
                            bgCol = "rgba(99, 102, 241, 0.12)";
                          } else if (node.group === "service") {
                            borderCol = "rgba(45, 212, 191, 0.48)";
                            bgCol = "rgba(20, 184, 166, 0.13)";
                          }

                          if (isHero) {
                            borderCol = "#38bdf8";
                            bgCol = "rgba(56, 189, 248, 0.32)";
                          }

                          const tileZ = isHero ? 28 + wave * 8 : wave * 9;

                          return (
                            <div
                              key={node.id}
                              className="h-[82px] rounded-xl border p-2.5 flex flex-col justify-between relative"
                              style={{
                                backgroundColor: bgCol,
                                borderColor: borderCol,
                                transform: `translateZ(${tileZ}px) scale(${
                                  isHero ? 1.06 : 1
                                })`,
                                boxShadow: isHero
                                  ? "0 0 26px rgba(56, 189, 248, 0.85), inset 0 0 12px rgba(255,255,255,0.4)"
                                  : `0 8px 18px rgba(0,0,0,0.6), 0 0 ${
                                      4 + wave * 8
                                    }px ${borderCol}`,
                              }}
                            >
                              <div className="flex items-center justify-between text-[9px] font-mono">
                                <span className="text-slate-400">#{node.id}</span>
                                <span className="text-emerald-300 font-bold">
                                  {node.tag}
                                </span>
                              </div>
                              <div className="text-lg font-extrabold text-white tracking-tight text-center">
                                {node.code}
                              </div>
                              <div className="text-[9.5px] font-mono text-slate-300 text-center truncate">
                                {node.name}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-1 border-t border-white/8">
                        <span className="text-cyan-300">
                          SCHEMA: database/postgresql_15.sql · Auto-Seed Ready
                        </span>
                        <span>start_all.bat · Port 8000</span>
                      </div>
                    </div>
                  </FigmaWireframe>

                  {/* RIGHT: Volumetric 3D PostgreSQL 15 Multi-Tier Core Sphere (460 × 380) */}
                  <FigmaWireframe
                    dimensions="460 × 380"
                    drawStartFrame={146}
                    uiRevealFrame={208}
                    zElevation={42}
                    className="col-span-4 h-full rounded-xl"
                  >
                    <div className="w-full h-full rounded-xl bg-[#090e19] border border-white/10 p-4 flex flex-col justify-between items-center relative overflow-hidden">
                      <div className="w-full text-center text-[10px] font-mono uppercase tracking-[0.18em] text-slate-400">
                        DATABASEMANAGER.JS · 3-TIER PG15 CORE
                      </div>

                      <div className="relative flex-1 flex items-center justify-center">
                        <svg
                          width="390"
                          height="320"
                          viewBox="-195 -160 390 320"
                          fill="none"
                        >
                          <defs>
                            <radialGradient id="pg15CoreSphere" cx="38%" cy="35%" r="62%">
                              <stop offset="0%" stopColor="#e0f2fe" />
                              <stop offset="28%" stopColor="#38bdf8" />
                              <stop offset="68%" stopColor="#2563eb" />
                              <stop offset="100%" stopColor="#1e3a8a" />
                            </radialGradient>
                            <radialGradient id="pg15OuterBloom" cx="50%" cy="50%" r="50%">
                              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.52" />
                              <stop offset="55%" stopColor="#2563eb" stopOpacity="0.16" />
                              <stop offset="100%" stopColor="#090e19" stopOpacity="0" />
                            </radialGradient>
                          </defs>

                          <circle cx="0" cy="0" r="132" fill="url(#pg15OuterBloom)" />

                          {PG_3D_ORBITS.map((orb, sIdx) => {
                            const dynTilt =
                              orb.tiltDeg + Math.sin(frame * 0.02 + sIdx) * 5;
                            const rad = (dynTilt * Math.PI) / 180;
                            const cosT = Math.cos(rad);
                            const sinT = Math.sin(rad);

                            return (
                              <g key={sIdx}>
                                <ellipse
                                  cx="0"
                                  cy="0"
                                  rx={orb.rx}
                                  ry={orb.ry}
                                  transform={`rotate(${dynTilt})`}
                                  stroke="rgba(148, 163, 184, 0.36)"
                                  strokeWidth="1.4"
                                />
                                {Array.from({ length: orb.electrons }, (_, eIdx) => {
                                  const theta =
                                    frame * orb.speed +
                                    (eIdx * Math.PI * 2) / orb.electrons +
                                    sIdx * 0.9;
                                  const lx = Math.cos(theta) * orb.rx;
                                  const ly = Math.sin(theta) * orb.ry;
                                  const ex = lx * cosT - ly * sinT;
                                  const ey = lx * sinT + ly * cosT;

                                  return (
                                    <g key={eIdx}>
                                      <circle
                                        cx={ex}
                                        cy={ey}
                                        r="11"
                                        fill={orb.color}
                                        opacity="0.38"
                                      />
                                      <circle cx={ex} cy={ey} r="4" fill="#ffffff" />
                                    </g>
                                  );
                                })}
                              </g>
                            );
                          })}

                          <circle
                            cx="0"
                            cy="0"
                            r="44"
                            fill="url(#pg15CoreSphere)"
                            stroke="rgba(186, 230, 253, 0.7)"
                            strokeWidth="1.2"
                          />
                          <text
                            x="0"
                            y="7"
                            textAnchor="middle"
                            fill="#040b17"
                            fontSize="19"
                            fontWeight="800"
                            fontFamily="sans-serif"
                          >
                            PG15
                          </text>
                        </svg>
                      </div>

                      <div className="text-[11px] font-mono text-slate-400 pt-1 border-t border-white/8 w-full text-center">
                        Cloud SQL · PostgreSQL 15 · @electric-sql/pglite
                      </div>
                    </div>
                  </FigmaWireframe>
                </div>

                {/* Bottom Panel: Smart 3-Tier Database Fallback Pipeline (1320 × 112) */}
                <FigmaWireframe
                  dimensions="1320 × 112"
                  drawStartFrame={158}
                  uiRevealFrame={224}
                  zElevation={26}
                  className="w-full h-[68px] rounded-xl shrink-0"
                >
                  <div className="w-full h-full px-6 rounded-xl bg-[#0c111d] border border-white/10 flex items-center justify-between font-mono">
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-slate-400">
                        3-TIER SMART DATABASE FALLBACK · DOCKER &amp; RENDER BLUEPRINT
                      </div>
                      <div className="text-[15px] font-semibold text-white mt-0.5">
                        CloudSQL(&quot;POSTGRES_15&quot;) <span className="text-cyan-400">→</span>{" "}
                        LocalPG(&quot;:5432&quot;) <span className="text-cyan-400">→</span>{" "}
                        PGlite(&quot;backend/data&quot;)
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1.5 rounded-full bg-emerald-500/12 border border-emerald-400/35 text-xs text-emerald-300">
                        7/7 Test Suites ✓
                      </span>
                      <span className="px-3 py-1.5 rounded-full bg-cyan-500/12 border border-cyan-400/35 text-xs text-cyan-300">
                        Offline Fallback Ready
                      </span>
                    </div>
                  </div>
                </FigmaWireframe>

                <SwarmCursors
                  agents={SWARM_12_AGENTS}
                  bounds={{ minX: 45, maxX: 1180, minY: 25, maxY: 610 }}
                  startFrame={122}
                  settleFrame={465}
                  zElevation={78}
                  seedOffset={25}
                />
              </div>
            </div>
          </CameraRig>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-50">
            <div
              className="px-6 py-2.5 rounded-full border bg-[#070b14]/95 flex items-center gap-3 text-xs font-mono font-semibold text-white"
              style={{
                borderColor: isVerified
                  ? "rgba(52, 211, 153, 0.6)"
                  : "rgba(129, 140, 248, 0.45)",
                boxShadow: "0 14px 42px rgba(0, 0, 0, 0.85)",
              }}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  isVerified ? "bg-emerald-400" : "bg-indigo-400"
                }`}
              />
              <span>12 agents</span>
              <span className="text-slate-600">|</span>
              <span>{completedLayers}/84 layers</span>
              <span className="text-slate-600">|</span>
              <span className={isVerified ? "text-emerald-400" : "text-cyan-400"}>
                {isVerified ? "Verified ✓" : "Rebuilding dev_dacs Core..."}
              </span>
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
