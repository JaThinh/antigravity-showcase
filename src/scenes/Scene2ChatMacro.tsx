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
  ArrowLeft,
  ArrowRight,
  Clock,
  Folder,
  Mic,
  Monitor,
  PanelLeft,
  Plus,
  Search,
  Settings,
  Shield,
  Sliders,
} from "lucide-react";
import { AntigravityLogo } from "../components/AntigravityLogo";
import { CameraRig } from "../components/CameraRig";
import { HeroCursor } from "../components/SwarmCursors";

const PROMPT_TEXT = "Xin chào";
const GEMINI_REPLY =
  "Chào Gia Thịnh! Google Antigravity đã kết nối dự án dev_dacs (H-Lab). Hôm nay chúng ta tiếp tục module nào?";

export const Scene2ChatMacro: React.FC = () => {
  const frame = useCurrentFrame(); // Local 0..450
  const globalFrame = 150 + frame; // Global 150..600
  const { fps } = useVideoConfig();

  const sceneEnter = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 105, mass: 0.95 },
  });

  const sceneOpacity = interpolate(
    globalFrame,
    [150, 166, 582, 600],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const typedChars = Math.floor(
    interpolate(globalFrame, [235, 302], [0, PROMPT_TEXT.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const visiblePrompt = PROMPT_TEXT.slice(0, typedChars);
  const isPromptSubmitted = globalFrame >= 370;
  const isTypingPrompt = globalFrame >= 230 && !isPromptSubmitted;
  const caretOpacity = isTypingPrompt && Math.sin(frame * 0.36) > -0.15 ? 1 : 0;

  const welcomeOpacity = interpolate(globalFrame, [150, 168, 368, 384], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Macro Camera Zoom-In centered on the glowing blue Send button at frame 330
  const zoomIn = interpolate(globalFrame, [330, 358], [0, 1], {
    easing: Easing.bezier(0.22, 1, 0.36, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const zoomOut = interpolate(globalFrame, [382, 416], [0, 1], {
    easing: Easing.bezier(0.4, 0, 0.2, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const macroProgress = Math.max(0, zoomIn - zoomOut);

  const baseRotateX = 6.5 + Math.sin(frame * 0.022) * 0.9;
  const baseRotateY = -8.5 + Math.cos(frame * 0.018) * 1.1;
  const rotateX = baseRotateX * (1 - macroProgress * 0.52);
  const rotateY = baseRotateY * (1 - macroProgress * 0.52);

  const sendButtonX = 1485;
  const sendButtonY = 852;
  const winSendX = 1206;
  const winSendY = 710;

  const cursorAppear = interpolate(globalFrame, [302, 316, 390, 410], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorGlide = interpolate(globalFrame, [306, 340], [0, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorX = interpolate(cursorGlide, [0, 1], [900, winSendX]);
  const cursorY = interpolate(cursorGlide, [0, 1], [765, winSendY]);

  const clickProgress = interpolate(
    globalFrame,
    [360, 367, 377],
    [0, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const sendBtnScale = interpolate(clickProgress, [0, 1], [1, 0.88]);
  const hasTypedText = typedChars > 0 && !isPromptSubmitted;

  const showReplyBlock = globalFrame >= 395;
  const replySpring = spring({
    frame: globalFrame - 395,
    fps,
    config: { damping: 19, stiffness: 135, mass: 0.8 },
  });

  const replyChars = Math.floor(
    interpolate(globalFrame, [422, 558], [0, GEMINI_REPLY.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const isStreamingReply = globalFrame >= 422 && replyChars < GEMINI_REPLY.length;

  return (
    <AbsoluteFill
      className="bg-[#030407] overflow-hidden"
      style={{ opacity: sceneOpacity }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle 760px at 52% 50%, rgba(37, 99, 235, 0.11) 0%, transparent 74%)",
        }}
      />

      <CameraRig
        perspective={1350}
        scale={0.92 + sceneEnter * 0.08}
        rotateX={rotateX}
        rotateY={rotateY}
        showHorizonGrid
        gridColor="rgba(59, 130, 246, 0.09)"
        ambientParticles
        macroZoom={{
          progress: macroProgress,
          focusX: sendButtonX,
          focusY: sendButtonY,
          zoomScale: 2.6,
        }}
      >
        <div
          className="relative w-[1380px] h-[800px]"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* 3D Backplate Bevel (-22px Z) */}
          <div
            className="pointer-events-none absolute inset-0 rounded-xl border border-white/10 bg-[#05060a]"
            style={{
              transform: "translateZ(-22px) translateX(-8px) translateY(12px)",
              boxShadow:
                "0 60px 140px rgba(0, 0, 0, 0.96), 0 0 70px rgba(37, 99, 235, 0.16)",
            }}
          />

          <div
            className="relative w-full h-full rounded-xl border border-white/15 bg-[#07080c] flex flex-col overflow-visible"
            style={{
              transformStyle: "preserve-3d",
              boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.14)",
            }}
          >
            {/* Top Menu Bar */}
            <div className="h-9 px-4 border-b border-white/[0.07] bg-[#0c0d12] rounded-t-xl flex items-center justify-between text-[11px] text-slate-400">
              <div className="flex items-center gap-4">
                <span className="text-slate-200 font-medium">Antigravity</span>
                <span>Workspace</span>
                <span>View</span>
                <span>Window</span>
              </div>
              <div className="flex items-center gap-4 text-slate-500">
                <span className="text-slate-400 font-medium">Phạm Lê Gia Thịnh</span>
                <span>—</span>
                <span>□</span>
                <span>✕</span>
              </div>
            </div>

            {/* Main Window Split */}
            <div
              className="flex-1 flex rounded-b-xl"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Left Sidebar — Gia Thịnh's Real Antigravity Workspace */}
              <div className="w-[245px] border-r border-white/[0.06] bg-[#0b0c10] p-3 flex flex-col justify-between rounded-bl-xl text-[11.5px]">
                <div className="space-y-3.5">
                  <div className="flex items-center gap-3 px-1.5 py-0.5 text-slate-400">
                    <AntigravityLogo size={18} variant="mono" glow={false} />
                    <PanelLeft className="w-3.5 h-3.5" />
                    <ArrowLeft className="w-3.5 h-3.5 opacity-50" />
                    <ArrowRight className="w-3.5 h-3.5 opacity-50" />
                    <Search className="w-3.5 h-3.5 ml-auto" />
                  </div>

                  <div className="space-y-1">
                    <div className="px-3 py-2 rounded-lg bg-[#161821] border border-white/[0.07] text-slate-100 font-medium flex items-center gap-2">
                      <Plus className="w-3.5 h-3.5 text-slate-300" />
                      <span>New Conversation</span>
                    </div>
                    <div className="px-3 py-1.5 text-slate-400 flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Automations</span>
                    </div>
                    <div className="px-3 py-1.5 text-slate-400 flex items-center gap-2">
                      <Sliders className="w-3.5 h-3.5" />
                      <span>Customizations</span>
                    </div>
                  </div>

                  {/* Gia Thịnh's Real dev_dacs Project Modules */}
                  <div className="space-y-1 pt-1">
                    <div className="px-2 flex items-center justify-between text-[10px] text-slate-500 font-medium">
                      <span>Projects</span>
                      <Folder className="w-3 h-3 text-amber-400" />
                    </div>

                    <div className="px-2 py-1 text-[11px] text-slate-300 font-medium flex items-center gap-1.5">
                      <Folder className="w-3 h-3 text-amber-400 shrink-0" />
                      <span>dev_dacs</span>
                    </div>
                    <div className="pl-4 pr-2 py-1 text-slate-200 flex items-center justify-between">
                      <span className="truncate">H-Lab Frontend · 14 Pages</span>
                      <span className="text-[10px] text-slate-400">now</span>
                    </div>
                    <div className="pl-4 pr-2 py-1 text-slate-200 flex items-center justify-between">
                      <span className="truncate">OOP &amp; PostgreSQL 15 Core</span>
                      <span className="text-[10px] text-slate-500">2h</span>
                    </div>
                    <div className="pl-4 pr-2 py-1 text-slate-200 flex items-center justify-between">
                      <span className="truncate">LabBot AI · Cloud Hybrid</span>
                      <span className="text-[10px] text-slate-500">1d</span>
                    </div>
                  </div>

                  {/* Gia Thịnh's Real Conversations */}
                  <div className="space-y-1 pt-1.5">
                    <div className="px-2 flex items-center justify-between text-[10px] text-slate-500 font-medium">
                      <span>Conversations</span>
                      <Plus className="w-3 h-3" />
                    </div>
                    <div className="px-2.5 py-1.5 rounded-md bg-[#181b26] text-white font-medium flex items-center justify-between">
                      <span className="truncate">Antigravity Showcase</span>
                      <span className="text-[10px] text-slate-400">now</span>
                    </div>
                    <div className="px-2.5 py-1 text-slate-400 flex items-center justify-between">
                      <span className="truncate">Sửa Sang Tiếng Việt</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    </div>
                    <div className="px-2.5 py-1 text-slate-400 flex items-center justify-between">
                      <span className="truncate">Fix Slow Gemini CLI</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    </div>
                    <div className="px-2.5 py-1 text-slate-400 flex items-center justify-between">
                      <span className="truncate">Cleanup Apps &amp; Database</span>
                      <span className="text-[10px] text-slate-600">8d</span>
                    </div>
                  </div>
                </div>

                <div className="px-2 py-1.5 text-slate-400 flex items-center gap-2 border-t border-white/[0.05] pt-2.5">
                  <Settings className="w-3.5 h-3.5" />
                  <span>Phạm Lê Gia Thịnh</span>
                </div>
              </div>

              {/* Right Main Pure-Black AI Stage */}
              <div
                className="relative flex-1 flex flex-col justify-between px-14 py-9 bg-[#020305] rounded-br-xl"
                style={{ transformStyle: "preserve-3d" }}
              >
                {welcomeOpacity > 0.01 && (
                  <div
                    className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-5 pb-16"
                    style={{
                      opacity: welcomeOpacity,
                      transform: "translateZ(26px)",
                    }}
                  >
                    <AntigravityLogo size={68} variant="mono" glow={false} />
                    <h2 className="text-[26px] font-medium text-white tracking-tight">
                      Welcome back, Gia Thịnh. Where should we pick up?
                    </h2>
                  </div>
                )}

                {/* Active Conversation Thread after sending "Xin chào" */}
                <div
                  className="relative z-10 flex flex-col gap-5 pt-2"
                  style={{
                    transformStyle: "preserve-3d",
                    transform: "translateZ(24px)",
                  }}
                >
                  {isPromptSubmitted && (
                    <div
                      className="self-end px-5 py-2.5 rounded-2xl bg-[#161922] border border-white/12 text-white text-[15px] font-medium"
                      style={{
                        opacity: interpolate(globalFrame, [370, 384], [0, 1], {
                          extrapolateLeft: "clamp",
                          extrapolateRight: "clamp",
                        }),
                        transform: "translateZ(16px)",
                        boxShadow: "0 18px 40px rgba(0, 0, 0, 0.75)",
                      }}
                    >
                      {PROMPT_TEXT}
                    </div>
                  )}

                  {showReplyBlock && (
                    <div
                      className="space-y-2.5 max-w-[760px]"
                      style={{
                        opacity: replySpring,
                        transform: `translateZ(${replySpring * 28}px) translateY(${
                          (1 - replySpring) * 10
                        }px)`,
                      }}
                    >
                      <div className="flex items-center gap-2.5 text-xs">
                        <span className="w-2 h-2 rounded-full bg-[#3b82f6] shadow-[0_0_8px_#3b82f6]" />
                        <span className="font-semibold text-white">Gemini 4 Carbon</span>
                        <span className="text-slate-500">High</span>
                        {globalFrame < 422 && (
                          <span className="ml-2 text-[11px] font-mono text-sky-400">
                            Thinking...
                          </span>
                        )}
                      </div>

                      {replyChars > 0 && (
                        <div className="pl-4 border-l-2 border-white/15 text-[15.5px] leading-relaxed text-slate-100 font-medium">
                          <span>{GEMINI_REPLY.slice(0, replyChars)}</span>
                          {isStreamingReply && (
                            <span className="inline-block w-[2px] h-4 ml-1 bg-sky-400 align-middle" />
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Bottom Floating Composer Box */}
                <div
                  className="relative z-20 mx-auto w-[960px] rounded-2xl border border-white/12 bg-[#0b0d13] p-3.5"
                  style={{
                    transformStyle: "preserve-3d",
                    transform: "translateZ(30px)",
                    boxShadow: "0 28px 65px rgba(0, 0, 0, 0.85)",
                  }}
                >
                  <div className="flex items-center gap-4 text-[11px] text-slate-400 pb-2 px-1">
                    <span className="flex items-center gap-1.5">
                      <Monitor className="w-3 h-3" /> This Computer ⌄
                    </span>
                    <span>dev_dacs · H-Lab ⌄</span>
                  </div>

                  <div className="rounded-xl bg-[#11131c] border border-white/[0.07] px-4 py-3">
                    <div className="min-h-[42px] flex items-center text-[18px] font-medium text-white">
                      {isTypingPrompt ? (
                        <div className="flex items-center">
                          <span>{visiblePrompt}</span>
                          <span
                            className="inline-block w-[2px] h-5 ml-0.5 bg-cyan-400"
                            style={{ opacity: caretOpacity }}
                          />
                        </div>
                      ) : (
                        <span className="text-slate-500 text-[16px] font-normal">
                          Ask anything, @ to mention, / for actions
                        </span>
                      )}
                    </div>

                    <div className="mt-2 pt-1 flex items-center justify-between">
                      <div className="flex items-center gap-2.5 text-xs text-slate-300">
                        <Plus className="w-3.5 h-3.5 text-slate-400" />
                        <span className="font-semibold text-white">
                          Gemini 4 Carbon{" "}
                          <span className="text-slate-400 font-normal">High ⌄</span>
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1 text-xs text-slate-400">
                          <Shield className="w-3.5 h-3.5" /> Turbo ⌄
                        </span>
                        <Mic className="w-3.5 h-3.5 text-slate-400" />

                        <div
                          className="relative flex items-center justify-center"
                          style={{ transform: "translateZ(14px)" }}
                        >
                          {clickProgress > 0.01 && (
                            <div
                              className="absolute w-14 h-14 rounded-full border-2 border-sky-300"
                              style={{
                                opacity: 1 - clickProgress * 0.7,
                                transform: `scale(${0.9 + clickProgress * 1.5})`,
                              }}
                            />
                          )}
                          <button
                            type="button"
                            className="w-10 h-10 rounded-full flex items-center justify-center text-white border"
                            style={{
                              backgroundColor: hasTypedText ? "#2563eb" : "#1e2230",
                              borderColor: hasTypedText
                                ? "rgba(125, 211, 252, 0.75)"
                                : "rgba(255, 255, 255, 0.1)",
                              transform: `scale(${sendBtnScale})`,
                              boxShadow: hasTypedText
                                ? "0 0 28px rgba(59, 130, 246, 0.9), 0 0 55px rgba(56, 189, 248, 0.45)"
                                : "none",
                            }}
                          >
                            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <HeroCursor
              x={cursorX}
              y={cursorY}
              z={56}
              clickProgress={clickProgress}
              opacity={cursorAppear}
            />
          </div>
        </div>
      </CameraRig>
    </AbsoluteFill>
  );
};
