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
      5. SINIF • SOSYAL BİLGİLER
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

const Scene1Timeline: React.FC = () => {
  const frame = useCurrentFrame();
  const barP = interpolate(frame, [20, 260], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const civs = [
    { name: "Lidyalılar", x: 435, w: 100, y: 82, bg: C.turquoise },
    { name: "Hititler", x: 350, w: 125, y: 110, bg: C.amber },
    { name: "İyonyalılar", x: 405, w: 115, y: 138, bg: C.coral },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14, height: "100%" }}>
      <div
        style={{
          padding: "14px 20px",
          borderRadius: 18,
          background: C.blueSoft,
          border: `2px solid ${C.border}`,
          fontSize: 20,
          lineHeight: 1.35,
          fontWeight: 700,
          color: C.ink,
        }}
      >
        <strong style={{ color: C.navy }}>Anadolu</strong>, kıtalararası geçiş
        noktasıdır. Uygun iklimi ve yeryüzü şekilleri sayesinde çok eski
        dönemlerden beri yerleşim yeri olmuştur.
      </div>

      <Pop delay={10} style={{ flex: 1 }}>
        <div
          style={{
            height: 224,
            borderRadius: 22,
            background: C.white,
            border: `2px solid ${C.border}`,
            boxShadow: "0 12px 28px rgba(23,59,102,0.07)",
            padding: "12px 20px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontSize: 15, fontWeight: 900, color: C.navy, letterSpacing: 0.6 }}>
            ANADOLU MEDENİYETLERİ TARİH ŞERİDİ
          </div>

          <svg width="650" height="168" viewBox="0 0 650 168" style={{ alignSelf: "center" }}>
            {/* Main timeline horizontal shaft with solid triangle heads */}
            <line x1="48" y1="70" x2="602" y2="70" stroke={C.navy} strokeWidth="5" />
            <polygon points="30,70 48,60 48,80" fill={C.navy} />
            <polygon points="620,70 602,60 602,80" fill={C.navy} />
            {/* Zero (Milat) line */}
            <line x1="510" y1="24" x2="510" y2="152" stroke={C.ink} strokeWidth="4" />
            <text x="415" y="18" textAnchor="middle" fontSize="13" fontWeight="900" fill={C.muted}>
              ← M.Ö. (Milattan Önce)
            </text>
            <text x="572" y="18" textAnchor="middle" fontSize="13" fontWeight="900" fill={C.muted}>
              M.S. →
            </text>

            {/* M.Ö. 3200 Yazının İcadı */}
            <line x1="165" y1="30" x2="165" y2="70" stroke={C.blue} strokeWidth="3" />
            <rect x="85" y="4" width="160" height="26" rx="10" fill={C.blueSoft} stroke={C.blue} strokeWidth="2" />
            <text x="165" y="21" textAnchor="middle" fontSize="12" fontWeight="900" fill={C.blue}>
              M.Ö. 3200 Yazının İcadı
            </text>

            {/* Ticks (labels above axis so bottom space is 100% open for civ bars) */}
            {[
              { x: 95, l: "4000" },
              { x: 165, l: "3200" },
              { x: 280, l: "2000" },
              { x: 395, l: "1000" },
              { x: 510, l: "0" },
              { x: 585, l: "1000" },
            ].map((t) => (
              <g key={t.l}>
                <circle cx={t.x} cy="70" r="5" fill={C.white} stroke={C.navy} strokeWidth="3" />
                {t.l !== "3200" && (
                  <>
                    {t.l === "0" && (
                      <rect x={t.x - 10} y="41" width="20" height="17" rx="4" fill={C.white} />
                    )}
                    <text x={t.x} y="54" textAnchor="middle" fontSize="12" fontWeight="900" fontFamily={MONO} fill={C.muted}>
                      {t.l}
                    </text>
                  </>
                )}
              </g>
            ))}

            {/* Civilization bars */}
            {civs.map((c, idx) => (
              <g key={c.name} opacity={interpolate(barP, [idx * 0.22, idx * 0.22 + 0.3], [0, 1], clamp)}>
                <rect x={c.x} y={c.y} width={c.w} height="24" rx="8" fill={c.bg} />
                <text x={c.x + c.w / 2} y={c.y + 16} textAnchor="middle" fontSize="13" fontWeight="900" fill={C.ink}>
                  {c.name}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </Pop>

      <Pop delay={24}>
        <div
          style={{
            padding: "11px 18px",
            borderRadius: 16,
            background: C.amberSoft,
            border: `2px solid ${C.amber}`,
            fontSize: 17,
            fontWeight: 800,
            color: C.ink,
          }}
        >
          <strong style={{ color: C.amberDark }}>Anadolu Medeniyetleri Müzesi (Ankara):</strong>{" "}
          Hitit, İyon, Lidya, Urartu ve Frig eserleri sergilenmektedir.
        </div>
      </Pop>
    </div>
  );
};

const Scene2Hittites1: React.FC = () => {
  const frame = useCurrentFrame();
  const sealP = interpolate(frame, [260, 460], [0, 1], clamp);

  // Height strictly <= 300 (y=104..404) so ChannelLowerThird at 00:30-00:35 is clear!
  return (
    <div style={{ display: "flex", gap: 18, height: 300 }}>
      <Pop delay={4} style={{ flex: 1 }}>
        <div
          style={{
            height: "100%",
            borderRadius: 22,
            background: C.white,
            border: `2px solid ${C.border}`,
            boxShadow: "0 12px 26px rgba(23,59,102,0.08)",
            padding: "16px 18px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontSize: 14, fontWeight: 900, color: C.blue, letterSpacing: 0.7 }}>
            DEVLET YÖNETİMİ
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ padding: "10px 14px", borderRadius: 14, background: C.blueSoft }}>
              <div style={{ fontSize: 15, fontWeight: 900, color: C.navy }}>Başkent: Hattuşaş</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: C.muted }}>Çorum (Boğazköy)</div>
            </div>
            <div style={{ padding: "10px 14px", borderRadius: 14, background: C.turquoiseSoft }}>
              <div style={{ fontSize: 15, fontWeight: 900, color: C.turquoiseDark }}>Pankuş Meclisi</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: C.muted }}>Soylulardan oluşan danışma meclisi</div>
            </div>
            <div style={{ padding: "10px 14px", borderRadius: 14, background: C.coralSoft }}>
              <div style={{ fontSize: 15, fontWeight: 900, color: C.coral }}>Tavananna (Kraliçe)</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: C.muted }}>Kral yokken devleti ve dini törenleri yönetir</div>
            </div>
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
            boxShadow: "0 12px 26px rgba(23,59,102,0.08)",
            padding: "16px 18px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: 14, fontWeight: 900, color: C.amberDark, letterSpacing: 0.7 }}>
              KADEŞ ANTLAŞMASI
            </span>
            <span style={{ padding: "4px 10px", borderRadius: 999, background: C.amberSoft, fontFamily: MONO, fontSize: 13, fontWeight: 900, color: C.ink }}>
              M.Ö. 1280
            </span>
          </div>

          <svg width="295" height="145" viewBox="0 0 295 145" style={{ alignSelf: "center" }}>
            <rect x="65" y="16" width="165" height="114" rx="20" fill="#E3BC88" stroke={C.ink} strokeWidth="4" />
            {[42, 62, 82, 102].map((y) => (
              <path key={y} d={`M92 ${y}h110`} stroke="#7D5427" strokeWidth="4" strokeLinecap="round" />
            ))}
            <circle cx="210" cy="108" r={22 * sealP} fill={C.coral} stroke={C.white} strokeWidth="3" />
            <text x="210" y="113" textAnchor="middle" fontSize="13" fontWeight="950" fill={C.white} opacity={sealP}>
              İLK
            </text>
          </svg>

          <div style={{ fontSize: 16, lineHeight: 1.35, fontWeight: 700, color: C.muted }}>
            Mısırlılarla 16 yıl süren savaş sonrası imzalanan{" "}
            <strong style={{ color: C.ink }}>tarihte bilinen ilk yazılı antlaşmadır</strong>.
          </div>
        </div>
      </Pop>
    </div>
  );
};

const Scene3Hittites2: React.FC = () => {
  const frame = useCurrentFrame();
  const writeP = interpolate(frame, [40, 280], [0, 1], clamp);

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
              boxShadow: "0 10px 24px rgba(23,59,102,0.07)",
              padding: "16px 18px",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ fontSize: 15, fontWeight: 900, color: C.navy }}>
              Hukuk ve Anal (Yıllık) Tabletleri
            </div>
            <svg width="280" height="140" viewBox="0 0 280 140" style={{ alignSelf: "center" }}>
              <rect x="35" y="12" width="210" height="116" rx="16" fill="#E8C798" stroke={C.ink} strokeWidth="3.5" />
              <text x="140" y="40" textAnchor="middle" fontSize="14" fontWeight="900" fill={C.ink}>
                ANAL = TARAFSIZ TARİH
              </text>
              <rect x="55" y="54" width="170" height="24" rx="6" fill="#D5F3DD" opacity={writeP} />
              <text x="140" y="71" textAnchor="middle" fontSize="13" fontWeight="900" fill="#186E38" opacity={writeP}>
                ✓ Başarılar Yazılır
              </text>
              <rect x="55" y="86" width="170" height="24" rx="6" fill="#FCE2DF" opacity={writeP} />
              <text x="140" y="103" textAnchor="middle" fontSize="13" fontWeight="900" fill="#B5322C" opacity={writeP}>
                ! Başarısızlıklar da Yazılır
              </text>
            </svg>
            <div style={{ fontSize: 16, fontWeight: 700, color: C.muted, lineHeight: 1.3 }}>
              Aile, miras ve evlenme yasalarıyla <strong style={{ color: C.ink }}>medeni hukuk</strong> kuruldu.
            </div>
          </div>
        </Pop>

        <Pop delay={16} style={{ flex: 1 }}>
          <div
            style={{
              height: "100%",
              borderRadius: 20,
              background: C.blueSoft,
              border: `2px solid ${C.blue}`,
              padding: "16px 18px",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ fontSize: 15, fontWeight: 900, color: C.blue }}>
              Kültürel Etkileşim ve Ekonomi
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ padding: "10px 12px", borderRadius: 12, background: C.white }}>
                <strong style={{ color: C.navy }}>Asur → Çivi Yazısı:</strong>{" "}
                <span style={{ color: C.muted, fontWeight: 700 }}>Mezopotamya ile etkileşim</span>
              </div>
              <div style={{ padding: "10px 12px", borderRadius: 12, background: C.white }}>
                <strong style={{ color: C.coral }}>Mısır → Hiyeroglif:</strong>{" "}
                <span style={{ color: C.muted, fontWeight: 700 }}>Resim yazısından etkilenme</span>
              </div>
              <div style={{ padding: "10px 12px", borderRadius: 12, background: C.white }}>
                <strong style={{ color: C.turquoiseDark }}>Geçim:</strong>{" "}
                <span style={{ color: C.muted, fontWeight: 700 }}>Tarım, hayvancılık ve madencilik</span>
              </div>
            </div>
          </div>
        </Pop>
      </div>

      <Pop delay={28}>
        <div
          style={{
            padding: "11px 18px",
            borderRadius: 14,
            background: C.amberSoft,
            border: `2px solid ${C.amber}`,
            fontSize: 17,
            fontWeight: 800,
            color: C.ink,
          }}
        >
          <strong style={{ color: C.amberDark }}>UNESCO Mirası:</strong> Çorum Hattuşa antik kenti
          UNESCO &ldquo;Dünya Kültür Mirası&rdquo; ve &ldquo;Dünya Belleği&rdquo; listelerindedir.
        </div>
      </Pop>
    </div>
  );
};

const Scene4Ionians: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scholars = [
    { name: "Heredot", field: "Tarih", c: C.blue },
    { name: "Hipokrat", field: "Tıp (Yemini)", c: C.coral },
    { name: "Tales", field: "Matematik", c: C.turquoiseDark },
    { name: "Pisagor", field: "Matematik", c: C.navy },
    { name: "Ksenefon", field: "Coğrafya", c: C.amberDark },
    { name: "Diyojen", field: "Felsefe", c: C.blue },
    { name: "Homeros", field: "Edebiyat", c: C.coral },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 13, height: "100%" }}>
      <Pop delay={4}>
        <div
          style={{
            padding: "12px 18px",
            borderRadius: 18,
            background: C.blueSoft,
            border: `2px solid ${C.border}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 14,
          }}
        >
          <div style={{ fontSize: 18, fontWeight: 800, color: C.ink, lineHeight: 1.3 }}>
            Büyük ve Küçük Menderes arasında <strong style={{ color: C.navy }}>polis</strong> şehir
            devletleri (Efes, Milet) — siyasi birlik yok,{" "}
            <strong style={{ color: C.blue }}>deniz kolonileri</strong> var.
          </div>
        </div>
      </Pop>

      <div
        style={{
          flex: 1,
          borderRadius: 20,
          background: C.white,
          border: `2px solid ${C.border}`,
          boxShadow: "0 12px 28px rgba(23,59,102,0.07)",
          padding: "14px 18px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontSize: 15, fontWeight: 900, color: C.navy, letterSpacing: 0.6 }}>
          ÖZGÜR DÜŞÜNCE VE BİLİMDE ZİRVE
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {scholars.map((s, i) => {
            const pop = spring({
              frame: frame - (35 + i * 28),
              fps,
              config: { damping: 14, stiffness: 135 },
            });
            return (
              <div
                key={s.name}
                style={{
                  padding: "10px 14px",
                  borderRadius: 14,
                  background: "#F7FAFE",
                  border: `2px solid ${s.c}`,
                  opacity: 0.35 + 0.65 * pop,
                  transform: `scale(${0.92 + 0.08 * pop})`,
                }}
              >
                <div style={{ fontSize: 17, fontWeight: 950, color: C.ink }}>{s.name}</div>
                <div style={{ fontSize: 13, fontWeight: 800, color: s.c }}>{s.field}</div>
              </div>
            );
          })}
        </div>

        <div style={{ fontSize: 15, fontWeight: 700, color: C.muted }}>
          Demokratik yönetim, özgür düşünce, ekonomik refah ve ticaret yollarının bitiş noktası gelişimi destekledi.
        </div>
      </div>

      <Pop delay={28}>
        <div
          style={{
            padding: "11px 18px",
            borderRadius: 14,
            background: C.turquoiseSoft,
            border: `2px solid ${C.turquoise}`,
            fontSize: 17,
            fontWeight: 800,
            color: C.ink,
          }}
        >
          <strong style={{ color: C.turquoiseDark }}>Fenike Alfabesi:</strong> İyonlar Fenike
          Alfabesi&apos;ni öğrenerek Batı&apos;ya aktarılmasını sağladılar.
        </div>
      </Pop>
    </div>
  );
};

const Scene5Lydians: React.FC = () => {
  const frame = useCurrentFrame();
  const routeP = interpolate(frame, [40, 260], [0, 1], clamp);
  const coinP = interpolate(frame, [260, 420], [0, 1], clamp);

  return (
    <div style={{ display: "flex", gap: 18, height: "100%" }}>
      <Pop delay={4} style={{ flex: 1.05 }}>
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
          <div>
            <div style={{ fontSize: 14, fontWeight: 900, color: C.blue }}>KRAL YOLU</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: C.muted, marginTop: 4 }}>
              Gediz &amp; Menderes arası • Merkez: <strong style={{ color: C.ink }}>Sard (Sardes)</strong>
            </div>
          </div>

          <svg width="315" height="170" viewBox="0 0 315 170" style={{ alignSelf: "center" }}>
            <rect x="8" y="8" width="299" height="154" rx="16" fill="#EEF6FE" stroke={C.border} strokeWidth="2" />
            <path
              d="M42 84 Q120 46 185 82 T262 114"
              fill="none"
              stroke={C.coral}
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray="260"
              strokeDashoffset={260 * (1 - routeP)}
            />
            <circle cx="42" cy="84" r="10" fill={C.navy} />
            <text x="42" y="112" textAnchor="middle" fontSize="14" fontWeight="900" fill={C.navy}>Efes</text>
            <circle cx="100" cy="64" r="7" fill={C.amberDark} />
            <text x="104" y="48" textAnchor="middle" fontSize="13" fontWeight="900" fill={C.amberDark}>Sard</text>
            <circle cx="262" cy="114" r="10" fill={C.coral} />
            <text x="255" y="142" textAnchor="middle" fontSize="14" fontWeight="900" fill={C.coral}>Persepolis</text>
          </svg>

          <div style={{ fontSize: 16, fontWeight: 800, color: C.ink }}>
            Doğu ile batı arasındaki ticareti geliştirdiler.
          </div>
        </div>
      </Pop>

      <Pop delay={18} style={{ flex: 0.95 }}>
        <div
          style={{
            height: "100%",
            borderRadius: 22,
            background: C.amberSoft,
            border: `2px solid ${C.amber}`,
            padding: 18,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 15, fontWeight: 900, color: C.amberDark }}>PARANIN İCADI</span>
            <span style={{ padding: "4px 10px", borderRadius: 999, background: C.white, fontFamily: MONO, fontSize: 13, fontWeight: 900 }}>
              M.Ö. 700
            </span>
          </div>

          <svg width="240" height="145" viewBox="0 0 240 145" style={{ alignSelf: "center" }}>
            <circle cx="120" cy="68" r={50 * (0.4 + 0.6 * coinP)} fill="#FFD454" stroke="#B87A00" strokeWidth="6" />
            <circle cx="120" cy="68" r={36 * (0.4 + 0.6 * coinP)} fill="none" stroke="#B87A00" strokeWidth="2.5" strokeDasharray="5 4" />
            <text x="120" y="64" textAnchor="middle" fontSize="16" fontWeight="950" fill={C.ink} opacity={coinP}>
              ALTIN
            </text>
            <text x="120" y="84" textAnchor="middle" fontSize="14" fontWeight="900" fill={C.ink} opacity={coinP}>
              İLK PARA
            </text>
            <text x="120" y="138" textAnchor="middle" fontSize="15" fontWeight="900" fill={C.coral}>
              Takas (Değiş-Tokuş) Bitti!
            </text>
          </svg>

          <div style={{ padding: "10px 12px", borderRadius: 12, background: C.white, fontSize: 15, fontWeight: 700, color: C.ink }}>
            Tarım ve kuyumculukta ilerlediler; İyon gibi saray, Frig gibi tümülüs yaptılar.
          </div>
        </div>
      </Pop>
    </div>
  );
};

const Scene6Urartians: React.FC = () => {
  const frame = useCurrentFrame();
  const waterOffset = -(frame * 2) % 32;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14, height: "100%" }}>
      <Pop delay={4}>
        <div
          style={{
            padding: "12px 18px",
            borderRadius: 16,
            background: C.blueSoft,
            border: `2px solid ${C.border}`,
            fontSize: 18,
            fontWeight: 800,
            color: C.ink,
          }}
        >
          <strong style={{ color: C.navy }}>Urartular:</strong> Doğu Anadolu&apos;da Van Gölü çevresinde{" "}
          <strong style={{ color: C.blue }}>Tuşpa (Van)</strong> merkezli krallık olarak kuruldular.
        </div>
      </Pop>

      <div style={{ display: "flex", gap: 18, flex: 1 }}>
        <Pop delay={14} style={{ flex: 1 }}>
          <div
            style={{
              height: "100%",
              borderRadius: 20,
              background: C.white,
              border: `2px solid ${C.border}`,
              padding: "16px 18px",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ fontSize: 16, fontWeight: 900, color: C.navy }}>
              Van Kalesi &amp; Şamran Su Kanalı
            </div>
            <svg width="280" height="145" viewBox="0 0 280 145" style={{ alignSelf: "center" }}>
              <path d="M18 115 L75 35 L155 48 L210 115 Z" fill="#C7B299" stroke={C.ink} strokeWidth="3" />
              <rect x="85" y="25" width="58" height="24" fill="#9E8970" stroke={C.ink} strokeWidth="3" />
              <path d="M15 130 Q140 105 265 130" fill="none" stroke="#3FA7D6" strokeWidth="16" strokeLinecap="round" />
              <path
                d="M15 130 Q140 105 265 130"
                fill="none"
                stroke="#B8E8FF"
                strokeWidth="4"
                strokeDasharray="16 16"
                strokeDashoffset={waterOffset}
              />
            </svg>
            <div style={{ fontSize: 15, fontWeight: 700, color: C.muted }}>
              Taş ustalarının yaptığı surlar ve <strong style={{ color: C.ink }}>Şamran Kanalı</strong> günümüzde de kullanılır.
            </div>
          </div>
        </Pop>

        <Pop delay={24} style={{ flex: 1 }}>
          <div
            style={{
              height: "100%",
              borderRadius: 20,
              background: C.amberSoft,
              border: `2px solid ${C.amber}`,
              padding: "16px 18px",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ fontSize: 16, fontWeight: 900, color: C.amberDark }}>
              Kaya Mezarları &amp; Madencilik
            </div>
            <div style={{ padding: "12px 14px", borderRadius: 14, background: C.white, fontSize: 16, fontWeight: 700, color: C.ink, lineHeight: 1.4 }}>
              Oda biçimindeki kaya mezarlarına günlük eşyalar koymaları{" "}
              <strong style={{ color: C.coral }}>ahiret inancını</strong> (ölümden sonra yaşam) gösterir.
            </div>
            <div style={{ padding: "10px 14px", borderRadius: 14, background: C.white, fontSize: 16, fontWeight: 700, color: C.ink }}>
              Altın, gümüş ve tunçtan eşyalar ürettiler.
            </div>
          </div>
        </Pop>
      </div>
    </div>
  );
};

const Scene7Phrygians: React.FC = () => {
  const frame = useCurrentFrame();
  const weave = interpolate(frame, [40, 260], [0, 1], clamp);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 13, height: "100%" }}>
      <Pop delay={4}>
        <div
          style={{
            padding: "12px 18px",
            borderRadius: 16,
            background: C.coralSoft,
            border: `2px solid ${C.coral}`,
            fontSize: 18,
            fontWeight: 800,
            color: C.ink,
          }}
        >
          <strong style={{ color: C.navy }}>Başkent Gordion (Ankara-Polatlı) • Kral Midas:</strong>{" "}
          &ldquo;Öküz öldürenin, saban kıranın cezası idamdır.&rdquo; (Tarımı koruyan yasalar)
        </div>
      </Pop>

      <div style={{ display: "flex", gap: 18, flex: 1 }}>
        <Pop delay={14} style={{ flex: 1 }}>
          <div
            style={{
              height: "100%",
              borderRadius: 20,
              background: C.white,
              border: `2px solid ${C.border}`,
              padding: "15px 18px",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ fontSize: 16, fontWeight: 900, color: C.navy }}>
              Tapates, Fibula ve Seramik
            </div>
            <svg width="290" height="142" viewBox="0 0 290 142" style={{ alignSelf: "center" }}>
              {/* Tapates rug */}
              <rect x="18" y="16" width="120" height="106" rx="10" fill="#B63D38" stroke={C.ink} strokeWidth="3" />
              {[36, 56, 76, 96].map((y, idx) => (
                <path
                  key={y}
                  d={`M30 ${y} L50 ${y - 8} L78 ${y + 8} L106 ${y - 8} L126 ${y}`}
                  fill="none"
                  stroke={idx % 2 ? C.amber : "#FFF3D6"}
                  strokeWidth="4"
                  opacity={weave}
                />
              ))}
              {/* Fibula */}
              <path d="M188 86 A32 32 0 1 1 244 86" fill="none" stroke="#6E5A38" strokeWidth="10" strokeLinecap="round" />
              <line x1="184" y1="86" x2="252" y2="86" stroke="#3D311E" strokeWidth="5" strokeLinecap="round" />
              <text x="78" y="137" textAnchor="middle" fontSize="13" fontWeight="900" fill={C.ink}>Tapates</text>
              <text x="218" y="137" textAnchor="middle" fontSize="13" fontWeight="900" fill={C.ink}>Fibula</text>
            </svg>
            <div style={{ fontSize: 15, fontWeight: 700, color: C.muted }}>
              Tunç göbekli taslar ve geometrik desenli çanak çömleklerde ustalaştılar.
            </div>
          </div>
        </Pop>

        <Pop delay={24} style={{ flex: 1 }}>
          <div
            style={{
              height: "100%",
              borderRadius: 20,
              background: C.amberSoft,
              border: `2px solid ${C.amber}`,
              padding: "15px 18px",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ fontSize: 16, fontWeight: 900, color: C.amberDark }}>
              Tümülüs Mezarlar
            </div>
            <svg width="260" height="125" viewBox="0 0 260 125" style={{ alignSelf: "center" }}>
              <path d="M25 108 Q130 12 235 108 Z" fill="#C9A86A" stroke={C.ink} strokeWidth="3.5" />
              <rect x="98" y="72" width="64" height="36" fill="#6D5031" stroke={C.ink} strokeWidth="3" />
              <text x="130" y="95" textAnchor="middle" fontSize="13" fontWeight="900" fill={C.white}>ODA</text>
            </svg>
            <div style={{ fontSize: 15, fontWeight: 700, color: C.ink, lineHeight: 1.35 }}>
              Kral ve soylular için tepe görünümlü <strong>tümülüs</strong> mezarları inşa ettiler.
            </div>
          </div>
        </Pop>
      </div>
    </div>
  );
};

const MainScene: React.FC<{ index: number }> = ({ index }) => {
  const frame = useCurrentFrame();
  const scene = data.main[index];
  const timing = timings.main[index];
  const isFiliz = scene.speaker === "filiz";

  const visual = [
    <Scene1Timeline key="m1" />,
    <Scene2Hittites1 key="m2" />,
    <Scene3Hittites2 key="m3" />,
    <Scene4Ionians key="m4" />,
    <Scene5Lydians key="m5" />,
    <Scene6Urartians key="m6" />,
    <Scene7Phrygians key="m7" />,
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
        src={staticFile(`audio/sosyal/anadolu/main/${scene.id}.mp3`)}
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
