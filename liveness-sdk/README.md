# Liveness SDK (Rust + WASM + MediaPipe)

This project is a high-performance Face Liveness Detection SDK for the web.
It uses **Rust (WASM)** for the core logic (Blink detection, Head Pose, State Machine) and **Google MediaPipe** for GPU-accelerated face landmark extraction.

## Prerequisites

> [!WARNING]
> This project requires a working Rust environment which was not detected on your system.
> Please install the following tools to build the project.

1.  **Rust Toolchain**: [Install Rustup](https://rustup.rs/)
2.  **wasm-pack**: `cargo install wasm-pack` or [Installer](https://rustwasm.github.io/wasm-pack/installer/)
3.  **Node.js & npm** (Already installed: v10.9.2)

## Project Structure

```
liveness-sdk/
|-- core/      # Rust WASM Crate (The Brain)
|-- web/       # React + TypeScript App (The UI & Camera)
```

## Build Instructions

### 1. Build the Rust Core

You must compile the Rust code to WebAssembly first.

```bash
cd liveness-sdk/core
wasm-pack build --target web
```

This will generate a `pkg/` directory inside `core/`.

### 2. Run the Web App

Once the WASM is built, you can run the web demo.

```bash
cd liveness-sdk/web
npm install   # (Already ran during setup)
npm run dev
```

Open `http://localhost:5173` to see the demo.

## Features Implemented

*   **Hybrid Architecture**: JS for heavy ML, Rust for secure logic.
*   **SIMD Optimization**: Configured in `.cargo/config.toml` for fast math.
*   **Active Liveness**:
    *   State Machine: Idle -> Waiting -> Challenge -> Success.
    *   Challenges: Randomly selected (Blink, Turn Left, Turn Right).
*   **Anti-Spoofing**:
    *   EAR (Eye Aspect Ratio) for blink detection.
    *   Geometric Pose Estimation (Yaw, Pitch, Roll).
    *   EMA Filter for signal smoothing.
