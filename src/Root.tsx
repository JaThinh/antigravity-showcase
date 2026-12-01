import React from "react";
import {
  AbsoluteFill,
  Composition,
  Html5Audio,
  interpolate,
  Sequence,
  staticFile,
} from "remotion";
import { Scene1Intro } from "./scenes/Scene1Intro";
import { Scene2ChatMacro } from "./scenes/Scene2ChatMacro";
import { Scene3Stations } from "./scenes/Scene3Stations";
import { Scene4SwarmHub } from "./scenes/Scene4SwarmHub";
import { Scene5SwarmLab3D } from "./scenes/Scene5SwarmLab3D";
import { Scene6Finale } from "./scenes/Scene6Finale";

export const AntigravityShowcase: React.FC = () => {
  return (
    <AbsoluteFill className="bg-[#06070a] text-white antialiased overflow-hidden">
      {/* Primary Soundtrack extracted from reference video (0s -> 46s, before TikTok outro) */}
      <Sequence durationInFrames={2760} name="BGM-Main">
        <Html5Audio
          src={staticFile("antigravity-bgm.mp3")}
          volume={(f) =>
            interpolate(f, [0, 24, 2650, 2760], [0, 0.95, 0.95, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>

      {/* Seamless Cosmic Finale Tail Crossfade (44s -> 50s) so music resolves smoothly to frame 3000 */}
      <Sequence from={2640} durationInFrames={360} name="BGM-FinaleTail">
        <Html5Audio
          src={staticFile("antigravity-bgm.mp3")}
          trimBefore={2280}
          volume={(f) =>
            interpolate(f, [0, 95, 275, 360], [0, 0.88, 0.85, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>

      {/* Scene 1 (Frames 0–150 | 0–2.5s): Intro Logo & Orbital Ring */}
      <Sequence durationInFrames={150} name="Scene1-Intro">
        <Scene1Intro />
      </Sequence>

      {/* Scene 2 (Frames 150–600 | 2.5–10s): 3D Chat Stage, Typewriter & Macro Cursor Zoom */}
      <Sequence from={150} durationInFrames={450} name="Scene2-ChatMacro">
        <Scene2ChatMacro />
      </Sequence>

      {/* Scene 3 (Frames 600–1200 | 10–20s): Glassmorphism Login & 10-Station Cascade */}
      <Sequence from={600} durationInFrames={600} name="Scene3-Stations">
        <Scene3Stations />
      </Sequence>

      {/* Scene 4 (Frames 1200–1740 | 20–29s): Spotlight & Swarm Rebuild #1 (10A2 Speaking Hub) */}
      <Sequence from={1200} durationInFrames={540} name="Scene4-SwarmHub">
        <Scene4SwarmHub />
      </Sequence>

      {/* Scene 5 (Frames 1740–2280 | 29–38s): Spotlight & Swarm Rebuild #2 (Holo Periodic Lab 3D) */}
      <Sequence from={1740} durationInFrames={540} name="Scene5-SwarmLab3D">
        <Scene5SwarmLab3D />
      </Sequence>

      {/* Scene 6 (Frames 2280–3000 | 38–50s): Cosmic Nebula Kinetic Typography & Starburst Finale */}
      <Sequence from={2280} durationInFrames={720} name="Scene6-Finale">
        <Scene6Finale />
      </Sequence>
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="AntigravityShowcase"
        component={AntigravityShowcase}
        durationInFrames={3000}
        fps={60}
        width={1920}
        height={1080}
      />
    </>
  );
};
