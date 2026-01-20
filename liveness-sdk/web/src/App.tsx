import { useEffect, useRef, useState } from 'react';
import { LivenessSDK } from './LivenessSDK';
import './App.css';

function App() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [instruction, setInstruction] = useState("Initializing...");
  const [status, setStatus] = useState("Idle");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (videoRef.current && canvasRef.current) {
      const sdk = new LivenessSDK(
        videoRef.current,
        canvasRef.current,
        {
          onResult: (result) => {
            // result structure matches Rust LivenessResult
            setInstruction(result.instruction);
            setStatus(typeof result.state === 'string' ? result.state : Object.keys(result.state)[0]);
            if (result.progress !== undefined) setProgress(result.progress * 100);
          }
        }
      );

      sdk.initialize();
    }
  }, []);

  return (
    <div className="container">
      <h1>Liveness Detection SDK</h1>

      <div className="video-wrapper">
        <video
          ref={videoRef}
          className="input_video"
          style={{ display: 'none' }}
          playsInline
        ></video>
        <canvas
          ref={canvasRef}
          className="output_canvas"
          width={640}
          height={480}
        ></canvas>

        {/* Overlay UI */}
        <div className="overlay">
          <div className="instruction-box">
            <h2>{instruction}</h2>
            <div className="progress-bar">
              <div className="fill" style={{ width: `${progress}%` }}></div>
            </div>
            <div className="status-badge">{status}</div>
          </div>
        </div>
      </div>

      <p className="footer">
        Powered by Rust + WASM + MediaPipe
      </p>
    </div>
  );
}

export default App;
