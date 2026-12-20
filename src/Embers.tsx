import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
const reduced = matchMedia("(prefers-reduced-motion: reduce)"),
  small = matchMedia("(max-width: 767px)");
type Canvas = { play: () => void; pause: () => void; destroy: () => void };
const api = window as typeof window & {
  tsParticles: { load: (config: object) => Promise<Canvas> };
  loadWobbleUpdater: (engine: unknown) => Promise<void>;
};
const script = (path: string) =>
  new Promise<void>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/@tsparticles/" + path + ".min.js";
    s.onload = () => resolve();
    s.onerror = reject;
    document.head.append(s);
  });
let ready: Promise<void> | undefined;
export function Motion() {
  const [paused, setPaused] = useState(false),
    [allowed, setAllowed] = useState(!reduced.matches),
    [mobile, setMobile] = useState(small.matches),
    [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const change = () => {
      setAllowed(!reduced.matches);
      setMobile(small.matches);
    };
    reduced.addEventListener("change", change);
    small.addEventListener("change", change);
    return () => {
      reduced.removeEventListener("change", change);
      small.removeEventListener("change", change);
    };
  }, []);
  useEffect(() => {
    if (!allowed || paused) return;
    let dead = false;
    const items = new Map<Element, Canvas>();
    const visible = new Set<Element>();
    const update = () =>
      items.forEach((c, el) =>
        visible.has(el) && !document.hidden ? c.play() : c.pause(),
      );
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) =>
        e.isIntersecting ? visible.add(e.target) : visible.delete(e.target),
      );
      update();
    });
    document.addEventListener("visibilitychange", update);
    const timer = setTimeout(async () => {
      try {
        if (dead || reduced.matches) return;
        ready ??= script("slim@3.9.1/tsparticles.slim.bundle")
          .then(() => script("updater-wobble@3.9.1/tsparticles.updater.wobble"))
          .then(() => api.loadWobbleUpdater(api.tsParticles));
        await ready;
        for (const id of ["bara", "api"]) {
          if (dead) return;
          const el = document.getElementById(id)!;
          observer.observe(el);
          const canvas = await api.tsParticles.load({
            id,
            options: {
              fullScreen: false,
              autoPlay: false,
              pauseOnBlur: true,
              pauseOnOutsideViewport: false,
              detectRetina: true,
              fpsLimit: mobile ? 30 : 40,
              particles: {
                number: { value: mobile ? 17 : 35 },
                color: { value: ["#FFB020", "#FF8A1F", "#FFD27A"] },
                size: { value: { min: 1, max: 3 } },
                opacity: {
                  value: { min: 0.2, max: 0.8 },
                  animation: { enable: true, speed: 0.5 },
                },
                move: {
                  enable: true,
                  direction: "top",
                  speed: { min: 0.4, max: 1.2 },
                  random: true,
                  outModes: { default: "out" },
                },
                wobble: { enable: true, distance: 12, speed: 3 },
              },
            },
          });
          if (dead) {
            canvas.destroy();
            return;
          }
          items.set(el, canvas);
          update();
          setLoaded(true);
        }
      } catch {
        setLoaded(false);
      }
    }, 350);
    return () => {
      dead = true;
      clearTimeout(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      items.forEach((c) => c.destroy());
    };
  }, [allowed, mobile, paused]);
  const Icon = paused ? Play : Pause;
  return allowed && loaded ? (
    <button type="button" className="motion" onClick={() => setPaused(!paused)}>
      <Icon size={15} />
      {paused ? "Teruskan" : "Jeda"} animasi
    </button>
  ) : null;
}
