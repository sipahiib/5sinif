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
import data from "../../content/anadolu/lesson.json";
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

const ShortVisual: React.FC<{ index: 0 | 1; reveal: boolean; frame: number; revealFrame: number }> = ({
  index,
  reveal,
  frame,
  revealFrame,
}) => {
  const { fps } = useVideoConfig();
  const draw = interpolate(frame, [6, 48], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const ansPop = spring({
    frame: frame - revealFrame,
    fps,
    config: { damping: 12, stiffness: 140 },
  });

  if (index === 0) {
    return (
      <svg
        width="480"
        height="245"
        viewBox="0 0 480 245"
        style={{ transform: `translateY(${Math.sin(frame / 22) * 3}px)` }}
      >
        <rect
          x="105"
          y="22"
          width="270"
          height="196"
          rx="26"
          fill={reveal ? C.greenSoft : "#F4E4CC"}
          stroke={reveal ? C.green : "#9B6D3B"}
          strokeWidth="6"
          opacity={draw}
        />
        {[62, 92, 122, 152].map((y) => (
          <path
            key={y}
            d={`M140 ${y}h200`}
            stroke={reveal ? "#6CC49B" : "#B58550"}
            strokeWidth="5"
            strokeLinecap="round"
            opacity={draw}
          />
        ))}
        <rect
          x="128"
          y="156"
          width="224"
          height="42"
          rx="14"
          fill={reveal ? C.green : C.navy}
          opacity={draw}
          transform={`scale(${reveal ? 0.9 + 0.1 * ansPop : 1})`}
          style={{ transformOrigin: "240px 177px" }}
        />
        <text
          x="240"
          y="183"
          textAnchor="middle"
          fontSize="19"
          fontWeight="950"
          fill="#FFFFFF"
          opacity={draw}
        >
          {reveal ? "HİTİTLER" : "M.Ö. 1280 • KADEŞ"}
        </text>
      </svg>
    );
  }

  return (
    <svg
      width="480"
      height="245"
      viewBox="0 0 480 245"
      style={{ transform: `translateY(${Math.sin(frame / 22) * 3}px)` }}
    >
      <circle
        cx="240"
        cy="110"
        r={88 * draw}
        fill="#FFD454"
        stroke={reveal ? C.green : "#B87A00"}
        strokeWidth="8"
      />
      <circle
        cx="240"
        cy="110"
        r={72 * draw}
        fill="none"
        stroke="#B87A00"
        strokeWidth="3"
        strokeDasharray="8 6"
      />
      <text
        x="240"
        y="102"
        textAnchor="middle"
        fontSize="21"
        fontWeight="950"
        fontFamily={MONO}
        fill={C.ink}
        opacity={draw}
      >
        M.Ö. 700
      </text>
      <text
        x="240"
        y="132"
        textAnchor="middle"
        fontSize="19"
        fontWeight="950"
        fill={reveal ? "#157C51" : C.navy}
        opacity={draw}
      >
        {reveal ? "LİDYALILAR" : "İLK PARA"}
      </text>
      <text
        x="240"
        y="228"
        textAnchor="middle"
        fontSize="22"
        fontWeight="900"
        fill={C.coral}
        opacity={draw}
      >
        TAKAS ✗ → PARA ✓
      </text>
    </svg>
  );
};

const AnadoluShort: React.FC<{ index: 0 | 1 }> = ({ index }) => {
  const frame = useCurrentFrame();
  const spec = data.shorts[index];
  const t = timings.shorts[index];

  const showOptions = frame >= t.qEnd;
  const reveal = frame >= t.reveal;
  const done = frame >= t.answerEnd;

  const progress = Math.min(1, Math.max(0, (frame - t.qEnd) / 150));
  const count = Math.max(1, 5 - Math.floor((frame - t.qEnd) / 30));
  const qNum = index + 1;

  return (
    <AbsoluteFill
      style={{
        background: "#FFFFFF",
        fontFamily: FONT,
        color: C.navy,
        overflow: "hidden",
      }}
    >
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
          SOSYAL BİLGİLER
        </span>
        <div style={{ height: 3, flex: 1, background: C.border }} />
      </div>

      <div
        style={{
          position: "absolute",
          left: 42,
          right: 42,
          top: 130,
          height: 258,
          borderRadius: 28,
          border: `3px solid ${C.border}`,
          background: "#FFFFFF",
          boxShadow: "0 12px 28px rgba(23,59,102,0.09)",
          padding: "20px 24px",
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
            marginTop: 14,
            fontSize: 29,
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
            bottom: 16,
            left: 24,
            right: 24,
            fontSize: 17,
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

      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 414,
          height: 260,
          display: "grid",
          placeItems: "center",
        }}
      >
        <ShortVisual index={index} reveal={reveal} frame={frame} revealFrame={t.reveal} />
      </div>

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
                <div style={{ fontSize: 25, fontWeight: 800 }}>
                  {opt}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <GifCharacter
        name="ibrahim"
        x={589}
        y={698}
        scale={0.95}
        flip
        animate={frame < t.qEnd || (reveal && !done)}
      />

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
            <circle cx="70" cy="70" r="52" fill="none" stroke="#E3EDF7" strokeWidth="10" />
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
            <span style={{ fontSize: 18, fontWeight: 900, marginTop: 7 }}>DÜŞÜN!</span>
          </div>
        </div>
      )}

      {reveal && !done && (
        <div
          style={{
            position: "absolute",
            left: 42,
            top: 1042,
            borderLeft: `6px solid ${C.green}`,
            padding: "13px 20px",
            fontSize: 26,
            fontWeight: 900,
            color: "#157C51",
          }}
        >
          {index === 0 ? "M.Ö. 1280 Kadeş → Hititler" : "M.Ö. 700 İlk Para → Lidyalılar"}
        </div>
      )}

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

      <Audio src={staticFile(`audio/sosyal/anadolu/shorts/question_${qNum}.mp3`)} />
      <Sequence from={t.answerFrom}>
        <Audio src={staticFile(`audio/sosyal/anadolu/shorts/answer_${qNum}.mp3`)} />
      </Sequence>
    </AbsoluteFill>
  );
};

export const Short1: React.FC = () => <AnadoluShort index={0} />;
export const Short2: React.FC = () => <AnadoluShort index={1} />;
