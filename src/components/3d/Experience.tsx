import {
  Html,
  Float,
  PresentationControls,
  Text,
  Sparkles,
} from "@react-three/drei";
import MacBook from "./MacBookModel2.tsx";
import { useState } from "react";
import { useCameraController } from "../../hooks/useCameraControler";
import type { Settings } from "./settings";
import type { Locale } from "../../data/portfolio";

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

export interface ExperienceProps {
  locale: Locale;
  settings: Settings;
  /** The camera is on the laptop's screen, by hover or by click. */
  isFocused: boolean;
  /** A click keeps the camera there after the pointer leaves. */
  isZoomed: boolean;
  onHoverChange: (isHovered: boolean) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
}

export default function Experience({
  locale,
  settings: { camera, text, background, screen, light },
  isFocused,
  isZoomed,
  onHoverChange,
  onZoomIn,
  onZoomOut,
}: ExperienceProps) {
  const [isLidOpened, setIsLidOpened] = useState(false);

  const { debouncedSetHover } = useCameraController({
    hoveredCameraPosition: camera.hoveredPosition,
    defaultCameraPosition: camera.defaultPosition,
    cameraLookAtTarget: camera.lookAtTarget,
    isScreenHovered: isFocused,
  });

  // Events inside the iframe never reach this page, so listen in its document.
  const handleScreenLoad = (event: React.SyntheticEvent<HTMLIFrameElement>) => {
    const page = event.currentTarget.contentDocument;
    page?.addEventListener("pointerdown", onZoomIn);
    page?.addEventListener("keydown", (keyEvent) => {
      // Escape closes read_me.txt first, when it's open.
      if (keyEvent.key === "Escape" && !page.querySelector(":popover-open"))
        onZoomOut();
    });
  };

  return (
    <>
      <Sparkles
        count={background.count}
        speed={prefersReducedMotion ? 0 : background.speed}
        opacity={background.opacity}
        color={background.color}
        size={background.size}
        scale={background.scale}
        noise={background.noise}
      />

      <ambientLight intensity={5} />
      <directionalLight position={light.position} intensity={light.intensity} />
      <PresentationControls
        global
        rotation={[0.13, 0.1, 0]}
        damping={0.1}
        polar={[-0.4, 0.2]}
        azimuth={[-1, 0.75]}
        snap
      >
        <Float
          speed={prefersReducedMotion ? 0 : 1}
          floatIntensity={isFocused ? 0.0 : 0.85}
          rotationIntensity={isFocused ? 0.0 : 0.4}
        >
          <Text
            font="/IndustryBold.otf"
            color={text.color}
            position={text.position}
            fontSize={text.fontSize}
            rotation-y={text.rotationY}
            maxWidth={2}
            lineHeight={0.9}
          >
            Marcelo Schreiber
          </Text>
          <rectAreaLight
            width={2.5}
            height={1.65}
            intensity={13}
            castShadow
            color={"#cfd6d7"}
            rotation={[0.1, Math.PI, 0]}
            position={[0, 0.55, -1.15]}
          />
          <MacBook position-y={-1.3} onLidOpened={() => setIsLidOpened(true)}>
            <Html
              transform
              wrapperClass="htmlScreen"
              zIndexRange={[10, 0]}
              distanceFactor={screen.distanceFactor}
              position={screen.position}
              rotation-x={screen.rotationX}
            >
              <iframe
                title="Marcelo Schreiber Portfolio"
                src={`/${locale}/html/`}
                style={{
                  opacity: isLidOpened ? 1 : 0,
                  animation: isLidOpened && !prefersReducedMotion
                    ? "screenFadeIn 2200ms ease-out"
                    : "none",
                }}
                onLoad={handleScreenLoad}
                onPointerEnter={() => debouncedSetHover(true, onHoverChange)}
                onPointerLeave={() =>
                  !isZoomed && debouncedSetHover(false, onHoverChange)
                }
              />
            </Html>
          </MacBook>
        </Float>
      </PresentationControls>
    </>
  );
}
