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
import { ChannelLowerThird } from "../previews/channel-lower-third/ChannelLowerThirdPreview";
import { CtaOptionOne } from "../previews/cta-option-1/CtaOptionOne";

const C = {
  ink: "#101820",
  white: "#FFFFFF",
  turquoise: "#3AD6C5",
  turquoiseSoft: "#E6FAF7",
  turquoiseDark: "#128B7E",
  amber: "#FFB454",
  amberSoft: "#FFF4E0",
  amberDark: "#B86B00",
  navy: "#173B66",
  blue: "#2D73C7",
  blueSoft: "#EAF4FF",
  coral: "#EF6A63",
  coralSoft: "#FFF0EF",
  border: "#D9E6F2",
  muted: "#536578",
};

const FONT = "'Inter', 'Helvetica Neue', Arial, sans-serif";
const MONO = "'SF Mono', Menlo, Consolas, monospace";

const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const sum = (items: { frames: number }[], until = items.length) =>
  items.slice(0, until).reduce((acc, item) => acc + item.frames, 0);

export const mainDuration = () => sum(timings.main) + 210;

const Pop: React.FC<{
  children: React.ReactNode;
  delay?: number;
  style?: React.CSSProperties;
}> = ({ children, delay = 0, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: frame - delay,
    fps,
    config: { damping: 16, stiffness: 115, mass: 0.8 },
  });
  return (
    <div
      style={{
        opacity: p,
        transform: `translateY(${(1 - p) * 14}px) scale(${0.97 + p * 0.03})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

const Header: React.FC<{ title: string }> = ({ title }) => (
  <div
    style={{
      position: "absolute",
      left: 48,
      right: 48,
      top: 34,
      height: 54,
      display: "flex",
      alignItems: "center",
      gap: 14,
      borderBottom: `3px solid ${C.turquoise}`,
    }}
  >
    <div
      style={{
        padding: "6px 13px",
        borderRadius: 999,
        background: C.navy,
        color: C.white,
        fontSize: 12,
        fontWeight: 900,
        letterSpacing: 1.1,
        flex: "0 0 auto",
      }}
    >
      5. SINIF • MATEMATİK
    </div>
    <div
      style={{
        fontSize: 25,
        fontWeight: 900,
        color: C.ink,
        letterSpacing: -0.4,
      }}
    >
      {title}
    </div>
  </div>
);

const Scene1Perimeter: React.FC = () => {
  const frame = useCurrentFrame();
  const trace = interpolate(frame, [24, 240], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const totalLen = 2 * (260 + 130); // 780
  const dashOffset = totalLen * (1 - trace);

  // Compute tracer dot position along rectangle (60, 35) -> (320, 35) -> (320, 165) -> (60, 165) -> (60, 35)
  const d = trace * totalLen;
  let dotX = 60;
  let dotY = 35;
  if (d <= 260) {
    dotX = 60 + d;
    dotY = 35;
  } else if (d <= 390) {
    dotX = 320;
    dotY = 35 + (d - 260);
  } else if (d <= 650) {
    dotX = 320 - (d - 390);
    dotY = 165;
  } else {
    dotX = 60;
    dotY = 165 - (d - 650);
  }

  const s1 = trace > 0.05;
  const s2 = trace > 0.34;
  const s3 = trace > 0.52;
  const s4 = trace > 0.85;
  const currentSum =
    (s1 ? 8 : 0) + (s2 ? 5 : 0) + (s3 ? 8 : 0) + (s4 ? 5 : 0);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14, height: "100%" }}>
      <div
        style={{
          padding: "14px 20px",
          borderRadius: 18,
          background: C.blueSoft,
          border: `2px solid ${C.border}`,
          fontSize: 21,
          lineHeight: 1.35,
          fontWeight: 700,
          color: C.ink,
        }}
      >
        Bir geometrik şeklin{" "}
        <span style={{ color: C.navy, fontWeight: 900 }}>çevresi</span>,
        şekli çevreleyen{" "}
        <span style={{ color: C.blue, fontWeight: 900 }}>
          tüm kenar uzunluklarının toplamıdır
        </span>
        .
      </div>

      <Pop delay={10} style={{ flex: 1 }}>
        <div
          style={{
            height: 222,
            borderRadius: 22,
            background: C.white,
            border: `2px solid ${C.border}`,
            boxShadow: "0 12px 30px rgba(23,59,102,0.07)",
            display: "flex",
            alignItems: "center",
            padding: "0 20px",
            gap: 16,
          }}
        >
          <svg width="380" height="205" viewBox="0 0 380 205">
            <rect
              x="60"
              y="35"
              width="260"
              height="130"
              rx="4"
              fill="#F5FAFF"
              stroke="#C9D9E8"
              strokeWidth="4"
              strokeDasharray="8 6"
            />
            <path
              d="M60 35 H320 V165 H60 Z"
              fill="none"
              stroke={C.turquoise}
              strokeWidth="8"
              strokeLinejoin="round"
              strokeDasharray={totalLen}
              strokeDashoffset={dashOffset}
            />
            {trace > 0.01 && (
              <circle
                cx={dotX}
                cy={dotY}
                r="9"
                fill={C.amber}
                stroke={C.ink}
                strokeWidth="3"
              />
            )}
            <text
              x="190"
              y="22"
              textAnchor="middle"
              fontSize="18"
              fontWeight="900"
              fontFamily={MONO}
              fill={s1 ? C.navy : C.muted}
            >
              8 cm
            </text>
            <text
              x="350"
              y="105"
              textAnchor="middle"
              fontSize="18"
              fontWeight="900"
              fontFamily={MONO}
              fill={s2 ? C.navy : C.muted}
            >
              5 cm
            </text>
            <text
              x="190"
              y="192"
              textAnchor="middle"
              fontSize="18"
              fontWeight="900"
              fontFamily={MONO}
              fill={s3 ? C.navy : C.muted}
            >
              8 cm
            </text>
            <text
              x="30"
              y="105"
              textAnchor="middle"
              fontSize="18"
              fontWeight="900"
              fontFamily={MONO}
              fill={s4 ? C.navy : C.muted}
            >
              5 cm
            </text>
            <text
              x="190"
              y="107"
              textAnchor="middle"
              fontSize="17"
              fontWeight="800"
              fill={C.muted}
            >
              DIŞ SINIR TOPLAMI
            </text>
          </svg>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ fontSize: 15, fontWeight: 800, color: C.muted, letterSpacing: 0.6 }}>
              KENAR TOPLAMI
            </div>
            <div
              style={{
                padding: "12px 14px",
                borderRadius: 14,
                background: C.turquoiseSoft,
                border: `2px solid ${C.turquoise}`,
                fontFamily: MONO,
                fontSize: 20,
                fontWeight: 900,
                color: C.ink,
                lineHeight: 1.4,
              }}
            >
              8 + 5 + 8 + 5
              <div style={{ fontSize: 26, color: C.turquoiseDark, marginTop: 4 }}>
                = {currentSum} cm
              </div>
            </div>
          </div>
        </div>
      </Pop>

      <Pop delay={24}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "12px 18px",
            borderRadius: 16,
            background: C.amberSoft,
            border: `2px solid ${C.amber}`,
          }}
        >
          <span style={{ fontSize: 18, fontWeight: 800, color: C.ink }}>
            Uzunluk ölçü birimleri:
          </span>
          {[
            "santimetre (cm)",
            "metre (m)",
            "kilometre (km)",
          ].map((u) => (
            <span
              key={u}
              style={{
                padding: "6px 12px",
                borderRadius: 999,
                background: C.white,
                border: `2px solid ${C.amber}`,
                fontSize: 16,
                fontWeight: 900,
                color: C.ink,
              }}
            >
              {u}
            </span>
          ))}
        </div>
      </Pop>
    </div>
  );
};

const Scene2GardenSport: React.FC = () => {
  const frame = useCurrentFrame();
  const fenceProgress = interpolate(frame, [20, 210], [0, 1], clamp);
  const runnerAngle = interpolate(frame, [180, 560], [0, Math.PI * 2], clamp);
  const runnerX = 160 + Math.cos(runnerAngle - Math.PI / 2) * 104;
  const runnerY = 80 + Math.sin(runnerAngle - Math.PI / 2) * 48;
  const lapDist = Math.round(
    interpolate(frame, [180, 560], [0, 400], clamp)
  );

  const posts = [
    [52, 24],
    [106, 24],
    [160, 24],
    [214, 24],
    [268, 24],
    [268, 72],
    [268, 120],
    [214, 120],
    [160, 120],
    [106, 120],
    [52, 120],
    [52, 72],
  ];

  return (
    <div style={{ display: "flex", gap: 20, height: 300 }}>
      <Pop delay={4} style={{ flex: 1 }}>
        <div
          style={{
            height: "100%",
            borderRadius: 22,
            background: C.white,
            border: `2px solid ${C.border}`,
            boxShadow: "0 12px 28px rgba(23,59,102,0.08)",
            padding: 18,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                padding: "5px 11px",
                borderRadius: 999,
                background: C.turquoiseSoft,
                color: C.turquoiseDark,
                fontSize: 13,
                fontWeight: 900,
              }}
            >
              EV VE BAHÇE
            </span>
            <span style={{ fontSize: 18, fontWeight: 900, color: C.ink }}>
              Bahçe Düzenlemesi
            </span>
          </div>

          <svg width="305" height="145" viewBox="0 0 320 145" style={{ alignSelf: "center" }}>
            <rect x="52" y="24" width="216" height="96" rx="10" fill="#E3F6DF" />
            <circle cx="115" cy="70" r="18" fill="#7BD17A" />
            <circle cx="195" cy="76" r="14" fill="#9AE094" />
            <rect
              x="52"
              y="24"
              width="216"
              height="96"
              rx="4"
              fill="none"
              stroke={C.amber}
              strokeWidth="6"
              strokeDasharray={624}
              strokeDashoffset={624 * (1 - fenceProgress)}
            />
            {posts.map(([px, py], i) => {
              const show = fenceProgress >= i / posts.length;
              return (
                <rect
                  key={i}
                  x={px - 5}
                  y={py - 9}
                  width="10"
                  height="18"
                  rx="2"
                  fill={show ? "#B56E2A" : "transparent"}
                  stroke={show ? C.ink : "transparent"}
                  strokeWidth="2"
                />
              );
            })}
          </svg>

          <div style={{ fontSize: 17, lineHeight: 1.35, fontWeight: 700, color: C.muted }}>
            Bahçenin etrafına çit çekmek için gereken çit uzunluğu çevresi ölçülerek belirlenir.
          </div>
        </div>
      </Pop>

      <Pop delay={14} style={{ flex: 1 }}>
        <div
          style={{
            height: "100%",
            borderRadius: 22,
            background: C.white,
            border: `2px solid ${C.border}`,
            boxShadow: "0 12px 28px rgba(23,59,102,0.08)",
            padding: 18,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                padding: "5px 11px",
                borderRadius: 999,
                background: C.blueSoft,
                color: C.blue,
                fontSize: 13,
                fontWeight: 900,
              }}
            >
              SPOR VE OYUN
            </span>
            <span style={{ fontSize: 18, fontWeight: 900, color: C.ink }}>
              Koşu Parkuru
            </span>
          </div>

          <svg width="305" height="145" viewBox="0 0 320 145" style={{ alignSelf: "center" }}>
            <ellipse cx="160" cy="80" rx="118" ry="60" fill="#FDE6DF" stroke={C.coral} strokeWidth="4" />
            <ellipse cx="160" cy="80" rx="88" ry="34" fill="#E3F6DF" stroke="#85C982" strokeWidth="3" />
            <ellipse
              cx="160"
              cy="80"
              rx="104"
              ry="48"
              fill="none"
              stroke={C.blue}
              strokeWidth="4"
              strokeDasharray="8 6"
            />
            <circle cx={runnerX} cy={runnerY} r="10" fill={C.navy} stroke={C.white} strokeWidth="3" />
            <text
              x="160"
              y="86"
              textAnchor="middle"
              fontSize="20"
              fontWeight="900"
              fontFamily={MONO}
              fill={C.navy}
            >
              {lapDist} m
            </text>
          </svg>

          <div style={{ fontSize: 17, lineHeight: 1.35, fontWeight: 700, color: C.muted }}>
            Koşu parkurunun çevresini bilmek, koşucuların mesafeyi doğru takip etmesini sağlar.
          </div>
        </div>
      </Pop>
    </div>
  );
};

const Scene3PackFashion: React.FC = () => {
  const frame = useCurrentFrame();
  const ribbonP = interpolate(frame, [25, 220], [0, 1], clamp);
  const tapeP = interpolate(frame, [210, 460], [0, 1], clamp);

  return (
    <div style={{ display: "flex", gap: 20, height: "100%" }}>
      <Pop delay={4} style={{ flex: 1 }}>
        <div
          style={{
            height: "100%",
            borderRadius: 22,
            background: C.white,
            border: `2px solid ${C.border}`,
            boxShadow: "0 12px 28px rgba(23,59,102,0.08)",
            padding: 20,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                padding: "5px 12px",
                borderRadius: 999,
                background: C.coralSoft,
                color: C.coral,
                fontSize: 13,
                fontWeight: 900,
              }}
            >
              DİĞER ALANLAR
            </span>
            <span style={{ fontSize: 20, fontWeight: 900, color: C.ink }}>
              Paketleme
            </span>
          </div>

          <svg width="305" height="205" viewBox="0 0 320 205" style={{ alignSelf: "center" }}>
            <rect
              x="75"
              y="55"
              width="170"
              height="120"
              rx="14"
              fill="#FFF2D6"
              stroke={C.ink}
              strokeWidth="4"
            />
            <rect
              x="65"
              y="42"
              width="190"
              height="32"
              rx="8"
              fill="#FFE2A8"
              stroke={C.ink}
              strokeWidth="4"
            />
            <rect
              x="75"
              y="55"
              width="170"
              height="120"
              rx="14"
              fill="none"
              stroke={C.coral}
              strokeWidth="8"
              strokeDasharray="580"
              strokeDashoffset={580 * (1 - ribbonP)}
            />
            <rect x="148" y="42" width="24" height="133" fill={C.coral} opacity={ribbonP} />
            <ellipse
              cx="142"
              cy="30"
              rx="20"
              ry="12"
              fill="none"
              stroke={C.coral}
              strokeWidth="6"
              opacity={ribbonP > 0.7 ? 1 : 0}
            />
            <ellipse
              cx="178"
              cy="30"
              rx="20"
              ry="12"
              fill="none"
              stroke={C.coral}
              strokeWidth="6"
              opacity={ribbonP > 0.7 ? 1 : 0}
            />
            <text
              x="160"
              y="196"
              textAnchor="middle"
              fontSize="16"
              fontWeight="900"
              fill={C.coral}
            >
              KURDELE UZUNLUĞU = ÇEVRE
            </text>
          </svg>

          <div style={{ fontSize: 18, lineHeight: 1.38, fontWeight: 700, color: C.muted }}>
            Hediye kutusunu paketlerken gereken kurdele uzunluğu, kutunun çevresi ölçülerek bulunur.
          </div>
        </div>
      </Pop>

      <Pop delay={16} style={{ flex: 1 }}>
        <div
          style={{
            height: "100%",
            borderRadius: 22,
            background: C.white,
            border: `2px solid ${C.border}`,
            boxShadow: "0 12px 28px rgba(23,59,102,0.08)",
            padding: 20,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                padding: "5px 12px",
                borderRadius: 999,
                background: C.turquoiseSoft,
                color: C.turquoiseDark,
                fontSize: 13,
                fontWeight: 900,
              }}
            >
              MODA
            </span>
            <span style={{ fontSize: 20, fontWeight: 900, color: C.ink }}>
              Bel Çevresi ve Beden
            </span>
          </div>

          <svg width="305" height="205" viewBox="0 0 320 205" style={{ alignSelf: "center" }}>
            <path
              d="M125 22 L195 22 L205 64 L182 96 L228 175 L92 175 L138 96 L115 64 Z"
              fill="#DCEEFF"
              stroke={C.navy}
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <path
              d="M110 96 Q160 112 210 96"
              fill="none"
              stroke={C.amber}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray="110"
              strokeDashoffset={110 * (1 - tapeP)}
            />
            <path
              d="M114 96 Q160 112 206 96"
              fill="none"
              stroke={C.ink}
              strokeWidth="2"
              strokeDasharray="4 6"
              opacity={tapeP}
            />
            <rect
              x="120"
              y="122"
              width="80"
              height="30"
              rx="10"
              fill={C.white}
              stroke={C.amber}
              strokeWidth="3"
              opacity={tapeP}
            />
            <text
              x="160"
              y="143"
              textAnchor="middle"
              fontSize="16"
              fontWeight="900"
              fontFamily={MONO}
              fill={C.ink}
              opacity={tapeP}
            >
              64 cm
            </text>
            <text
              x="160"
              y="196"
              textAnchor="middle"
              fontSize="16"
              fontWeight="900"
              fill={C.navy}
            >
              DOĞRU BEDEN SEÇİMİ
            </text>
          </svg>

          <div style={{ fontSize: 18, lineHeight: 1.38, fontWeight: 700, color: C.muted }}>
            Bir elbisenin bel çevresini ölçmek, kişiye uygun doğru bedeni seçmeye yardımcı olur.
          </div>
        </div>
      </Pop>
    </div>
  );
};

const Scene4UnitSquares: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cols = 5;
  const rows = 3;
  const size = 42;
  const gridX = 32;
  const gridY = 14;

  const filledCount = Math.min(
    15,
    Math.max(0, Math.floor(interpolate(frame, [45, 340], [0, 15.99], clamp)))
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, height: "100%" }}>
      <div
        style={{
          borderRadius: 20,
          background: C.white,
          border: `2px solid ${C.border}`,
          boxShadow: "0 12px 28px rgba(23,59,102,0.07)",
          padding: "10px 18px",
          display: "flex",
          alignItems: "center",
          gap: 14,
          height: 218,
        }}
      >
        <svg width="420" height="198" viewBox="0 0 420 198">
          {Array.from({ length: rows }).map((_, r) =>
            Array.from({ length: cols }).map((__, c) => {
              const idx = r * cols + c;
              const active = idx < filledCount;
              const tileScale = spring({
                frame: frame - (45 + idx * 18),
                fps,
                config: { damping: 14, stiffness: 180 },
              });
              const fillColor =
                r === 0 ? "#D8F4EE" : r === 1 ? "#E9F4FF" : "#FFF3DA";
              return (
                <rect
                  key={`${r}-${c}`}
                  x={gridX + c * size}
                  y={gridY + r * size}
                  width={size}
                  height={size}
                  fill={active ? fillColor : "#F8FAFC"}
                  stroke={C.ink}
                  strokeWidth="2.5"
                  opacity={active ? 0.4 + 0.6 * tileScale : 0.45}
                />
              );
            })
          )}
          {/* Bottom length label */}
          <line x1={gridX} y1={gridY + rows * size + 16} x2={gridX + cols * size} y2={gridY + rows * size + 16} stroke={C.navy} strokeWidth="2.5" />
          <line x1={gridX} y1={gridY + rows * size + 11} x2={gridX} y2={gridY + rows * size + 21} stroke={C.navy} strokeWidth="2.5" />
          <line x1={gridX + cols * size} y1={gridY + rows * size + 11} x2={gridX + cols * size} y2={gridY + rows * size + 21} stroke={C.navy} strokeWidth="2.5" />
          <text
            x={gridX + (cols * size) / 2}
            y={gridY + rows * size + 40}
            textAnchor="middle"
            fontSize="16"
            fontWeight="900"
            fill={C.navy}
          >
            Uzun Kenar: 5 birim kare
          </text>

          {/* Right side width label */}
          <line x1={gridX + cols * size + 14} y1={gridY} x2={gridX + cols * size + 14} y2={gridY + rows * size} stroke={C.coral} strokeWidth="2.5" />
          <line x1={gridX + cols * size + 9} y1={gridY} x2={gridX + cols * size + 19} y2={gridY} stroke={C.coral} strokeWidth="2.5" />
          <line x1={gridX + cols * size + 9} y1={gridY + rows * size} x2={gridX + cols * size + 19} y2={gridY + rows * size} stroke={C.coral} strokeWidth="2.5" />
          <text
            x={gridX + cols * size + 24}
            y={gridY + (rows * size) / 2 - 4}
            fontSize="16"
            fontWeight="900"
            fill={C.coral}
          >
            Kısa Kenar:
          </text>
          <text
            x={gridX + cols * size + 24}
            y={gridY + (rows * size) / 2 + 18}
            fontSize="16"
            fontWeight="900"
            fill={C.coral}
          >
            3 birim kare
          </text>
        </svg>

        <div
          style={{
            flex: 1,
            padding: "14px 16px",
            borderRadius: 16,
            background: C.blueSoft,
            border: `2px solid ${C.blue}`,
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          <div style={{ fontSize: 13, fontWeight: 900, color: C.blue, letterSpacing: 0.7 }}>
            BİRİM KARE SAYIMI
          </div>
          <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink }}>
            5 × 3 = {filledCount === 15 ? "15" : filledCount}
          </div>
          <div style={{ fontSize: 16, fontWeight: 800, color: C.navy }}>
            15 birim kare
          </div>
        </div>
      </div>

      <Pop delay={18}>
        <div
          style={{
            padding: "11px 18px",
            borderRadius: 14,
            background: "#F5FAFF",
            border: `2px solid ${C.border}`,
            fontSize: 18,
            fontWeight: 800,
            color: C.ink,
            textAlign: "center",
          }}
        >
          Dikdörtgen Alanı ={" "}
          <span style={{ color: C.navy }}>(Uzun kenardaki birim kare sayısı)</span>{" "}
          ×{" "}
          <span style={{ color: C.coral }}>(Kısa kenardaki birim kare sayısı)</span>
        </div>
      </Pop>

      <Pop delay={30}>
        <div
          style={{
            padding: "12px 18px",
            borderRadius: 16,
            background: C.amberSoft,
            border: `3px solid ${C.amber}`,
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <div
            style={{
              padding: "6px 14px",
              borderRadius: 10,
              background: C.amber,
              color: C.ink,
              fontSize: 16,
              fontWeight: 950,
              flex: "0 0 auto",
            }}
          >
            NOT
          </div>
          <div style={{ fontSize: 18, fontWeight: 800, color: C.ink, lineHeight: 1.3 }}>
            Birim kareler arasında hiç boşluk kalmaz ve kareler üst üste gelmez.
          </div>
        </div>
      </Pop>
    </div>
  );
};

const Scene5RectangleFormula: React.FC = () => {
  const frame = useCurrentFrame();
  const fillP = interpolate(frame, [40, 180], [0, 1], clamp);
  const exampleP = interpolate(frame, [260, 420], [0, 1], clamp);

  return (
    <div style={{ display: "flex", gap: 20, height: "100%" }}>
      <Pop delay={4} style={{ flex: 1.05 }}>
        <div
          style={{
            height: "100%",
            borderRadius: 22,
            background: C.white,
            border: `2px solid ${C.border}`,
            boxShadow: "0 12px 28px rgba(23,59,102,0.08)",
            padding: 20,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontSize: 20, fontWeight: 900, color: C.ink }}>
            Dikdörtgen Alanı = Kısa Kenar × Uzun Kenar
          </div>

          <svg width="320" height="190" viewBox="0 0 320 190" style={{ alignSelf: "center" }}>
            <rect
              x="68"
              y="42"
              width="184"
              height="104"
              fill={C.turquoiseSoft}
              opacity={fillP}
            />
            <rect
              x="68"
              y="42"
              width="184"
              height="104"
              fill="none"
              stroke={C.coral}
              strokeWidth="4"
            />
            {/* Tick marks: single on top/bottom (a), double on left/right (b) */}
            <line x1="156" y1="48" x2="164" y2="36" stroke={C.ink} strokeWidth="2.5" />
            <line x1="156" y1="152" x2="164" y2="140" stroke={C.ink} strokeWidth="2.5" />
            <line x1="61" y1="90" x2="75" y2="85" stroke={C.ink} strokeWidth="2.5" />
            <line x1="61" y1="97" x2="75" y2="92" stroke={C.ink} strokeWidth="2.5" />
            <line x1="245" y1="90" x2="259" y2="85" stroke={C.ink} strokeWidth="2.5" />
            <line x1="245" y1="97" x2="259" y2="92" stroke={C.ink} strokeWidth="2.5" />

            <text x="54" y="36" fontSize="18" fontWeight="900" fill={C.navy}>N</text>
            <text x="256" y="36" fontSize="18" fontWeight="900" fill={C.navy}>M</text>
            <text x="54" y="164" fontSize="18" fontWeight="900" fill={C.navy}>K</text>
            <text x="256" y="164" fontSize="18" fontWeight="900" fill={C.navy}>L</text>

            <text x="160" y="28" textAnchor="middle" fontSize="20" fontWeight="900" fontFamily={MONO} fill={C.ink}>a</text>
            <text x="160" y="172" textAnchor="middle" fontSize="20" fontWeight="900" fontFamily={MONO} fill={C.ink}>a</text>
            <text x="44" y="100" textAnchor="middle" fontSize="20" fontWeight="900" fontFamily={MONO} fill={C.ink}>b</text>
            <text x="276" y="100" textAnchor="middle" fontSize="20" fontWeight="900" fontFamily={MONO} fill={C.ink}>b</text>
          </svg>

          <div
            style={{
              padding: "12px 16px",
              borderRadius: 14,
              background: C.turquoiseSoft,
              border: `2px solid ${C.turquoise}`,
              fontFamily: MONO,
              fontSize: 25,
              fontWeight: 900,
              color: C.ink,
              textAlign: "center",
            }}
          >
            A(KLMN) = a × b
          </div>
        </div>
      </Pop>

      <Pop delay={18} style={{ flex: 0.95 }}>
        <div
          style={{
            height: "100%",
            borderRadius: 22,
            background: C.blueSoft,
            border: `2px solid ${C.blue}`,
            padding: 20,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontSize: 15, fontWeight: 900, color: C.blue, letterSpacing: 0.7 }}>
            ÖRNEK HESAPLAMA
          </div>

          <svg width="290" height="150" viewBox="0 0 290 150" style={{ alignSelf: "center" }}>
            <rect
              x="64"
              y="22"
              width="192"
              height="104"
              rx="6"
              fill={C.white}
              stroke={C.navy}
              strokeWidth="4"
            />
            {Array.from({ length: 4 }).map((_, r) =>
              Array.from({ length: 6 }).map((__, c) => {
                const idx = r * 6 + c;
                const active = exampleP >= idx / 24;
                return (
                  <rect
                    key={`${r}-${c}`}
                    x={64 + c * 32}
                    y={22 + r * 26}
                    width="32"
                    height="26"
                    fill={active ? "#CBEFE9" : "transparent"}
                    stroke="#A3BED9"
                    strokeWidth="1.5"
                  />
                );
              })
            )}
            <text x="160" y="144" textAnchor="middle" fontSize="17" fontWeight="900" fontFamily={MONO} fill={C.navy}>
              6 cm
            </text>
            <text x="30" y="80" textAnchor="middle" fontSize="16" fontWeight="900" fontFamily={MONO} fill={C.coral}>
              4 cm
            </text>
          </svg>

          <div
            style={{
              padding: "14px 14px",
              borderRadius: 14,
              background: C.white,
              border: `2px solid ${C.border}`,
              fontFamily: MONO,
              fontSize: 19,
              fontWeight: 900,
              color: C.ink,
              textAlign: "center",
              whiteSpace: "nowrap",
              opacity: 0.4 + 0.6 * exampleP,
            }}
          >
            6 cm × 4 cm = <span style={{ color: C.blue }}>24 cm²</span>
          </div>
        </div>
      </Pop>
    </div>
  );
};

const Scene6SquareSummary: React.FC = () => {
  const frame = useCurrentFrame();
  const fillP = interpolate(frame, [30, 170], [0, 1], clamp);
  const exP = interpolate(frame, [240, 410], [0, 1], clamp);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14, height: "100%" }}>
      <div style={{ display: "flex", gap: 18, flex: 1 }}>
        <Pop delay={4} style={{ flex: 1 }}>
          <div
            style={{
              height: "100%",
              borderRadius: 20,
              background: C.white,
              border: `2px solid ${C.border}`,
              boxShadow: "0 10px 24px rgba(23,59,102,0.08)",
              padding: "14px 18px",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ fontSize: 18, fontWeight: 900, color: C.ink }}>
              Karenin Alanı = Kenar × Kenar
            </div>
            <svg width="290" height="168" viewBox="0 0 290 168" style={{ alignSelf: "center" }}>
              <rect
                x="85"
                y="26"
                width="116"
                height="116"
                fill={C.amberSoft}
                opacity={fillP}
              />
              <rect
                x="85"
                y="26"
                width="116"
                height="116"
                fill="none"
                stroke={C.coral}
                strokeWidth="4"
              />
              <line x1="139" y1="32" x2="147" y2="20" stroke={C.ink} strokeWidth="2.5" />
              <line x1="139" y1="148" x2="147" y2="136" stroke={C.ink} strokeWidth="2.5" />
              <line x1="78" y1="88" x2="92" y2="80" stroke={C.ink} strokeWidth="2.5" />
              <line x1="194" y1="88" x2="208" y2="80" stroke={C.ink} strokeWidth="2.5" />
              <text x="70" y="24" fontSize="17" fontWeight="900" fill={C.navy}>H</text>
              <text x="206" y="24" fontSize="17" fontWeight="900" fill={C.navy}>G</text>
              <text x="70" y="154" fontSize="17" fontWeight="900" fill={C.navy}>E</text>
              <text x="206" y="154" fontSize="17" fontWeight="900" fill={C.navy}>F</text>
              <text x="143" y="17" textAnchor="middle" fontSize="18" fontWeight="900" fontFamily={MONO} fill={C.ink}>a</text>
              <text x="143" y="163" textAnchor="middle" fontSize="18" fontWeight="900" fontFamily={MONO} fill={C.ink}>a</text>
              <text x="64" y="90" textAnchor="middle" fontSize="18" fontWeight="900" fontFamily={MONO} fill={C.ink}>a</text>
              <text x="220" y="90" textAnchor="middle" fontSize="18" fontWeight="900" fontFamily={MONO} fill={C.ink}>a</text>
            </svg>
            <div
              style={{
                padding: "9px 12px",
                borderRadius: 12,
                background: C.amberSoft,
                border: `2px solid ${C.amber}`,
                fontFamily: MONO,
                fontSize: 22,
                fontWeight: 900,
                color: C.ink,
                textAlign: "center",
              }}
            >
              A(EFGH) = a × a
            </div>
          </div>
        </Pop>

        <Pop delay={14} style={{ flex: 1 }}>
          <div
            style={{
              height: "100%",
              borderRadius: 20,
              background: C.blueSoft,
              border: `2px solid ${C.blue}`,
              padding: "14px 18px",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ fontSize: 15, fontWeight: 900, color: C.blue, letterSpacing: 0.6 }}>
              ÖRNEK KARE (5 cm)
            </div>
            <svg width="260" height="160" viewBox="0 0 260 160" style={{ alignSelf: "center" }}>
              {Array.from({ length: 5 }).map((_, r) =>
                Array.from({ length: 5 }).map((__, c) => {
                  const idx = r * 5 + c;
                  const on = exP >= idx / 25;
                  return (
                    <rect
                      key={`${r}-${c}`}
                      x={68 + c * 25}
                      y={12 + r * 25}
                      width="25"
                      height="25"
                      fill={on ? "#FFE2A8" : C.white}
                      stroke={C.navy}
                      strokeWidth="2"
                    />
                  );
                })
              )}
              <text x="130" y="154" textAnchor="middle" fontSize="16" fontWeight="900" fontFamily={MONO} fill={C.navy}>
                5 cm × 5 cm
              </text>
            </svg>
            <div
              style={{
                padding: "9px 12px",
                borderRadius: 12,
                background: C.white,
                border: `2px solid ${C.border}`,
                fontFamily: MONO,
                fontSize: 22,
                fontWeight: 900,
                color: C.navy,
                textAlign: "center",
                opacity: 0.4 + 0.6 * exP,
              }}
            >
              5 × 5 = 25 cm²
            </div>
          </div>
        </Pop>
      </div>

      <Pop delay={28}>
        <div
          style={{
            display: "flex",
            gap: 14,
          }}
        >
          <div
            style={{
              flex: 1,
              padding: "11px 16px",
              borderRadius: 14,
              background: C.turquoiseSoft,
              border: `2px solid ${C.turquoise}`,
              fontSize: 17,
              fontWeight: 800,
              color: C.ink,
            }}
          >
            <strong style={{ color: C.turquoiseDark }}>Çevre:</strong> Dış sınır uzunluğu (cm, m, km)
          </div>
          <div
            style={{
              flex: 1,
              padding: "11px 16px",
              borderRadius: 14,
              background: C.amberSoft,
              border: `2px solid ${C.amber}`,
              fontSize: 17,
              fontWeight: 800,
              color: C.ink,
            }}
          >
            <strong style={{ color: C.amberDark }}>Alan:</strong> Kaplanan iç yüzey (a × b / a × a)
          </div>
        </div>
      </Pop>
    </div>
  );
};

const MainScene: React.FC<{ index: number }> = ({ index }) => {
  const frame = useCurrentFrame();
  const scene = data.main[index];
  const timing = timings.main[index];
  const isFiliz = scene.speaker === "filiz";

  const visual = [
    <Scene1Perimeter key="m1" />,
    <Scene2GardenSport key="m2" />,
    <Scene3PackFashion key="m3" />,
    <Scene4UnitSquares key="m4" />,
    <Scene5RectangleFormula key="m5" />,
    <Scene6SquareSummary key="m6" />,
  ][index];

  return (
    <AbsoluteFill
      style={{
        background: C.white,
        fontFamily: FONT,
        color: C.ink,
        overflow: "hidden",
      }}
    >
      <Header title={scene.title} />
      <div
        style={{
          position: "absolute",
          top: 104,
          bottom: 42,
          left: isFiliz ? 204 : 48,
          right: isFiliz ? 48 : 204,
        }}
      >
        {visual}
      </div>
      <GifCharacter
        name={isFiliz ? "filiz" : "ibrahim"}
        x={isFiliz ? 118 : 842}
        y={212}
        scale={0.86}
        flip={!isFiliz}
        animate={frame < timing.audioFrames}
      />
      <Audio
        src={staticFile(`audio/matematik/geo-nicelikler/main/${scene.id}.mp3`)}
      />
    </AbsoluteFill>
  );
};

export const Main: React.FC = () => (
  <AbsoluteFill style={{ background: C.white }}>
    {timings.main.map((timing, i) => (
      <Sequence
        key={data.main[i].id}
        from={sum(timings.main, i)}
        durationInFrames={timing.frames}
        premountFor={30}
      >
        <MainScene index={i} />
      </Sequence>
    ))}
    <Sequence from={870} durationInFrames={210}>
      <ChannelLowerThird />
    </Sequence>
    <Sequence from={sum(timings.main)} durationInFrames={210}>
      <CtaOptionOne whiteBackground safeCharacters />
    </Sequence>
  </AbsoluteFill>
);
