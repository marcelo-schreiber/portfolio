type Vector3 = [x: number, y: number, z: number];

/** What visitors see. `#debug` starts from these values and lets you tweak them. */
export const defaultSettings = {
  camera: {
    hoveredPosition: [0.15, 1.4, 1.35] as Vector3,
    defaultPosition: [-3.5, -11, 4] as Vector3,
    lookAtTarget: [-0.05, 0.4, -1.4] as Vector3,
  },
  text: {
    position: [2.2, -0.5, -0.3] as Vector3,
    rotationY: -1.45,
    fontSize: 0.5,
    color: "#e0e1dd",
  },
  background: {
    count: 100,
    speed: 1,
    opacity: 0.8,
    color: "#e0e1dd",
    size: 0.95,
    scale: [8, 4, 8] as Vector3,
    noise: 1,
  },
  screen: {
    position: [0.0, 1.53, -1.41] as Vector3,
    rotationX: -0.256,
    distanceFactor: 1.2,
  },
  light: {
    position: [5.3, 7.7, -5.3] as Vector3,
    intensity: 4,
  },
};

export type Settings = typeof defaultSettings;
