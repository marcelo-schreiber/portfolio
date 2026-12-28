import { Stats } from "@react-three/drei";
import { useControls } from "leva";
import Experience, { type ExperienceProps } from "./Experience";
import { defaultSettings } from "./settings";

const { camera, text, background, screen, light } = defaultSettings;

/** The scene with live controls. Loaded only on `#debug`, so visitors never download leva. */
export default function DebugExperience(
  props: Omit<ExperienceProps, "settings">,
) {
  const settings = {
    camera: useControls("Camera", {
      hoveredPosition: { value: camera.hoveredPosition, step: 0.05 },
      defaultPosition: { value: camera.defaultPosition, step: 0.05 },
      lookAtTarget: { value: camera.lookAtTarget, step: 0.01 },
    }),
    text: useControls("Text", {
      position: { value: text.position, step: 0.1 },
      rotationY: { value: text.rotationY, min: -Math.PI, max: Math.PI, step: 0.01 },
      fontSize: { value: text.fontSize, min: 0.1, max: 3, step: 0.1 },
      color: { value: text.color },
    }),
    background: useControls("Background", {
      count: { value: background.count, min: 0, max: 1000, step: 1 },
      speed: { value: background.speed, min: 0.1, max: 5, step: 0.1 },
      opacity: { value: background.opacity, min: 0, max: 1, step: 0.01 },
      color: { value: background.color },
      size: { value: background.size, min: 0.01, max: 2, step: 0.01 },
      scale: { value: background.scale, step: 0.01 },
      noise: { value: background.noise, step: 0.01 },
    }),
    screen: useControls("Screen", {
      position: { value: screen.position, step: 0.01 },
      rotationX: { value: screen.rotationX, min: -Math.PI, max: Math.PI, step: 0.01 },
      distanceFactor: { value: screen.distanceFactor, min: 0.5, max: 3, step: 0.01 },
    }),
    light: useControls("Light", {
      position: { value: light.position, step: 0.1 },
      intensity: { value: light.intensity, min: 0, max: 100, step: 1 },
    }),
  };

  return (
    <>
      <Stats />
      <Experience {...props} settings={settings} />
    </>
  );
}
