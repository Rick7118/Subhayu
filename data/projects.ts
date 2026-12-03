export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  index: string;
  name: string;
  pitch: string;
  tag: string;
  pipeline: string[];
  summary: string;
  stack: string[];
  links: ProjectLink[];
}

export const PROJECTS: Project[] = [
  {
    id: "badbt",
    index: "01",
    name: "BadBT",
    pitch:
      "Real-time Windows daemon detecting Bluetooth HID keystroke injection.",
    tag: "C++17 · Security",
    pipeline: [
      "Raw Input",
      "25-Key Window",
      "12 Features",
      "ONNX RF",
      "Keyboard Hook",
    ],
    summary:
      "Real-time Windows security daemon in C++17 detecting Bluetooth HID keystroke-injection attacks (Flipper Zero, ESP32 BLE) via Win32 Raw Input and an ONNX Runtime Random Forest classifier (P >= 0.95). Covers deciding on keystroke-dynamics metrics, collecting training data, and digging into Windows OS internals to contain attacks with a lock-free WH_KEYBOARD_LL hook, modifier-keyup passthrough, persistent device blocklist, and an 11-test lifecycle suite.",
    stack: [
      "C++17",
      "Win32 Raw Input",
      "ONNX Runtime",
      "Random Forest",
      "CMake",
    ],
    links: [
      { label: "GitHub", url: "https://github.com/Rick7118/BadBT" },
      {
        label: "Installer (.exe)",
        url: "https://github.com/Rick7118/BadBT/blob/main/dist/BadBT-1.0.2-Setup.exe",
      },
    ],
  },
  {
    id: "pixelparse",
    index: "02",
    name: "PixelParse",
    pitch:
      "FastAPI + VLM backend extracting structured UI component trees from screenshots.",
    tag: "FastAPI · VLM",
    pipeline: [
      "Screenshot",
      "Image Resize",
      "Llama 3.2 90B",
      "Pydantic",
      "JSON Tree",
    ],
    summary:
      "Multimodal AI app extracting structured UI components and bounding-box coordinates from screenshots via a FastAPI backend with defensive parsing and Pydantic validation. Focused on compromising between speed and performance without access to frontier VLMs, cutting end-to-end latency from ~4 minutes to under 60 seconds.",
    stack: ["Python", "FastAPI", "Pydantic", "Vision-Language Models"],
    links: [
      { label: "GitHub", url: "https://github.com/Rick7118/PixelParse" },
    ],
  },
  {
    id: "f1-ml",
    index: "03",
    name: "F1-ML",
    pitch:
      "XGBoost regression pipeline predicting Formula 1 lap times from telemetry.",
    tag: "Python · XGBoost",
    pipeline: [
      "FastF1 Telemetry",
      "Preprocessing",
      "Feature Eng.",
      "XGBoost",
      "Lap Prediction",
    ],
    summary:
      "End-to-end machine learning pipeline processing Formula 1 telemetry, tyre, sector, and lap-time data from FastF1 into model-ready features, training an XGBoost regression model for lap-time prediction with feature importance analysis.",
    stack: ["Python", "Pandas", "scikit-learn", "XGBoost", "FastF1"],
    links: [
      { label: "GitHub", url: "https://github.com/Rick7118/Formula1-ml" },
      { label: "Live", url: "https://formula1-ml.vercel.app/" },
    ],
  },
];
