import { Canvas } from "@react-three/fiber";
import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import Experience from "./Experience";
import { defaultSettings } from "./settings";
import { useHash } from "../../hooks/useHash";
import type { Locale } from "../../data/portfolio";

const DebugExperience = lazy(() => import("./DebugExperience"));

interface Props {
  locale: Locale;
  zoomOutLabel: string;
}

export default function MyCanvas({ locale, zoomOutLabel }: Props) {
  const isDebug = useHash("debug");
  const [isHovered, setIsHovered] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  const zoomIn = useCallback(() => setIsZoomed(true), []);
  const zoomOut = useCallback(() => {
    setIsZoomed(false);
    setIsHovered(false);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") zoomOut();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [zoomOut]);

  const sceneProps = {
    locale,
    isFocused: isHovered || isZoomed,
    isZoomed,
    onHoverChange: setIsHovered,
    onZoomIn: zoomIn,
    onZoomOut: zoomOut,
  };

  return (
    <>
      <Canvas
        className="r3f"
        gl={{ antialias: true }}
        camera={{
          fov: 45,
          near: 0.1,
          far: 2000,
          position: [-3, 1.5, 4],
        }}
        // A click anywhere around the laptop's screen.
        onPointerMissed={zoomOut}
      >
        {isDebug ? (
          <Suspense fallback={null}>
            <DebugExperience {...sceneProps} />
          </Suspense>
        ) : (
          <Experience {...sceneProps} settings={defaultSettings} />
        )}
      </Canvas>
      {isZoomed && (
        <button type="button" className="sceneButton zoomOut" onClick={zoomOut}>
          {zoomOutLabel}
        </button>
      )}
    </>
  );
}
