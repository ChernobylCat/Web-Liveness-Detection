# Outer Kilonova - Liveness Detection SDK

> 👤 **Web Liveness Detection** - A Rust (WASM) + TypeScript SDK for face liveness detection with anti-spoofing measures.

## 📋 Overview

Outer Kilonova provides a liveness detection SDK for web applications. It uses Rust compiled to WebAssembly for core detection logic and TypeScript for browser integration.

---

## 🛠️ Tech Stack

| Component | Technology |
|-----------|------------|
| Core | Rust → WASM |
| Frontend | TypeScript/Vite |
| Detection | EAR (Eye Aspect Ratio) |
| Anti-spoof | Active challenges |

---

## 📁 Project Structure

```
outer-kilonova/
├── liveness-sdk/        # Rust WASM core
│   ├── src/
│   │   └── lib.rs
│   ├── Cargo.toml
│   └── pkg/             # WASM output
├── src/                 # TypeScript demo
│   └── main.ts
├── index.html
├── vite.config.js
└── package.json
```

---

## 🚀 Getting Started

```bash
# Build WASM
cd liveness-sdk
wasm-pack build --target web

# Run demo
cd ..
npm install
npm run dev
```

---

## ✨ Features

- 👁️ Blink detection (EAR algorithm)
- 🔄 Head pose estimation
- 🎯 Active liveness challenges
- 📱 30+ FPS on mobile
- 🔒 Anti-spoofing measures

---

## 📄 License
MIT
