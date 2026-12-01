import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import data from "../../content/geo-nicelikler/lesson.json";
import timings from "./timings.json";
import { ChannelLowerThird } from "../previews/channel-lower-third/ChannelLowerThirdPreview";

const FONT = "'Inter', 'Helvetica Neue', Arial, sans-serif";
const MONO = "'SF Mono', Menlo, Consolas, monospace";

const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const sum = (items: { frames: number }[], until = items.length) =>
  items.slice(0, until).reduce((acc, item) => acc + item.frames, 0);

export const kurzDuration = () => sum(timings.kurz);

const SCENE_BG = ["#0E2448", "#005F6B", "#4A148C", "#8E1B4B"];

const Lumi: React.FC<{
  side: "left" | "right";
  sceneFrames: number;
}> = ({ side, sceneFrames }) => {
  const frame = useCurrentFrame();
  const entry = interpolate(frame, [0, Math.min(48, sceneFrames * 0.25)], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const restX = side === "left" ? 128 : 795;
  const startX = side === "left" ? 80 : 845;
  const x = interpolate(entry, [0, 1], [startX, restX]);
  const bob = Math.sin(frame / 14) * 4;
  const wave = Math.sin(frame / 10) * 6;
  const blink = frame % 95 < 5 ? 2.5 : 13;

  return (
    <svg
      width="138"
      height="207"
      viewBox="0 0 240 360"
      style={{
        position: "absolute",
        left: x - 69,
        top: 235 + bob,
        transform: `scaleX(${side === "right" ? -1 : 1})`,
        zIndex: 25,
      }}
    >
      {/* Antenna */}
      <path d="M120 44V14" stroke="#00E5FF" strokeWidth="11" strokeLinecap="round" />
      <circle cx="120" cy="14" r="13" fill="#FFE600" />
      {/* Head */}
      <rect x="35" y="50" width="170" height="136" rx="54" fill="#00E5FF" stroke="#FFE600" strokeWidth="10" />
      <rect x="62" y="88" width="116" height="62" rx="23" fill="#171147" />
      <ellipse cx="94" cy="118" rx="13" ry={blink} fill="#FFE600" />
      <ellipse cx="147" cy="118" rx="13" ry={blink} fill="#FFE600" />
      {/* Torso */}
      <rect x="70" y="202" width="100" height="102" rx="35" fill="#FF2E7E" stroke="#00E5FF" strokeWidth="9" />
      <circle cx="120" cy="252" r="18" fill="#FFE600" />
      {/* Arms & Hands */}
      <path
        d={`M67 222 L24 ${264 + wave} M173 222 L216 ${264 - wave}`}
        stroke="#00E5FF"
        strokeWidth="22"
        strokeLinecap="round"
      />
      <circle cx="24" cy={264 + wave} r="17" fill="#FFE600" />
      <circle cx="216" cy={264 - wave} r="17" fill="#FFE600" />
      {/* Legs */}
      <path d="M92 302l-12 42m68-42 12 42" stroke="#00E5FF" strokeWidth="22" strokeLinecap="round" />
      <circle cx="78" cy="346" r="12" fill="#FFE600" />
      <circle cx="162" cy="346" r="12" fill="#FFE600" />
    </svg>
  );
};

const KurzEvent1: React.FC = () => {
  const frame = useCurrentFrame();
  const trace = interpolate(frame, [20, 260], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const fillScale = interpolate(frame, [260, 460], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.back(1.2)),
  });

  const perimLen = 760;
  return (
    <div style={{ position: "absolute", left: 48, top: 130, width: 640, height: 356, display: "flex", gap: 24 }}>
      <div
        style={{
          flex: 1,
          borderRadius: 28,
          background: "#14356B",
          border: "4px solid #00E5FF",
          padding: 20,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontSize: 22, fontWeight: 950, color: "#00E5FF", letterSpacing: 1 }}>
          ÇEVRE = DIŞ SINIR
        </div>
        <svg width="260" height="175" viewBox="0 0 260 175">
          <rect
            x="35"
            y="25"
            width="190"
            height="120"
            rx="10"
            fill="#0A1E40"
            stroke="#295296"
            strokeWidth="6"
          />
          <rect
            x="35"
            y="25"
            width="190"
            height="120"
            rx="10"
            fill="none"
            stroke="#FFE600"
            strokeWidth="12"
            strokeDasharray={perimLen}
            strokeDashoffset={perimLen * (1 - trace)}
          />
          <text x="130" y="91" textAnchor="middle" fontSize="17" fontWeight="900" fill="#FFFFFF">
            KENAR TOPLAMI
          </text>
        </svg>
        <div style={{ display: "flex", gap: 8 }}>
          {["cm", "m", "km"].map((u) => (
            <div
              key={u}
              style={{
                padding: "7px 16px",
                borderRadius: 999,
                background: "#FFE600",
                color: "#0E2448",
                fontSize: 18,
                fontWeight: 950,
                fontFamily: MONO,
              }}
            >
              {u}
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          flex: 1,
          borderRadius: 28,
          background: "#261862",
          border: "4px solid #FF2E7E",
          padding: 20,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontSize: 22, fontWeight: 950, color: "#FF2E7E", letterSpacing: 1 }}>
          ALAN = İÇ YÜZEY
        </div>
        <svg width="260" height="175" viewBox="0 0 260 175">
          <rect
            x="35"
            y="25"
            width="190"
            height="120"
            rx="10"
            fill="#140C3A"
            stroke="#FF2E7E"
            strokeWidth="8"
          />
          <rect
            x={35 + (1 - fillScale) * 95}
            y={25 + (1 - fillScale) * 60}
            width={190 * fillScale}
            height={120 * fillScale}
            rx="6"
            fill="#65F23A"
          />
          <text
            x="130"
            y="91"
            textAnchor="middle"
            fontSize="17"
            fontWeight="900"
            fill={fillScale > 0.5 ? "#0E2448" : "#FFFFFF"}
          >
            KAPLANAN ALAN
          </text>
        </svg>
        <div
          style={{
            padding: "7px 18px",
            borderRadius: 999,
            background: "#65F23A",
            color: "#0E2448",
            fontSize: 18,
            fontWeight: 950,
          }}
        >
          BİRİM KARE / cm²
        </div>
      </div>
    </div>
  );
};

const KurzEvent2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const items = [
    { label: "BAHÇE ÇİTİ", bg: "#00897B", accent: "#FFE600", tag: "EV & BAHÇE", delay: 15 },
    { label: "KOŞU PARKURU", bg: "#0277BD", accent: "#65F23A", tag: "SPOR", delay: 110 },
    { label: "HEDİYE KURDELESİ", bg: "#C2185B", accent: "#00E5FF", tag: "PAKETLEME", delay: 205 },
    { label: "BEL ÖLÇÜSÜ", bg: "#E65100", accent: "#FFE600", tag: "MODA", delay: 300 },
  ];

  // Keep height <= 284 (y=124..408) so ChannelLowerThird at y=423..514 is completely clear!
  return (
    <div
      style={{
        position: "absolute",
        left: 222,
        top: 124,
        width: 690,
        height: 284,
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gridTemplateRows: "1fr 1fr",
        gap: 16,
      }}
    >
      {items.map((item, idx) => {
        const pop = spring({
          frame: frame - item.delay,
          fps,
          config: { damping: 14, stiffness: 130 },
        });
        const pulse = 1 + Math.sin((frame - item.delay) / 14) * 0.02;
        return (
          <div
            key={item.label}
            style={{
              borderRadius: 24,
              background: item.bg,
              border: `4px solid ${item.accent}`,
              padding: "12px 18px",
              display: "flex",
              alignItems: "center",
              gap: 16,
              opacity: 0.35 + 0.65 * pop,
              transform: `scale(${(0.92 + 0.08 * pop) * (pop > 0.8 ? pulse : 1)})`,
            }}
          >
            <svg width="82" height="82" viewBox="0 0 82 82" style={{ flex: "0 0 auto" }}>
              <circle cx="41" cy="41" r="39" fill="#0A2239" />
              {idx === 0 && (
                <>
                  <rect x="16" y="24" width="50" height="36" rx="4" fill="#65F23A" />
                  <rect x="16" y="24" width="50" height="36" rx="4" fill="none" stroke="#FFE600" strokeWidth="6" />
                </>
              )}
              {idx === 1 && (
                <>
                  <ellipse cx="41" cy="41" rx="27" ry="17" fill="none" stroke="#65F23A" strokeWidth="8" />
                  <circle cx={41 + Math.cos(frame / 10) * 27} cy={41 + Math.sin(frame / 10) * 17} r="6" fill="#FFE600" />
                </>
              )}
              {idx === 2 && (
                <>
                  <rect x="20" y="25" width="42" height="36" rx="5" fill="#FFE600" />
                  <rect x="36" y="25" width="10" height="36" fill="#FF2E7E" />
                  <rect x="20" y="38" width="42" height="9" fill="#FF2E7E" />
                </>
              )}
              {idx === 3 && (
                <>
                  <path d="M27 18 L55 18 L51 38 L62 64 L20 64 L31 38 Z" fill="#00E5FF" />
                  <rect x="28" y="36" width="26" height="7" rx="3" fill="#FFE600" />
                </>
              )}
            </svg>
            <div>
              <div style={{ fontSize: 13, fontWeight: 900, color: item.accent, letterSpacing: 1 }}>
                {item.tag}
              </div>
              <div style={{ fontSize: 22, fontWeight: 950, color: "#FFFFFF", marginTop: 3 }}>
                {item.label}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const KurzEvent3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const filled = Math.min(
    15,
    Math.max(0, Math.floor(interpolate(frame, [40, 360], [0, 15.99], clamp)))
  );
  const colors = ["#00E5FF", "#FFE600", "#65F23A"];

  return (
    <div
      style={{
        position: "absolute",
        left: 48,
        top: 128,
        width: 645,
        height: 360,
        borderRadius: 28,
        background: "#2F0B5E",
        border: "4px solid #00E5FF",
        padding: 22,
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        gap: 22,
      }}
    >
      <svg width="350" height="270" viewBox="0 0 350 270">
        {Array.from({ length: 3 }).map((_, r) =>
          Array.from({ length: 5 }).map((__, c) => {
            const idx = r * 5 + c;
            const on = idx < filled;
            const pop = spring({
              frame: frame - (40 + idx * 20),
              fps,
              config: { damping: 12, stiffness: 160 },
            });
            return (
              <rect
                key={`${r}-${c}`}
                x={25 + c * 60}
                y={22 + r * 60}
                width="60"
                height="60"
                fill={on ? colors[r] : "#1B073A"}
                stroke="#FFFFFF"
                strokeWidth="4"
                opacity={on ? 0.35 + 0.65 * pop : 0.5}
              />
            );
          })
        )}
        <text x="175" y="232" textAnchor="middle" fontSize="22" fontWeight="950" fill="#FFE600">
          5 × 3 = {filled === 15 ? 15 : filled} BİRİM KARE
        </text>
      </svg>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
        <div
          style={{
            padding: "14px 16px",
            borderRadius: 20,
            background: "#65F23A",
            color: "#1B073A",
            fontSize: 20,
            fontWeight: 950,
            textAlign: "center",
          }}
        >
          BOŞLUK YOK!
        </div>
        <div
          style={{
            padding: "14px 16px",
            borderRadius: 20,
            background: "#FF2E7E",
            color: "#FFFFFF",
            fontSize: 20,
            fontWeight: 950,
            textAlign: "center",
          }}
        >
          ÜST ÜSTE YOK!
        </div>
        <div
          style={{
            padding: "12px 14px",
            borderRadius: 18,
            background: "#1B073A",
            border: "3px solid #FFE600",
            color: "#FFFFFF",
            fontSize: 18,
            fontWeight: 900,
            textAlign: "center",
          }}
        >
          UZUN × KISA
        </div>
      </div>
    </div>
  );
};

const KurzEvent4: React.FC = () => {
  const frame = useCurrentFrame();
  const rectP = interpolate(frame, [40, 260], [0, 1], clamp);
  const sqP = interpolate(frame, [280, 500], [0, 1], clamp);

  return (
    <div
      style={{
        position: "absolute",
        left: 222,
        top: 128,
        width: 690,
        height: 360,
        display: "flex",
        gap: 20,
      }}
    >
      <div
        style={{
          flex: 1,
          borderRadius: 28,
          background: "#5C0D30",
          border: "4px solid #00E5FF",
          padding: 20,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontSize: 22, fontWeight: 950, color: "#00E5FF" }}>
          DİKDÖRTGEN (KLMN)
        </div>
        <svg width="280" height="170" viewBox="0 0 280 170">
          <rect x="48" y="34" width="184" height="102" fill="#00E5FF" opacity={0.25 + 0.75 * rectP} />
          <rect x="48" y="34" width="184" height="102" fill="none" stroke="#FFFFFF" strokeWidth="6" />
          <text x="36" y="28" fontSize="18" fontWeight="900" fill="#FFE600">N</text>
          <text x="236" y="28" fontSize="18" fontWeight="900" fill="#FFE600">M</text>
          <text x="36" y="152" fontSize="18" fontWeight="900" fill="#FFE600">K</text>
          <text x="236" y="152" fontSize="18" fontWeight="900" fill="#FFE600">L</text>
          <text x="140" y="24" textAnchor="middle" fontSize="22" fontWeight="950" fontFamily={MONO} fill="#FFFFFF">a</text>
          <text x="252" y="92" textAnchor="middle" fontSize="22" fontWeight="950" fontFamily={MONO} fill="#FFFFFF">b</text>
        </svg>
        <div
          style={{
            padding: "10px 22px",
            borderRadius: 999,
            background: "#FFE600",
            color: "#3A071E",
            fontSize: 25,
            fontWeight: 950,
            fontFamily: MONO,
          }}
        >
          A(KLMN) = a × b
        </div>
      </div>

      <div
        style={{
          flex: 1,
          borderRadius: 28,
          background: "#5C0D30",
          border: "4px solid #65F23A",
          padding: 20,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontSize: 22, fontWeight: 950, color: "#65F23A" }}>
          KARE (EFGH)
        </div>
        <svg width="280" height="170" viewBox="0 0 280 170">
          <rect x="82" y="28" width="116" height="116" fill="#65F23A" opacity={0.25 + 0.75 * sqP} />
          <rect x="82" y="28" width="116" height="116" fill="none" stroke="#FFFFFF" strokeWidth="6" />
          <text x="68" y="24" fontSize="18" fontWeight="900" fill="#FFE600">H</text>
          <text x="204" y="24" fontSize="18" fontWeight="900" fill="#FFE600">G</text>
          <text x="68" y="154" fontSize="18" fontWeight="900" fill="#FFE600">E</text>
          <text x="204" y="154" fontSize="18" fontWeight="900" fill="#FFE600">F</text>
          <text x="140" y="20" textAnchor="middle" fontSize="22" fontWeight="950" fontFamily={MONO} fill="#FFFFFF">a</text>
          <text x="216" y="92" textAnchor="middle" fontSize="22" fontWeight="950" fontFamily={MONO} fill="#FFFFFF">a</text>
        </svg>
        <div
          style={{
            padding: "10px 22px",
            borderRadius: 999,
            background: "#65F23A",
            color: "#3A071E",
            fontSize: 25,
            fontWeight: 950,
            fontFamily: MONO,
          }}
        >
          A(EFGH) = a × a
        </div>
      </div>
    </div>
  );
};

const KurzScene: React.FC<{ index: number }> = ({ index }) => {
  const frame = useCurrentFrame();
  const scene = data.kurz[index];
  const timing = timings.kurz[index];
  const side: "left" | "right" = index % 2 === 0 ? "right" : "left";

  const visual = [
    <KurzEvent1 key="k1" />,
    <KurzEvent2 key="k2" />,
    <KurzEvent3 key="k3" />,
    <KurzEvent4 key="k4" />,
  ][index];

  const progress = interpolate(frame, [0, timing.frames], [0, 100], clamp);

  return (
    <AbsoluteFill
      style={{
        background: SCENE_BG[index],
        fontFamily: FONT,
        color: "#FFFFFF",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div
        style={{
          position: "absolute",
          left: 48,
          right: 48,
          top: 34,
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        <div
          style={{
            padding: "7px 14px",
            borderRadius: 999,
            background: "#FFE600",
            color: "#0E2448",
            fontSize: 13,
            fontWeight: 950,
            letterSpacing: 1,
          }}
        >
          5. SINIF • MATEMATİK
        </div>
        <div style={{ fontSize: 34, fontWeight: 950, letterSpacing: -0.5 }}>
          {scene.title}
        </div>
      </div>

      {/* Top Progress Bar (leaves bottom clear for ChannelLowerThird) */}
      <div
        style={{
          position: "absolute",
          left: 48,
          right: 48,
          top: 94,
          height: 7,
          borderRadius: 99,
          background: "rgba(255,255,255,0.22)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progress}%`,
            background: "#FFE600",
            borderRadius: 99,
          }}
        />
      </div>

      {visual}
      <Lumi side={side} sceneFrames={timing.frames} />
      <Audio
        src={staticFile(`audio/matematik/geo-nicelikler/kurz/${scene.id}.mp3`)}
      />
    </AbsoluteFill>
  );
};

export const Kurz: React.FC = () => (
  <AbsoluteFill>
    {timings.kurz.map((timing, i) => (
      <Sequence
        key={data.kurz[i].id}
        from={sum(timings.kurz, i)}
        durationInFrames={timing.frames}
        premountFor={30}
      >
        <KurzScene index={i} />
      </Sequence>
    ))}
    <Sequence from={870} durationInFrames={210}>
      <ChannelLowerThird />
    </Sequence>
  </AbsoluteFill>
);
