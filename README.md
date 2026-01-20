# Web Liveness Detection

demonstrates a high-performance Face Liveness Detection SDK built with Rust and WebAssembly, integrated into a modern Vue 3 application.

## 🏗 Architecture

- **SDK**: Rust compiled to WASM for intensive computer vision tasks (Blink detection, Head pose).
- **App**: Vue 3 + Vite + TypeScript for the user interface.

## 🛠 Tech Stack

- **Core**      : Rust (WASM)
- **Frontend**  : Vue 3, Vite, Pinia
- **Detection** : Eye Aspect Ratio (EAR) algorithm

## 🚀 Getting Started

### Build SDK (WASM)
```bash
cd liveness-sdk
wasm-pack build --target web
```

### Run App
```bash
# Root directory
npm install
npm run dev
```

## 📄 License
MIT
