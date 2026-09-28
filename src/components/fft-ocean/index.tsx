"use client";

import { useEffect, useRef, useState } from "react";
import { createRenderer } from "./renderer";

export function Example() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const renderer = createRenderer({ canvas });
    renderer.ready.catch(err => {
      console.error("VGPU Error:", err);
      setErrorMsg(String(err));
    });
    return () => renderer.dispose();
  }, []);

  return (
    <div className="relative h-full w-full overflow-hidden bg-black">
      {errorMsg && <div className="absolute inset-0 z-10 flex items-center justify-center text-red-500 bg-black/80 font-mono text-xs text-center p-4">WebGPU Ocean Failed:<br/>{errorMsg}</div>}
      <canvas ref={canvasRef} className="block h-full w-full touch-none" />
    </div>
  );
}

export default Example;
