/**
 * Line drawings for projects without a photo yet: what the system is, drawn
 * as a schematic in the site's own colours. Not real footage or data.
 * Same 620 × 289 frame as the Keflavík photo so the grid lines up.
 * Motion is gentle and stops under reduced motion (see .sk-* in index.css).
 */

import { useT } from "@/i18n";

export type SketchKind = "wifi" | "zapier" | "homecare" | "matarspor";

const LABELS: Record<SketchKind, string> = {
  wifi: "Schematic: two ESP32 boards in a room pick up how a person disturbs the WiFi signal between them, and a Raspberry Pi 5 turns it into a 3D view.",
  zapier: "Schematic: Abler data such as registrations, members, invoices and services flows through Zapier into Mailchimp and other tools.",
  homecare: "Schematic: a home with motion, door and temperature sensors on ESP32 nodes, reporting over MQTT to a Raspberry Pi coordinator.",
  matarspor: "Schematic: a kitchen device sends what gets thrown away to an app that tracks food waste over time.",
};

function Wifi() {
  const t = useT();
  return (
    <>
      <text x="170" y="30" className="sk-label">{t("room", "rum")}</text>
      <rect x="170" y="40" width="270" height="214" rx="6" className="sk-room" />
      <clipPath id="sk-room-clip">
        <rect x="170" y="40" width="270" height="214" rx="6" />
      </clipPath>
      <g clipPath="url(#sk-room-clip)">
        {[0, 1, 2].map((i) => (
          <circle key={`a${i}`} cx="190" cy="66" r="40" className="sk-wave" style={{ animationDelay: `${i * 0.9}s` }} />
        ))}
        {[0, 1, 2].map((i) => (
          <circle key={`b${i}`} cx="420" cy="228" r="40" className="sk-wave" style={{ animationDelay: `${0.45 + i * 0.9}s` }} />
        ))}
        <circle cx="305" cy="148" r="34" className="sk-ripple" />
      </g>
      {/* person, from above */}
      <ellipse cx="305" cy="152" rx="24" ry="13" className="sk-body" />
      <circle cx="305" cy="148" r="10" className="sk-head" />
      {/* ESP32 boards */}
      <rect x="178" y="56" width="26" height="20" rx="3" className="sk-node" />
      <text x="178" y="96" className="sk-label">ESP32</text>
      <rect x="406" y="218" width="26" height="20" rx="3" className="sk-node" />
      <text x="380" y="210" className="sk-label">ESP32</text>
      {/* to the Pi */}
      <path d="M204 66 H470 V122 M432 228 H470 V170" className="sk-wire" />
      <path d="M204 66 H470 V122 M432 228 H470 V170" className="sk-flow" />
      <rect x="452" y="122" width="96" height="48" rx="6" className="sk-box is-accent" />
      <text x="500" y="151" textAnchor="middle" className="sk-label is-accent">Pi 5</text>
      <text x="500" y="196" textAnchor="middle" className="sk-label">{t("→ 3D view", "→ 3D-visning")}</text>
      <text x="60" y="150" className="sk-label">WiFi CSI</text>
    </>
  );
}

function Zapier() {
  const t = useT();
  const items = ["registrations", "members", "invoices", "services"];
  const itemsDa = t("en", "da") === "da" ? ["tilmeldinger", "medlemmer", "fakturaer", "tjenester"] : null;
  return (
    <>
      <rect x="40" y="48" width="170" height="196" rx="8" className="sk-box" />
      <text x="58" y="76" className="sk-label is-strong">Abler API</text>
      {items.map((it, i) => (
        <g key={it}>
          <rect x="58" y={94 + i * 36} width="134" height="26" rx="4" className="sk-chip" />
          <text x="70" y={112 + i * 36} className="sk-label">{itemsDa ? itemsDa[i] : it}</text>
        </g>
      ))}
      <path d="M210 146 H236" className="sk-wire" />
      <path d="M210 146 H236" className="sk-flow" />
      <rect x="236" y="106" width="160" height="80" rx="8" className="sk-box is-accent" />
      <text x="316" y="140" textAnchor="middle" className="sk-label is-accent">Zapier</text>
      <text x="316" y="162" textAnchor="middle" className="sk-label">{t("triggers · actions", "triggers · handlinger")}</text>
      <path d="M396 146 H418 V86 H440 M418 146 H440 M418 146 V206 H440" className="sk-wire" />
      <path d="M396 146 H418 V86 H440 M418 146 H440 M418 146 V206 H440" className="sk-flow" />
      <rect x="440" y="66" width="140" height="40" rx="6" className="sk-box" />
      <text x="510" y="91" textAnchor="middle" className="sk-label is-strong">Mailchimp</text>
      <rect x="440" y="126" width="140" height="40" rx="6" className="sk-box is-ghost" />
      <text x="510" y="151" textAnchor="middle" className="sk-label">{t("other tools", "andre værktøjer")}</text>
      <rect x="440" y="186" width="140" height="40" rx="6" className="sk-box is-ghost" />
      <text x="510" y="211" textAnchor="middle" className="sk-label">…</text>
      <text x="40" y="272" className="sk-label">{t("no code for the clubs", "ingen kode for klubberne")}</text>
    </>
  );
}

function Homecare() {
  const t = useT();
  return (
    <>
      {/* the home, in plan */}
      <path d="M40 112 L190 40 L340 112" className="sk-roof" />
      <rect x="56" y="112" width="268" height="150" rx="4" className="sk-room" />
      <path d="M190 112 V262 M56 190 H190" className="sk-wall" />
      <path d="M262 262 v-8 a20 20 0 0 1 20 -20" className="sk-wall" />
      {/* PIR in the living room */}
      <circle cx="250" cy="160" r="6" className="sk-sensor" style={{ animationDelay: "0s" }} />
      <path d="M262 150 a16 16 0 0 1 0 20 M270 144 a26 26 0 0 1 0 32" className="sk-arc" />
      <text x="230" y="140" className="sk-label">PIR</text>
      {/* door contact */}
      <circle cx="282" cy="250" r="6" className="sk-sensor" style={{ animationDelay: "0.8s" }} />
      <text x="296" y="252" className="sk-label">{t("door", "dør")}</text>
      {/* temperature / humidity */}
      <circle cx="120" cy="150" r="6" className="sk-sensor" style={{ animationDelay: "1.6s" }} />
      <text x="134" y="154" className="sk-label">DHT22</text>
      {/* BLE proximity */}
      <circle cx="120" cy="226" r="6" className="sk-sensor" style={{ animationDelay: "2.4s" }} />
      <text x="134" y="230" className="sk-label">BLE</text>
      {/* to the coordinator */}
      <path d="M324 186 H452" className="sk-wire" />
      <path d="M324 186 H452" className="sk-flow" />
      <text x="388" y="174" textAnchor="middle" className="sk-label">MQTT</text>
      <rect x="452" y="160" width="128" height="52" rx="6" className="sk-box is-accent" />
      <text x="516" y="184" textAnchor="middle" className="sk-label is-accent">Pi</text>
      <text x="516" y="200" textAnchor="middle" className="sk-label">{t("coordinator", "koordinator")}</text>
      <text x="452" y="90" className="sk-label">{t("ESP32 nodes:", "ESP32-noder:")}</text>
      <text x="452" y="108" className="sk-label">{t("deep sleep,", "dyb dvale,")}</text>
      <text x="452" y="126" className="sk-label">{t("wake on events", "vågner ved hændelser")}</text>
    </>
  );
}

function Matarspor() {
  const t = useT();
  const bars = [104, 92, 84, 70, 62, 50];
  return (
    <>
      {/* the device in the kitchen */}
      <rect x="60" y="92" width="170" height="130" rx="10" className="sk-box" />
      <ellipse cx="145" cy="92" rx="70" ry="14" className="sk-plate" />
      <rect x="120" y="190" width="50" height="14" rx="3" className="sk-chip" />
      <text x="60" y="250" className="sk-label">{t("kitchen device", "køkkendims")}</text>
      <path d="M230 158 H330" className="sk-wire" />
      <path d="M230 158 H330" className="sk-flow" />
      {/* the app */}
      <rect x="330" y="40" width="250" height="210" rx="10" className="sk-box is-accent" />
      <text x="350" y="68" className="sk-label is-accent">app · Angular.js</text>
      <text x="350" y="88" className="sk-label">{t("food waste", "madspild")}</text>
      {bars.map((h, i) => (
        <rect
          key={i}
          x={354 + i * 36}
          y={228 - h}
          width="22"
          height={h}
          rx="3"
          className="sk-bar"
          style={{ animationDelay: `${i * 90}ms` }}
        />
      ))}
      <path d="M350 228 H560" className="sk-wall" />
    </>
  );
}

const LABELS_DA: Record<SketchKind, string> = {
  wifi: "Skitse: to ESP32-boards i et rum opfanger, hvordan en person forstyrrer Wi-Fi-signalet mellem dem, og en Raspberry Pi 5 gør det til en 3D-visning.",
  zapier: "Skitse: Abler-data som tilmeldinger, medlemmer, fakturaer og tjenester flyder gennem Zapier til Mailchimp og andre værktøjer.",
  homecare: "Skitse: et hjem med bevægelses-, dør- og temperatursensorer på ESP32-noder, der rapporterer via MQTT til en Raspberry Pi som koordinator.",
  matarspor: "Skitse: en køkkendims sender, hvad der smides ud, til en app, der følger madspildet over tid.",
};

export default function ProjectSketch({ kind, className = "" }: { kind: SketchKind; className?: string }) {
  const t = useT();
  return (
    <figure data-reveal="clip" className={className}>
      <div className="media-frame sketch overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--page-bg)]">
        <svg viewBox="0 0 620 289" className="block h-auto w-full" role="img" aria-label={t(LABELS[kind], LABELS_DA[kind])}>
          {kind === "wifi" && <Wifi />}
          {kind === "zapier" && <Zapier />}
          {kind === "homecare" && <Homecare />}
          {kind === "matarspor" && <Matarspor />}
        </svg>
      </div>
    </figure>
  );
}
