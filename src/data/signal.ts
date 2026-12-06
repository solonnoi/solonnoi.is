// ---------------------------------------------------------------------------
// "Signal or Noise": a rare-answer quiz about me, in the spirit of Krillion
// and Skuggabaldur. Every prompt has several right answers; the obvious ones
// are noise, the deep cuts are signal.
//
// Rarity is my own estimate of what visitors will say (there is no backend
// and no answers are stored). Only use facts that are already on the site.
// ---------------------------------------------------------------------------

export type Tier = 0 | 1 | 2 | 3 | 4;

export const tiers: { label: string; points: number }[] = [
  { label: "Noise", points: 1 },
  { label: "Faint", points: 3 },
  { label: "Clear", points: 6 },
  { label: "Strong", points: 10 },
  { label: "Deep signal", points: 20 },
];

export type Answer = {
  /** How the answer is shown on the answer sheet. */
  name: string;
  tier: Tier;
  /** Other spellings that count. Matching ignores case, accents and punctuation. */
  aliases?: string[];
};

export type Prompt = {
  id: string;
  text: string;
  answers: Answer[];
};

export const SECONDS_PER_PROMPT = 30;
export const PROMPTS_PER_ROUND = 7;

export const prompts: Prompt[] = [
  {
    id: "lang",
    text: "Name a programming language I've written.",
    answers: [
      { name: "Python", tier: 0 },
      { name: "JavaScript", tier: 1, aliases: ["js"] },
      { name: "Java", tier: 1 },
      { name: "C", tier: 2, aliases: ["c language", "ansi c"] },
      { name: "C++", tier: 2, aliases: ["cpp", "c plus plus"] },
      { name: "TypeScript", tier: 3, aliases: ["ts"] },
      { name: "Matlab", tier: 3 },
      { name: "Go", tier: 4, aliases: ["golang"] },
    ],
  },
  {
    id: "speak",
    text: "Name a language I speak.",
    answers: [
      { name: "English", tier: 0 },
      { name: "Icelandic", tier: 1, aliases: ["islenska"] },
      { name: "Danish", tier: 2, aliases: ["dansk"] },
      { name: "German", tier: 4, aliases: ["deutsch"] },
    ],
  },
  {
    id: "city",
    text: "Name a city I've lived, studied or worked in.",
    answers: [
      { name: "Copenhagen", tier: 0, aliases: ["kobenhavn", "kaupmannahofn"] },
      { name: "Reykjavík", tier: 1 },
      { name: "Keflavík", tier: 3 },
      { name: "Munich", tier: 3, aliases: ["munchen", "muenchen"] },
      { name: "Kongens Lyngby", tier: 4, aliases: ["lyngby"] },
    ],
  },
  {
    id: "hardware",
    text: "Name a piece of edge hardware I've deployed on.",
    answers: [
      { name: "Raspberry Pi", tier: 0, aliases: ["raspberry", "rpi", "pi", "raspberry pi 5"] },
      { name: "ESP32", tier: 1, aliases: ["esp", "esp 32"] },
      { name: "Hailo-8", tier: 3, aliases: ["hailo"] },
      { name: "AR headset", tier: 4, aliases: ["headset", "ar glasses", "augmented reality headset"] },
    ],
  },
  {
    id: "protocol",
    text: "Name a protocol or standard from my toolbox.",
    answers: [
      { name: "WiFi", tier: 0, aliases: ["wi fi", "wlan"] },
      { name: "REST", tier: 1, aliases: ["rest api", "http"] },
      { name: "MQTT", tier: 1 },
      { name: "BLE", tier: 2, aliases: ["bluetooth", "bluetooth low energy"] },
      { name: "BACnet", tier: 3, aliases: ["bacnet ip", "bacnetip"] },
      { name: "UDP", tier: 3 },
      { name: "ONNX", tier: 4 },
      { name: "OpenAPI", tier: 4, aliases: ["oas", "swagger"] },
    ],
  },
  {
    id: "systems",
    text: "Name a real-world system my software has run against.",
    answers: [
      { name: "An airport", tier: 0, aliases: ["airport", "keflavik airport", "airports"] },
      { name: "District heating", tier: 1, aliases: ["heating", "heating network", "pipes", "district heating network"] },
      { name: "Buildings", tier: 2, aliases: ["building", "bms", "building management"] },
      { name: "Senior homecare", tier: 3, aliases: ["homecare", "home care", "senior care", "elderly care"] },
      { name: "A kitchen gadget", tier: 4, aliases: ["kitchen", "food waste", "matarspor", "eldar", "kitchen gadget"] },
      { name: "Sports clubs", tier: 4, aliases: ["sports club", "abler", "club management"] },
    ],
  },
  {
    id: "org",
    text: "Name an organisation I've worked or studied at.",
    answers: [
      { name: "DTU", tier: 0, aliases: ["technical university of denmark", "danmarks tekniske universitet"] },
      { name: "EFLA", tier: 1, aliases: ["efla consulting engineers", "efla verkfraedistofa"] },
      { name: "University of Iceland", tier: 2, aliases: ["haskoli islands", "hi"] },
      { name: "Ceto Innovation", tier: 3, aliases: ["ceto"] },
      { name: "TUM", tier: 3, aliases: ["technical university of munich", "tu munich", "tu munchen"] },
      { name: "Abler", tier: 4 },
    ],
  },
  {
    id: "ml",
    text: "Name a tool or technique from my machine learning work.",
    answers: [
      { name: "PyTorch", tier: 0, aliases: ["torch"] },
      { name: "YOLO", tier: 1, aliases: ["yolov8", "object detection"] },
      { name: "OpenCV", tier: 1, aliases: ["cv2", "computer vision"] },
      { name: "Anomaly detection", tier: 2, aliases: ["anomalies"] },
      { name: "ONNX", tier: 3, aliases: ["onnx runtime"] },
      { name: "Time series", tier: 4, aliases: ["time series forecasting", "timeseries", "forecasting"] },
    ],
  },
  {
    id: "ot",
    text: "Name an automation system or tool I've worked with.",
    answers: [
      { name: "SCADA", tier: 0 },
      { name: "BMS", tier: 1, aliases: ["building management system"] },
      { name: "PLC", tier: 2, aliases: ["plcs", "plc programming"] },
      { name: "BACnet", tier: 2, aliases: ["bacnet ip"] },
      { name: "Honeywell EBI", tier: 3, aliases: ["honeywell", "ebi"] },
      { name: "Autodesk Tandem", tier: 4, aliases: ["tandem", "digital twin"] },
      { name: "Zapier", tier: 4 },
    ],
  },
  {
    id: "sensed",
    text: "Name something my ESP32 projects have sensed.",
    answers: [
      { name: "Motion", tier: 0, aliases: ["movement", "pir"] },
      { name: "Temperature", tier: 1, aliases: ["temp", "heat"] },
      { name: "People", tier: 1, aliases: ["humans", "presence", "person"] },
      { name: "Humidity", tier: 2, aliases: ["dht22", "moisture"] },
      { name: "Doors", tier: 2, aliases: ["door", "door opening"] },
      { name: "Proximity", tier: 3, aliases: ["ble proximity", "distance"] },
      { name: "WiFi signals", tier: 4, aliases: ["wifi", "csi", "wifi signal", "channel state information"] },
    ],
  },
];

export const ranks: { min: number; title: string }[] = [
  { min: 105, title: "One in a million" },
  { min: 75, title: "Locked on" },
  { min: 45, title: "Picking up a signal" },
  { min: 20, title: "Background noise" },
  { min: 0, title: "Static" },
];
