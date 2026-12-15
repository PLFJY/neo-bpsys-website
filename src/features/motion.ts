import { useEffect, useRef, useState } from "react";

export function useStaticScene() {
  const query = "(prefers-reduced-motion: reduce), (max-height: 560px), (max-width: 700px) and (max-height: 740px)";
  const [isStatic, setIsStatic] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setIsStatic(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return isStatic;
}

export const clamp = (value: number) => Math.min(1, Math.max(0, value));
const range = (value: number, start: number, end: number) => clamp((value - start) / (end - start));
const smooth = (value: number) => value * value * (3 - 2 * value);

export function useDesignerMotion(isStatic: boolean) {
  const scene = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const start = useRef<HTMLDivElement>(null);
  const target = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const designer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = scene.current;
    const surface = stage.current;
    if (!section || !surface) return;
    const navbar = document.querySelector<HTMLElement>(".navbar");
    let frame = 0;
    let measureFrame = 0;
    let disposed = false;
    let introTranslation = 0;
    let lastProgress = -1;
    let geometry: { top: number; distance: number; x: number; y: number; dx: number; dy: number; scale: number } | undefined;

    if (isStatic) {
      [intro.current, title.current, designer.current].forEach((element) => {
        element?.removeAttribute("style");
      });
      if (intro.current) intro.current.inert = false;
    }

    const paint = () => {
      frame = 0;
      if (isStatic || !geometry || !layer.current) return;
      const p = clamp((window.scrollY - geometry.top) / geometry.distance);
      if (p === lastProgress) return;
      lastProgress = p;
      const move = smooth(range(p, 0.12, 0.84));
      const leave = smooth(range(p, 0.08, 0.38));
      const arrive = smooth(range(p, 0.4, 0.84));
      const { x, y, dx, dy, scale } = geometry;
      layer.current.style.transform = `translate3d(${x + dx * move}px, ${y + dy * move}px, 0) scale(${1 + (scale - 1) * move})`;
      if (intro.current) {
        introTranslation = -24 * leave;
        intro.current.style.opacity = String(1 - leave);
        intro.current.style.transform = `translate3d(0, ${introTranslation}px, 0)`;
        intro.current.inert = leave > 0.95;
        intro.current.style.visibility = leave === 1 ? "hidden" : "visible";
      }
      if (designer.current) {
        designer.current.style.opacity = String(arrive);
        designer.current.style.visibility = arrive === 0 ? "hidden" : "visible";
      }
      if (title.current) {
        title.current.style.opacity = String(arrive);
        title.current.style.transform = `translate3d(0, ${16 * (1 - arrive)}px, 0)`;
        title.current.style.visibility = arrive === 0 ? "hidden" : "visible";
      }
    };
    const measure = () => {
      measureFrame = 0;
      const navHeight = navbar?.getBoundingClientRect().height ?? 72;
      section.style.setProperty("--feature-nav-height", `${navHeight}px`);
      if (isStatic || !start.current || !target.current || !layer.current) return;
      const a = start.current.getBoundingClientRect();
      const b = target.current.getBoundingClientRect();
      const s = surface.getBoundingClientRect();
      // The intro itself exits upward. Measure the original anchor position,
      // so resizing mid-transition cannot shift the returning preview.
      const startY = a.top - introTranslation;
      // Fit without stretching: the supplied Chinese BP image is 1431 × 810.
      // Its 16:9 preview wrapper preserves the original image with object-fit.
      const width = Math.min(b.width, b.height * 16 / 9);
      geometry = {
        top: section.getBoundingClientRect().top + window.scrollY - navHeight,
        distance: Math.max(1, section.offsetHeight - surface.offsetHeight),
        x: a.left - s.left,
        y: startY - s.top,
        dx: b.left - a.left + (b.width - width) / 2,
        dy: b.top - startY + (b.height - width * 9 / 16) / 2,
        scale: width / a.width,
      };
      layer.current.style.width = `${a.width}px`;
      lastProgress = -1;
      paint();
    };
    const requestMeasure = () => {
      if (!disposed && !measureFrame) measureFrame = requestAnimationFrame(measure);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const observer = new ResizeObserver(requestMeasure);
    [section, surface, start.current, target.current, intro.current,
      intro.current?.querySelector("h2"), intro.current?.querySelector(".broadcast-layout"), navbar,
    ].forEach((node) => {
      if (node) observer.observe(node);
    });
    measure();
    document.fonts.ready.then(requestMeasure);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", requestMeasure);
    return () => {
      disposed = true;
      observer.disconnect();
      cancelAnimationFrame(frame);
      cancelAnimationFrame(measureFrame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", requestMeasure);
    };
  }, [isStatic]);

  return { scene, stage, start, target, layer, intro, title, designer };
}

// Keep the anchors in normal flow and transform only their children. All
// geometry is cached on resize; scroll frames only read scrollY and write styles.
export function useFeatureScroll() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const container = root.current;
    if (!container) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const navbar = document.querySelector<HTMLElement>(".navbar");
    const anchors = [...container.querySelectorAll<HTMLElement>("[data-scroll-scene]")];
    const parts = [...container.querySelectorAll<HTMLElement>("[data-scroll-part]")];
    let frame = 0;
    let measureFrame = 0;
    let disposed = false;
    let mobile = false;
    let scenes: Array<{
      anchor: HTMLElement;
      type: string | undefined;
      index: number;
      start: number;
      distance: number;
      previous: number;
      targets: Record<string, HTMLElement>;
    }> = [];

    const paint = () => {
      frame = 0;
      if (media.matches) return;
      const scroll = window.scrollY;
      for (const scene of scenes) {
        const p = clamp((scroll - scene.start) / scene.distance);
        if (p === scene.previous) continue;
        scene.previous = p;
        const eased = smooth(p);
        const remaining = 1 - eased;
        const strength = mobile ? 0.45 : 1;
        if (scene.type === "editor") {
          const image = scene.targets.image;
          image.style.transform = `perspective(1600px) translate3d(0, ${80 * remaining * strength}px, 0) rotateX(${mobile ? 0 : 7 * remaining}deg) scale(${1 - 0.1 * remaining * strength})`;
          image.style.opacity = String(0.45 + 0.55 * eased);
        } else if (scene.type === "community") {
          const work = scene.targets.work;
          // Move the entire grid together so images and credits stay aligned
          // at every scroll position, including when scrolling in reverse.
          work.style.transform = `translate3d(0, ${32 * remaining * strength}px, 0)`;
          work.style.opacity = String(0.6 + 0.4 * eased);
        } else if (scene.type === "workflow") {
          const direction = scene.index === 1 ? -1 : 1;
          scene.targets.image.style.transform = `translate3d(${direction * 48 * remaining * strength}px, ${24 * remaining * strength}px, 0) scale(${1 - 0.055 * remaining * strength})`;
          scene.targets.image.style.opacity = String(0.4 + 0.6 * eased);
          scene.targets.copy.style.transform = `translate3d(0, ${28 * remaining * strength}px, 0)`;
          scene.targets.copy.style.opacity = String(0.6 + 0.4 * eased);
        } else if (scene.type === "comparison") {
          scene.targets.table.style.transform = `translate3d(0, ${24 * remaining * strength}px, 0)`;
          scene.targets.table.style.opacity = String(0.75 + 0.25 * eased);
        }
      }
    };
    const measure = () => {
      measureFrame = 0;
      const navHeight = navbar?.getBoundingClientRect().height ?? 76;
      container.style.setProperty("--feature-nav-height", `${navHeight}px`);
      if (media.matches) {
        parts.forEach((part) => part.removeAttribute("style"));
        return;
      }
      mobile = window.innerWidth <= 700;
      const available = Math.max(240, window.innerHeight - navHeight);
      const scroll = window.scrollY;
      scenes = anchors.map((anchor) => ({
        anchor,
        type: anchor.dataset.scrollScene,
        index: Number(anchor.dataset.scrollIndex ?? 0),
        start: anchor.getBoundingClientRect().top + scroll - navHeight - available * 0.95,
        distance: available * (anchor.dataset.scrollScene === "editor" ? 0.83 : 0.75),
        previous: -1,
        targets: Object.fromEntries([...anchor.querySelectorAll<HTMLElement>("[data-scroll-part]")].map((part) => [part.dataset.scrollPart!, part])),
      }));
      paint();
    };
    const requestMeasure = () => {
      if (!disposed && !measureFrame) measureFrame = requestAnimationFrame(measure);
    };
    const onScroll = () => {
      if (!media.matches && !frame) frame = requestAnimationFrame(paint);
    };
    const observer = new ResizeObserver(requestMeasure);
    [container, navbar, ...container.querySelectorAll(".feature-section, .feature-section-heading, [data-scroll-scene]")].forEach((element) => {
      if (element) observer.observe(element);
    });
    measure();
    document.fonts.ready.then(requestMeasure);
    media.addEventListener("change", requestMeasure);
    window.addEventListener("resize", requestMeasure);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      disposed = true;
      observer.disconnect();
      cancelAnimationFrame(frame);
      cancelAnimationFrame(measureFrame);
      media.removeEventListener("change", requestMeasure);
      window.removeEventListener("resize", requestMeasure);
      window.removeEventListener("scroll", onScroll);
      parts.forEach((part) => part.removeAttribute("style"));
    };
  }, []);
  return root;
}
