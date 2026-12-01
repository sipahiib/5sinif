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
import { GifCharacter } from "../GifCharacter";

const FONT = "'Inter', 'Helvetica Neue', Arial, sans-serif";
const MONO = "'SF Mono', Menlo, Consolas, monospace";

const C = {
  navy: "#173B66",
  blue: "#1178E8",
  coral: "#EF6A63",
  amber: "#FFC400",
  green: "#24A96E",
  greenSoft: "#E1F9EC",
  ink: "#172638",
  border: "#D1E6F6",
};

const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export const Short: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const spec = data.shorts[0];
  const t = timings.shorts[0];

  const showOptions = frame >= t.qEnd;
  const reveal = frame >= t.reveal;
  const done = frame >= t.answerEnd;

  const progress = Math.min(1, Math.max(0, (frame - t.qEnd) / 150));
  const count = Math.max(1, 5 - Math.floor((frame - t.qEnd) / 30));

  const rectDraw = interpolate(frame, [6, 48], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const gridReveal = spring({
    frame: frame - t.reveal,
    fps,
    config: { damping: 14, stiffness: 130 },
  });

  return (
    <AbsoluteFill
      style={{
        background: "#FFFFFF",
        fontFamily: FONT,
        color: C.navy,
        overflow: "hidden",
      }}
    >
      {/* Top subject pills + divider */}
      <div
        style={{
          position: "absolute",
          left: 42,
          right: 42,
          top: 56,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <span
          style={{
            padding: "9px 18px",
            borderRadius: 30,
            background: C.navy,
            color: "#FFFFFF",
            fontSize: 24,
            fontWeight: 900,
          }}
        >
          5. SINIF
        </span>
        <span
          style={{
            padding: "9px 18px",
            borderRadius: 30,
            background: C.blue,
            color: "#FFFFFF",
            fontSize: 24,
            fontWeight: 900,
          }}
        >
          MATEMATİK
        </span>
        <div style={{ height: 3, flex: 1, background: C.border }} />
      </div>

      {/* Question Card */}
      <div
        style={{
          position: "absolute",
          left: 42,
          right: 42,
          top: 130,
          height: 256,
          borderRadius: 28,
          border: `3px solid ${C.border}`,
          background: "#FFFFFF",
          boxShadow: "0 12px 28px rgba(23,59,102,0.09)",
          padding: "22px 24px",
          boxSizing: "border-box",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 13,
              background: C.amber,
              color: C.navy,
              fontSize: 31,
              fontWeight: 950,
              display: "grid",
              placeItems: "center",
            }}
          >
            ?
          </div>
          <div style={{ fontSize: 21, fontWeight: 900, color: C.blue }}>
            HIZLI SORU • {spec.topic}
          </div>
        </div>
        <div
          style={{
            marginTop: 16,
            fontSize: 32,
            lineHeight: 1.2,
            fontWeight: 900,
            color: C.ink,
          }}
        >
          {spec.question}
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 18,
            left: 24,
            right: 24,
            fontSize: 19,
            fontWeight: 700,
            background: "#EFF7FE",
            color: C.navy,
            borderRadius: 12,
            padding: "8px 12px",
          }}
        >
          {spec.hint}
        </div>
      </div>

      {/* Illustration Zone (strictly separated above options at top: 708) */}
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 412,
          height: 260,
          display: "grid",
          placeItems: "center",
        }}
      >
        <svg
          width="460"
          height="245"
          viewBox="0 0 460 245"
          style={{ transform: `translateY(${Math.sin(frame / 22) * 3}px)` }}
        >
          <rect
            x="95"
            y="34"
            width="270"
            height="160"
            rx="10"
            fill="#F4FAFF"
            opacity={rectDraw}
          />
          {reveal &&
            Array.from({ length: 4 }).map((_, r) =>
              Array.from({ length: 6 }).map((__, c) => (
                <rect
                  key={`${r}-${c}`}
                  x={95 + c * 45}
                  y={34 + r * 40}
                  width="45"
                  height="40"
                  fill={C.greenSoft}
                  stroke="#90D4B4"
                  strokeWidth="2"
                  opacity={gridReveal}
                />
              ))
            )}
          <rect
            x="95"
            y="34"
            width="270"
            height="160"
            rx="8"
            fill="none"
            stroke={reveal ? C.green : C.blue}
            strokeWidth="8"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={1 - rectDraw}
          />
          <text
            x="230"
            y="224"
            textAnchor="middle"
            fontSize="26"
            fontWeight="900"
            fontFamily={MONO}
            fill={C.navy}
            opacity={rectDraw}
          >
            6 cm
          </text>
          <text
            x="45"
            y="122"
            textAnchor="middle"
            fontSize="26"
            fontWeight="900"
            fontFamily={MONO}
            fill={C.coral}
            opacity={rectDraw}
          >
            4 cm
          </text>
          <text
            x="230"
            y="124"
            textAnchor="middle"
            fontSize={reveal ? "36" : "48"}
            fontWeight="950"
            fontFamily={MONO}
            fill={reveal ? "#157C51" : C.blue}
            opacity={rectDraw}
          >
            {reveal ? "24 cm²" : "A = ?"}
          </text>
        </svg>
      </div>

      {/* Options */}
      {showOptions && (
        <div
          style={{
            position: "absolute",
            left: 42,
            top: 708,
            width: 422,
            display: "flex",
            flexDirection: "column",
            gap: 11,
          }}
        >
          {spec.options.map((opt, i) => {
            const isCorrect = reveal && i === spec.correct;
            return (
              <div
                key={opt}
                style={{
                  height: 60,
                  boxSizing: "border-box",
                  borderRadius: 16,
                  padding: "7px 12px",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  border: `3px solid ${isCorrect ? C.green : "#C6DDED"}`,
                  background: isCorrect ? C.greenSoft : "#FFFFFF",
                  boxShadow: "0 5px 12px rgba(23,59,102,0.07)",
                }}
              >
                <div
                  style={{
                    width: 37,
                    height: 37,
                    borderRadius: 10,
                    background: isCorrect ? C.green : "#EAF3FC",
                    color: isCorrect ? "#FFFFFF" : C.navy,
                    fontWeight: 900,
                    fontSize: 24,
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  {isCorrect ? "✓" : String.fromCharCode(65 + i)}
                </div>
                <div style={{ fontSize: 25, fontWeight: 800, fontFamily: MONO }}>
                  {opt}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Ibrahim continuous from frame 0 to final frame */}
      <GifCharacter
        name="ibrahim"
        x={589}
        y={698}
        scale={0.95}
        flip
        animate={frame < t.qEnd || (reveal && !done)}
      />

      {/* 5s Countdown Timer */}
      {showOptions && !reveal && (
        <div
          style={{
            position: "absolute",
            left: 183,
            top: 1012,
            width: 140,
            height: 140,
          }}
        >
          <svg
            width="140"
            height="140"
            viewBox="0 0 140 140"
            style={{ position: "absolute", transform: "rotate(-90deg)" }}
          >
            <circle
              cx="70"
              cy="70"
              r="52"
              fill="none"
              stroke="#E3EDF7"
              strokeWidth="10"
            />
            <circle
              cx="70"
              cy="70"
              r="52"
              fill="none"
              stroke={C.amber}
              strokeWidth="10"
              strokeDasharray={2 * Math.PI * 52}
              strokeDashoffset={2 * Math.PI * 52 * progress}
              strokeLinecap="round"
            />
          </svg>
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <strong style={{ fontSize: 48, lineHeight: 1 }}>{count}</strong>
            <span style={{ fontSize: 18, fontWeight: 900, marginTop: 7 }}>
              DÜŞÜN!
            </span>
          </div>
        </div>
      )}

      {/* Reveal explanation bar */}
      {reveal && !done && (
        <div
          style={{
            position: "absolute",
            left: 42,
            top: 1042,
            borderLeft: `6px solid ${C.green}`,
            padding: "13px 20px",
            fontSize: 28,
            fontWeight: 900,
            fontFamily: MONO,
            color: "#157C51",
          }}
        >
          6 cm × 4 cm = 24 cm²
        </div>
      )}

      {/* Congrats card at answer end */}
      {done && (
        <div
          style={{
            position: "absolute",
            left: 42,
            right: 42,
            top: 1042,
            height: 144,
            borderRadius: 26,
            background: "#EFFAF6",
            border: `3px solid ${C.green}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 52,
            fontWeight: 900,
            color: C.navy,
          }}
        >
          Tebrikler!
        </div>
      )}

      <Audio src={staticFile("audio/matematik/geo-nicelikler/shorts/question.mp3")} />
      <Sequence from={t.answerFrom}>
        <Audio src={staticFile("audio/matematik/geo-nicelikler/shorts/answer.mp3")} />
      </Sequence>
    </AbsoluteFill>
  );
};
