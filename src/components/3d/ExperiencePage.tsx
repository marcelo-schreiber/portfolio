import {
  Component,
  lazy,
  Suspense,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import LoadingScreen from "./LoadingScreen";
import type { Locale } from "../../data/portfolio";

const MyCanvas = lazy(() => import("./Canvas"));

/** If the scene breaks, uncover the plain site that is already on the page. */
class PlainSiteFallback extends Component<{ children: ReactNode }> {
  state = { hasFailed: false };

  static getDerivedStateFromError() {
    return { hasFailed: true };
  }

  componentDidCatch() {
    document.documentElement.classList.remove("scene");
    // The plain site measured itself while hidden.
    window.dispatchEvent(new Event("resize"));
  }

  render() {
    return this.state.hasFailed ? null : this.props.children;
  }
}

interface Props {
  locale: Locale;
  loadingLabel: string;
  zoomOutLabel: string;
}

export default function ExperiencePage({
  locale,
  loadingLabel,
  zoomOutLabel,
}: Props) {
  const [isCanvasReady, setIsCanvasReady] = useState(false);

  useEffect(() => {
    // Set before first paint by ScenePage.astro, when this browser can run the scene.
    if (!document.documentElement.classList.contains("scene")) return;

    const loadCanvas = () => setIsCanvasReady(true);

    if ("requestIdleCallback" in window) {
      const idleId = window.requestIdleCallback(loadCanvas, { timeout: 1000 });
      return () => window.cancelIdleCallback(idleId);
    }

    const timeoutId = setTimeout(loadCanvas, 100);
    return () => clearTimeout(timeoutId);
  }, []);

  if (!isCanvasReady) return null;

  return (
    <PlainSiteFallback>
      <Suspense fallback={<LoadingScreen label={loadingLabel} />}>
        <MyCanvas locale={locale} zoomOutLabel={zoomOutLabel} />
      </Suspense>
    </PlainSiteFallback>
  );
}
