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

const SCENE_BG = ["#0E2448", "#005F6B", "#4A148C", "#8E1B4B", "#1B4D3E"];

const Lumi: React.FC<{
  side: "left" | "right";
  sceneFrames: number;
  upper?: boolean;
}> = ({ side, sceneFrames, upper = false }) => {
  const frame = useCurrentFrame();
  const entry = interpolate(frame, [0, Math.min(48, sceneFrames * 0.2)], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const restX = side === "left" ? 126 : 795;
  const startX = side === "left" ? 80 : 845;
  const x = interpolate(entry, [0, 1], [startX, restX]);
  const baseTop = upper ? 185 : 235;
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
        top: baseTop + bob,
        transform: `scaleX(${side === "right" ? -1 : 1})`,
        zIndex: 25,
      }}
    >
      <path d="M120 44V14" stroke="#00E5FF" strokeWidth="11" strokeLinecap="round" />
      <circle cx="120" cy="14" r="13" fill="#FFE600" />
      <rect x="35" y="50" width="170" height="136" rx="54" fill="#00E5FF" stroke="#FFE600" strokeWidth="10" />
      <rect x="62" y="88" width="116" height="62" rx="23" fill="#171147" />
      <ellipse cx="94" cy="118" rx="13" ry={blink} fill="#FFE600" />
      <ellipse cx="147" cy="118" rx="13" ry={blink} fill="#FFE600" />
      <rect x="70" y="202" width="100" height="102" rx="35" fill="#FF2E7E" stroke="#00E5FF" strokeWidth="9" />
      <circle cx="120" cy="252" r="18" fill="#FFE600" />
      <path
        d={`M67 222 L24 ${264 + wave} M173 222 L216 ${264 - wave}`}
        stroke="#00E5FF"
        strokeWidth="22"
        strokeLinecap="round"
      />
      <circle cx="24" cy={264 + wave} r="17" fill="#FFE600" />
      <circle cx="216" cy={264 - wave} r="17" fill="#FFE600" />
      <path d="M92 302l-12 42m68-42 12 42" stroke="#00E5FF" strokeWidth="22" strokeLinecap="round" />
      <circle cx="78" cy="346" r="12" fill="#FFE600" />
      <circle cx="162" cy="346" r="12" fill="#FFE600" />
    </svg>
  );
};

// Keep k1 stage <= y=406 so ChannelLowerThird (from frame 870) stays clear
const KurzHittites: React.FC = () => {
  const frame = useCurrentFrame();
  const seal = interpolate(frame, [200, 360], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: 48, top: 122, width: 645, height: 284, display: "flex", gap: 18 }}>
      <div
        style={{
          flex: 1,
          borderRadius: 24,
          background: "#14356B",
          border: "4px solid #00E5FF",
          padding: 18,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontSize: 18, fontWeight: 950, color: "#FFE600" }}>HATTUŞAŞ • YÖNETİM</div>
        <div style={{ padding: "10px 14px", borderRadius: 14, background: "#0A1E40", fontSize: 18, fontWeight: 900 }}>
          Pankuş Meclisi
        </div>
        <div style={{ padding: "10px 14px", borderRadius: 14, background: "#FF2E7E", fontSize: 18, fontWeight: 900 }}>
          Tavananna (Kraliçe)
        </div>
        <div style={{ padding: "10px 14px", borderRadius: 14, background: "#65F23A", color: "#0E2448", fontSize: 17, fontWeight: 950 }}>
          Medeni Hukuk &amp; Anallar
        </div>
      </div>
      <div
        style={{
          flex: 1,
          borderRadius: 24,
          background: "#261862",
          border: "4px solid #FFE600",
          padding: 18,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontSize: 18, fontWeight: 950, color: "#00E5FF" }}>M.Ö. 1280 • KADEŞ</div>
        <svg width="220" height="140" viewBox="0 0 220 140">
          <rect x="40" y="12" width="140" height="114" rx="18" fill="#FFB454" stroke="#FFFFFF" strokeWidth="5" />
          {[36, 56, 76, 96].map((y) => (
            <path key={y} d={`M62 ${y}h96`} stroke="#171147" strokeWidth="6" strokeLinecap="round" />
          ))}
          <circle cx="155" cy="98" r={22 * seal} fill="#FF2E7E" stroke="#FFFFFF" strokeWidth="4" />
        </svg>
        <div style={{ fontSize: 17, fontWeight: 950, color: "#FFE600" }}>İLK YAZILI ANTLAŞMA</div>
      </div>
    </div>
  );
};

// Keep k2 stage <= y=406 so ChannelLowerThird (up to frame 1080) stays clear
const KurzIonians: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const names = ["HEREDOT", "HİPOKRAT", "TALES", "PİSAGOR", "DİYOJEN", "HOMEROS"];
  return (
    <div
      style={{
        position: "absolute",
        left: 222,
        top: 122,
        width: 690,
        height: 284,
        borderRadius: 24,
        background: "#00424D",
        border: "4px solid #65F23A",
        padding: 18,
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 20, fontWeight: 950, color: "#FFE600" }}>POLİS ŞEHİRLERİ &amp; ÖZGÜR DÜŞÜNCE</span>
        <span style={{ padding: "6px 12px", borderRadius: 999, background: "#00E5FF", color: "#003B44", fontSize: 14, fontWeight: 950 }}>
          FENİKE ALFABESİ
        </span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
        {names.map((n, i) => {
          const p = spring({ frame: frame - i * 35, fps, config: { damping: 14, stiffness: 130 } });
          return (
            <div
              key={n}
              style={{
                padding: "16px 10px",
                borderRadius: 16,
                background: i % 2 ? "#0277BD" : "#C2185B",
                border: "3px solid #FFFFFF",
                textAlign: "center",
                fontSize: 19,
                fontWeight: 950,
                opacity: 0.35 + 0.65 * p,
              }}
            >
              {n}
            </div>
          );
        })}
      </div>
      <div style={{ fontSize: 16, fontWeight: 900, color: "#65F23A" }}>
        Karadeniz, Akdeniz ve Marmara kıyılarında deniz kolonileri
      </div>
    </div>
  );
};

const KurzLydians: React.FC = () => {
  const frame = useCurrentFrame();
  const road = interpolate(frame, [20, 260], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: 48, top: 128, width: 645, height: 356, display: "flex", gap: 18 }}>
      <div
        style={{
          flex: 1.1,
          borderRadius: 26,
          background: "#2F0B5E",
          border: "4px solid #FFE600",
          padding: 20,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontSize: 20, fontWeight: 950, color: "#FFE600" }}>KRAL YOLU</div>
        <svg width="295" height="190" viewBox="0 0 295 190">
          <path d="M35 120 Q130 40 260 105" fill="none" stroke="#00E5FF" strokeWidth="14" strokeDasharray="280" strokeDashoffset={280 * (1 - road)} />
          <circle cx="35" cy="120" r="14" fill="#65F23A" />
          <text x="35" y="156" textAnchor="middle" fontSize="16" fontWeight="900" fill="#FFFFFF">EFES</text>
          <circle cx="135" cy="74" r="11" fill="#FFE600" />
          <text x="135" y="54" textAnchor="middle" fontSize="15" fontWeight="900" fill="#FFE600">SARD</text>
          <circle cx="260" cy="105" r="14" fill="#FF2E7E" />
          <text x="242" y="144" textAnchor="middle" fontSize="16" fontWeight="900" fill="#FFFFFF">PERSEPOLİS</text>
        </svg>
        <div style={{ fontSize: 17, fontWeight: 900, color: "#00E5FF" }}>Doğu - Batı Ticareti</div>
      </div>

      <div
        style={{
          flex: 0.9,
          borderRadius: 26,
          background: "#2F0B5E",
          border: "4px solid #65F23A",
          padding: 20,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontSize: 20, fontWeight: 950, color: "#65F23A" }}>M.Ö. 700</div>
        <svg width="180" height="180" viewBox="0 0 180 180">
          <circle cx="90" cy="90" r="70" fill="#FFE600" stroke="#FF6B00" strokeWidth="10" />
          <text x="90" y="84" textAnchor="middle" fontSize="24" fontWeight="950" fill="#2F0B5E">ALTIN</text>
          <text x="90" y="114" textAnchor="middle" fontSize="22" fontWeight="950" fill="#2F0B5E">PARA</text>
        </svg>
        <div style={{ padding: "8px 16px", borderRadius: 999, background: "#FF2E7E", fontSize: 17, fontWeight: 950 }}>
          TAKAS BİTTİ!
        </div>
      </div>
    </div>
  );
};

const KurzUrartians: React.FC = () => {
  const frame = useCurrentFrame();
  const dash = -(frame * 3) % 36;
  return (
    <div
      style={{
        position: "absolute",
        left: 222,
        top: 128,
        width: 690,
        height: 356,
        display: "flex",
        gap: 18,
      }}
    >
      <div
        style={{
          flex: 1,
          borderRadius: 26,
          background: "#5C0D30",
          border: "4px solid #00E5FF",
          padding: 20,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontSize: 20, fontWeight: 950, color: "#00E5FF" }}>TUŞPA • TAŞ USTALIĞI</div>
        <svg width="285" height="190" viewBox="0 0 285 190">
          <path d="M20 140 L85 35 L180 52 L245 140 Z" fill="#FF6B00" />
          <rect x="95" y="25" width="70" height="32" fill="#FFE600" />
          <path d="M15 160 Q140 125 270 160" fill="none" stroke="#00E5FF" strokeWidth="22" strokeLinecap="round" />
          <path d="M15 160 Q140 125 270 160" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeDasharray="18 18" strokeDashoffset={dash} />
        </svg>
        <div style={{ fontSize: 18, fontWeight: 900, color: "#FFE600" }}>Van Kalesi &amp; Şamran Kanalı</div>
      </div>

      <div
        style={{
          flex: 1,
          borderRadius: 26,
          background: "#5C0D30",
          border: "4px solid #65F23A",
          padding: 20,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontSize: 20, fontWeight: 950, color: "#65F23A" }}>KAYA MEZARLARI</div>
        <div style={{ padding: 18, borderRadius: 20, background: "#3A071E", fontSize: 20, fontWeight: 900, lineHeight: 1.35 }}>
          Oda mezarlara günlük eşyalar konuldu.
        </div>
        <div style={{ padding: "12px 16px", borderRadius: 18, background: "#FFE600", color: "#3A071E", fontSize: 20, fontWeight: 950, textAlign: "center" }}>
          AHİRET İNANCI
        </div>
      </div>
    </div>
  );
};

const KurzPhrygians: React.FC = () => {
  const frame = useCurrentFrame();
  const pop = interpolate(frame, [20, 180], [0, 1], clamp);
  return (
    <div
      style={{
        position: "absolute",
        left: 48,
        top: 128,
        width: 645,
        height: 356,
        borderRadius: 26,
        background: "#11362B",
        border: "4px solid #FFE600",
        padding: 20,
        boxSizing: "border-box",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 16,
      }}
    >
      {[
        { title: "GORDİON • MİDAS", desc: "Öküz ve saban koruma yasası", bg: "#0277BD" },
        { title: "TAPATES", desc: "Halı ve kilim dokumacılığı", bg: "#C2185B" },
        { title: "FİBULA & SERAMİK", desc: "Çengelli iğne ve tunç taslar", bg: "#E65100" },
        { title: "TÜMÜLÜS", desc: "Tepe görünümlü kral mezarları", bg: "#6A1B9A" },
      ].map((card, i) => (
        <div
          key={card.title}
          style={{
            borderRadius: 20,
            background: card.bg,
            border: "4px solid #FFFFFF",
            padding: 16,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 8,
            opacity: 0.4 + 0.6 * interpolate(pop, [i * 0.15, i * 0.15 + 0.4], [0, 1], clamp),
          }}
        >
          <div style={{ fontSize: 20, fontWeight: 950, color: "#FFE600" }}>{card.title}</div>
          <div style={{ fontSize: 17, fontWeight: 800, color: "#FFFFFF" }}>{card.desc}</div>
        </div>
      ))}
    </div>
  );
};

const KurzScene: React.FC<{ index: number }> = ({ index }) => {
  const frame = useCurrentFrame();
  const scene = data.kurz[index];
  const timing = timings.kurz[index];
  const side: "left" | "right" = index % 2 === 0 ? "right" : "left";

  const visual = [
    <KurzHittites key="k1" />,
    <KurzIonians key="k2" />,
    <KurzLydians key="k3" />,
    <KurzUrartians key="k4" />,
    <KurzPhrygians key="k5" />,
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
            flex: "0 0 auto",
          }}
        >
          5. SINIF • SOSYAL BİLGİLER
        </div>
        <div style={{ fontSize: 29, fontWeight: 950, letterSpacing: -0.4 }}>
          {scene.title}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 48,
          right: 48,
          top: 92,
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
      <Lumi side={side} sceneFrames={timing.frames} upper={index === 0 || index === 1} />
      <Audio
        src={staticFile(`audio/sosyal/anadolu/kurz/${scene.id}.mp3`)}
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
