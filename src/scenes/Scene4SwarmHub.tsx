import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  ArrowRight,
  Bot,
  CalendarCheck,
  CheckCircle2,
  Cpu,
  Database,
  Lock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { AntigravityLogo } from "../components/AntigravityLogo";
import { CameraRig } from "../components/CameraRig";
import { FigmaWireframe } from "../components/FigmaWireframe";
import { HeroCursor, SwarmAgentSpec, SwarmCursors } from "../components/SwarmCursors";

const SPOTLIGHT_CMD = "/swarm rebuild dev_dacs/frontend";

const SWARM_10_AGENTS: SwarmAgentSpec[] = [
  { name: "@coordinator", color: "#38bdf8" },
  { name: "@ui-dashboard", color: "#a78bfa" },
  { name: "@phieu-muon", color: "#60a5fa" },
  { name: "@phong-lab", color: "#34d399" },
  { name: "@labbot-ai", color: "#fbbf24" },
  { name: "@thiet-bi", color: "#f472b6" },
  { name: "@scss-glass", color: "#2dd4bf" },
  { name: "@otp-verify", color: "#fb7185" },
  { name: "@bao-cao", color: "#c084fc" },
  { name: "@verifier", color: "#4ade80" },
];

const LAB_DEVICES = [
  {
    name: "TB001 · Oscilloscope Rigol DS1054Z",
    type: "ThietBiDien · phong-lab.html",
    borrower: "Phạm Lê Gia Thịnh",
    state: "ĐANG MƯỢN",
    active: true,
  },
  {
    name: "TB004 · Kit ESP32-S3 + Camera AI",
    type: "ThietBiIT · IoT Lab B204",
    borrower: "Ca sáng · 07:30–11:30",
    state: "ĐÃ ĐẶT LỊCH",
    active: false,
  },
  {
    name: "TB008 · Workstation GPU RTX 4070",
    type: "ThietBiIT · AI Lab C102",
    borrower: "Sẵn sàng mượn ngay",
    state: "SẴN SÀNG",
    active: false,
  },
  {
    name: "TB012 · Router Cisco Catalyst 2960",
    type: "ThietBiIT · NetLab A301",
    borrower: "Sẵn sàng mượn ngay",
    state: "SẴN SÀNG",
    active: false,
  },
];

const HLAB_GUARDS = [
  { label: "14 Trang HTML5 Glassmorphism", sub: "dashboard · phieu-muon · bao-cao" },
  { label: "Chống Trùng Giờ Phòng Lab", sub: "phong-lab.html · Zero-conflict lock" },
  { label: "BCrypt & Verify OTP Auth", sub: "login · register · verify-otp.html" },
  { label: "Xuất Báo Cáo CSV & HTML Print", sub: "CsvReportExporter · HtmlPrintExporter" },
];

export const Scene4SwarmHub: React.FC = () => {
  const frame = useCurrentFrame(); // Local 0..540
  const globalFrame = 1200 + frame; // Global 1200..1740
  const { fps } = useVideoConfig();

  const sceneOpacity = interpolate(
    globalFrame,
    [1200, 1216, 1722, 1740],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =========================================================================
  // PHASE 1: Spotlight Command Bar (Global 1200 - 1350)
  // =========================================================================
  const typedCount = Math.floor(
    interpolate(globalFrame, [1214, 1288], [0, SPOTLIGHT_CMD.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const caretBlink = Math.sin(frame * 0.35) > -0.15 ? 1 : 0;

  const arrowBtnX = 1352;
  const arrowBtnY = 515;

  const spotZoomIn = interpolate(globalFrame, [1298, 1322], [0, 1], {
    easing: Easing.bezier(0.22, 1, 0.36, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const spotZoomOut = interpolate(globalFrame, [1334, 1352], [0, 1], {
    easing: Easing.bezier(0.4, 0, 0.2, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const spotMacroProgress = Math.max(0, spotZoomIn - spotZoomOut);

  const spotCursorGlide = interpolate(globalFrame, [1286, 1318], [0, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const spotCursorX = interpolate(spotCursorGlide, [0, 1], [1060, arrowBtnX - 2]);
  const spotCursorY = interpolate(spotCursorGlide, [0, 1], [700, arrowBtnY - 2]);
  const spotClick = interpolate(globalFrame, [1322, 1328, 1336], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const spotlightPhaseOpacity = interpolate(globalFrame, [1338, 1354], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // =========================================================================
  // PHASE 2: 3D-Tilted Swarm Rebuild #1 — dev_dacs Frontend (Global 1350 - 1740)
  // =========================================================================
  const boardEnter = spring({
    frame: globalFrame - 1350,
    fps,
    config: { damping: 20, stiffness: 105, mass: 0.9 },
  });

  const boardOpacity = interpolate(globalFrame, [1348, 1366], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const boardRotateX = interpolate(globalFrame, [1350, 1740], [12.0, 6.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const boardRotateY = interpolate(globalFrame, [1350, 1740], [-9.5, -3.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const completedLayers = Math.round(
    interpolate(globalFrame, [1365, 1615], [3, 48], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const isVerified = completedLayers >= 48;

  return (
    <AbsoluteFill
      className="bg-[#030407] overflow-hidden"
      style={{ opacity: sceneOpacity }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle 620px at 50% 48%, rgba(255, 255, 255, 0.055) 0%, rgba(37, 99, 235, 0.05) 42%, transparent 74%)",
        }}
      />

      {/* PHASE 1: Spotlight Bar */}
      {globalFrame < 1356 && (
        <div className="absolute inset-0 z-30" style={{ opacity: spotlightPhaseOpacity }}>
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
                  <span>{SPOTLIGHT_CMD.slice(0, typedCount)}</span>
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
                Dispatch 10 parallel agents · dev_dacs · 14 HTML5 Glassmorphism Pages &amp; LabBot AI
              </div>
            </div>

            <HeroCursor
              x={spotCursorX}
              y={spotCursorY}
              z={65}
              clickProgress={spotClick}
              opacity={interpolate(globalFrame, [1282, 1295], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}
            />
          </CameraRig>
        </div>
      )}

      {/* PHASE 2: 3D-Tilted Swarm Rebuild Stage — dev_dacs Frontend */}
      {globalFrame >= 1348 && (
        <div className="absolute inset-0" style={{ opacity: boardOpacity }}>
          <div className="pointer-events-none absolute top-7 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center">
            <span className="px-3.5 py-1 rounded-full bg-blue-500/12 border border-blue-400/30 text-[10px] font-mono tracking-[0.22em] uppercase text-sky-300">
              SWARM REBUILD · DEV_DACS · MODULE 01
            </span>
            <h2
              className="text-[44px] text-white leading-tight mt-1.5"
              style={{
                fontFamily: "Georgia, 'Playfair Display', serif",
                textShadow: "0 10px 30px rgba(0,0,0,0.95)",
              }}
            >
              H-Lab · Quản Lí Phòng Lab
            </h2>
            <span className="text-xs font-mono text-slate-400">
              D:\dev_dacs\frontend · 14 Pages · http://localhost:8000 · Phạm Lê Gia Thịnh
            </span>
          </div>

          <CameraRig
            perspective={1350}
            y={56}
            scale={0.86 + boardEnter * 0.08}
            rotateX={boardRotateX}
            rotateY={boardRotateY}
            showHorizonGrid
            gridColor="rgba(59, 130, 246, 0.09)"
          >
            <div
              className="relative w-[1360px] h-[700px]"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div
                className="pointer-events-none absolute inset-0 rounded-2xl border border-white/10 bg-[#06080d]"
                style={{
                  transform: "translateZ(-26px) translateY(15px)",
                  boxShadow: "0 65px 140px rgba(0, 0, 0, 0.96)",
                }}
              />

              <div
                className="relative w-full h-full rounded-2xl border border-white/12 bg-[#0a0c12]/96 p-5 flex flex-col gap-4"
                style={{
                  transformStyle: "preserve-3d",
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.12)",
                }}
              >
                {/* 1. TOP NAVBAR WIREFRAME (1320 x 76) */}
                <FigmaWireframe
                  dimensions="1320 × 76"
                  drawStartFrame={154}
                  uiRevealFrame={222}
                  zElevation={26}
                  className="w-full h-[64px] rounded-xl shrink-0"
                >
                  <div className="w-full h-full px-5 rounded-xl bg-[#0e121d] border border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <AntigravityLogo size={24} glow={false} />
                      <span className="font-bold text-white tracking-tight">
                        H-Lab · dev_dacs
                      </span>
                      <span className="px-2.5 py-0.5 rounded bg-blue-500/15 border border-blue-400/30 text-[11px] font-mono text-sky-300">
                        Mượn Trả Thiết Bị &amp; Đặt Lịch Phòng Lab
                      </span>
                    </div>

                    <div className="flex items-center gap-4 text-xs font-mono">
                      <span className="text-slate-400">
                        Phát triển bởi <strong className="text-white">Phạm Lê Gia Thịnh</strong>
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 flex items-center gap-1.5">
                        <Database className="w-3.5 h-3.5" /> LOCALHOST:8000 LIVE
                      </span>
                    </div>
                  </div>
                </FigmaWireframe>

                {/* 2. 3-COLUMN WORKSPACE */}
                <div
                  className="w-full flex-1 grid grid-cols-12 gap-4 min-h-0"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* Col 1: TB001 - TB012 Equipment & Borrowing Roster */}
                  <FigmaWireframe
                    dimensions="560 × 370"
                    drawStartFrame={164}
                    uiRevealFrame={236}
                    zElevation={32}
                    className="col-span-5 h-full rounded-xl"
                  >
                    <div className="w-full h-full rounded-xl bg-[#0d111b] border border-white/10 p-4 flex flex-col justify-between">
                      <div className="flex items-center justify-between pb-2 border-b border-white/10">
                        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-300">
                          <Cpu className="w-4 h-4" />
                          <span>thiet-bi.html · phieu-muon.html</span>
                        </div>
                        <span className="text-[11px] font-mono text-emerald-400">
                          TB001 – TB012
                        </span>
                      </div>

                      <div className="flex flex-col gap-2 my-auto">
                        {LAB_DEVICES.map((item) => (
                          <div
                            key={item.name}
                            className={`p-2.5 rounded-xl border flex flex-col gap-1 ${
                              item.active
                                ? "bg-blue-500/14 border-cyan-400/45"
                                : "bg-white/[0.03] border-white/8"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-semibold text-white">
                                {item.name}
                              </span>
                              <span
                                className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                                  item.active
                                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-400/40"
                                    : "bg-emerald-500/15 text-emerald-300 border border-emerald-400/30"
                                }`}
                              >
                                {item.state}
                              </span>
                            </div>
                            <div className="flex items-center justify-between text-[10.5px] font-mono text-slate-400">
                              <span>{item.type}</span>
                              <span className="text-slate-300">{item.borrower}</span>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
                        <span>phong-lab.html · Kiểm tra ca trực</span>
                        <span className="text-emerald-300 flex items-center gap-1">
                          <CalendarCheck className="w-3.5 h-3.5" /> 0 Trùng Giờ
                        </span>
                      </div>
                    </div>
                  </FigmaWireframe>

                  {/* Col 2: LabBot AI Assistant & Borrowing Telemetry */}
                  <FigmaWireframe
                    dimensions="400 × 369"
                    drawStartFrame={174}
                    uiRevealFrame={250}
                    zElevation={40}
                    className="col-span-4 h-full rounded-xl"
                  >
                    <div className="w-full h-full rounded-xl bg-[#0d111b] border border-white/10 p-4 flex flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
                            <Bot className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-xs font-semibold text-white">
                              Trợ Lý LabBot AI · Gemini
                            </div>
                            <div className="text-[10px] font-mono text-cyan-300">
                              dashboard.html · Hybrid Online
                            </div>
                          </div>
                        </div>
                        <Sparkles className="w-4 h-4 text-amber-400" />
                      </div>

                      <div className="my-2 h-36 rounded-xl bg-[#070a12] border border-cyan-500/20 px-3 flex items-center justify-between gap-[3px]">
                        {Array.from({ length: 30 }, (_, b) => {
                          const wave1 = Math.sin(frame * 0.22 + b * 0.45);
                          const wave2 = Math.cos(frame * 0.14 - b * 0.3);
                          const env = Math.sin((b / 29) * Math.PI);
                          const hPct = 18 + env * (42 + (wave1 * 0.5 + wave2 * 0.5 + 1) * 19);
                          return (
                            <div
                              key={b}
                              className="flex-1 rounded-full"
                              style={{
                                height: `${Math.min(90, Math.max(12, hPct))}%`,
                                background:
                                  "linear-gradient(180deg, #67e8f9 0%, #3b82f6 55%, #6366f1 100%)",
                              }}
                            />
                          );
                        })}
                      </div>

                      <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 space-y-1">
                        <div className="text-[10px] font-mono uppercase text-cyan-300">
                          LabBot Tự Động Điều Phối
                        </div>
                        <p className="text-[11.5px] text-slate-200 leading-snug">
                          “Đã xác nhận phiếu mượn thiết bị TB001–TB004 tại Lab B204 cho{" "}
                          <span className="text-emerald-300 font-semibold">Phạm Lê Gia Thịnh</span>.”
                        </p>
                      </div>
                    </div>
                  </FigmaWireframe>

                  {/* Col 3: Security & Reporting Checkmarks */}
                  <FigmaWireframe
                    dimensions="307 × 363"
                    drawStartFrame={184}
                    uiRevealFrame={264}
                    zElevation={30}
                    className="col-span-3 h-full rounded-xl"
                  >
                    <div className="w-full h-full rounded-xl bg-[#0d111b] border border-white/10 p-4 flex flex-col justify-between">
                      <div className="flex items-center justify-between pb-2 border-b border-white/10">
                        <div className="flex items-center gap-1.5 text-xs font-mono uppercase text-emerald-300">
                          <ShieldCheck className="w-4 h-4" />
                          <span>OWASP &amp; Auth</span>
                        </div>
                        <Lock className="w-3.5 h-3.5 text-emerald-400" />
                      </div>

                      <div className="flex flex-col gap-2 my-auto">
                        {HLAB_GUARDS.map((chk) => (
                          <div
                            key={chk.label}
                            className="p-2 rounded-xl bg-emerald-500/[0.06] border border-emerald-400/25 flex items-start gap-2"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <div className="min-w-0">
                              <div className="text-[11px] font-semibold text-white leading-snug">
                                {chk.label}
                              </div>
                              <div className="text-[9.5px] font-mono text-slate-400">
                                {chk.sub}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="p-2 rounded-lg bg-white/[0.03] border border-white/10 text-[10.5px] font-mono text-center text-emerald-300">
                        nhat-ky.html · bao-tri.html · PASS
                      </div>
                    </div>
                  </FigmaWireframe>
                </div>

                {/* 3. FOOTER METRICS WIREFRAME (1239 x 113) */}
                <FigmaWireframe
                  dimensions="1239 × 113"
                  drawStartFrame={194}
                  uiRevealFrame={276}
                  zElevation={24}
                  className="w-full h-[68px] rounded-xl shrink-0"
                >
                  <div className="w-full h-full px-6 rounded-xl bg-[#0e121d] border border-white/10 flex items-center justify-between text-xs font-mono text-slate-300">
                    <span>FRONTEND: HTML5 + CSS3/SCSS Glassmorphism + ES6 Modules</span>
                    <span className="text-cyan-300">PAGES: 14 / 14 Verified</span>
                    <span className="text-emerald-300">THEME: Light &amp; Dark Mode</span>
                    <span className="text-amber-300">PROJECT: dev_dacs</span>
                  </div>
                </FigmaWireframe>

                <SwarmCursors
                  agents={SWARM_10_AGENTS}
                  bounds={{ minX: 40, maxX: 1180, minY: 25, maxY: 610 }}
                  startFrame={154}
                  settleFrame={465}
                  zElevation={76}
                  seedOffset={10}
                />
              </div>
            </div>
          </CameraRig>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-50">
            <div
              className="px-6 py-2.5 rounded-full border bg-[#090b12]/95 flex items-center gap-3 text-xs font-mono font-semibold text-white"
              style={{
                borderColor: isVerified
                  ? "rgba(52, 211, 153, 0.55)"
                  : "rgba(255, 255, 255, 0.16)",
                boxShadow: "0 14px 40px rgba(0, 0, 0, 0.85)",
              }}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  isVerified ? "bg-emerald-400" : "bg-sky-400"
                }`}
              />
              <span>10 agents</span>
              <span className="text-slate-600">|</span>
              <span>{completedLayers}/48 layers</span>
              <span className="text-slate-600">|</span>
              <span className={isVerified ? "text-emerald-400" : "text-sky-400"}>
                {isVerified ? "Verified ✓" : "Rebuilding dev_dacs UI..."}
              </span>
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
