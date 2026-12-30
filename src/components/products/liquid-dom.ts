import { captureProductScene } from "./liquid-scene";
import { createLiquidRenderer, warmLiquidRenderer } from "./liquid-renderer";
import { liquidTrace, traceError } from "./liquid-trace";

type Direction = "left" | "right";
let sharedCanvas: HTMLCanvasElement | null = null;

function getLiquidCanvas() {
  if (!sharedCanvas) {
    const canvas = document.createElement("canvas");
    canvas.addEventListener("webglcontextlost", () => {
      liquidTrace("webgl.context-lost");
      if (sharedCanvas === canvas) sharedCanvas = null;
    }, { once: true });
    sharedCanvas = canvas;
  }
  return sharedCanvas;
}

export function preloadLiquidRenderer() {
  warmLiquidRenderer(getLiquidCanvas());
}

// Keep the page in the document so the browser uses its normal fonts and layout.
function cloneScene(main = document.querySelector<HTMLElement>("main#main-content.product-detail-page")) {
  if (!main) return null;
  const bounds = main.getBoundingClientRect();
  const scene = document.createElement("div");
  scene.className = "product-liquid-scene";
  scene.setAttribute("aria-hidden", "true");
  scene.inert = true;
  scene.style.backgroundColor = getComputedStyle(document.body).backgroundColor;

  const content = document.createElement("div");
  content.className = "product-liquid-content";
  const copy = main.cloneNode(true) as HTMLElement;
  const sourceImage = main.querySelector<HTMLImageElement>(".product-detail-image img");
  const copiedImage = copy.querySelector<HTMLImageElement>(".product-detail-image img");
  if (sourceImage && copiedImage) {
    copiedImage.removeAttribute("srcset");
    copiedImage.removeAttribute("sizes");
    copiedImage.loading = "eager";
    copiedImage.src = sourceImage.currentSrc || sourceImage.src;
  }
  copy.querySelectorAll(".product-edge-navigation, script").forEach((node) => node.remove());
  copy.removeAttribute("id");
  copy.querySelectorAll("[id]").forEach((node) => {
    if (node instanceof HTMLElement) node.removeAttribute("id");
  });
  Object.assign(copy.style, {
    position: "absolute",
    inset: "auto",
    insetInline: "auto",
    insetBlock: "auto",
    left: `${bounds.left}px`,
    top: `${bounds.top}px`,
    width: `${bounds.width}px`,
    maxWidth: "none",
    margin: "0",
    boxSizing: "border-box",
  });
  content.append(copy);
  const footer = document.querySelector<HTMLElement>(".site-footer");
  if (footer) {
    const rect = footer.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      const footerCopy = footer.cloneNode(true) as HTMLElement;
      footerCopy.querySelectorAll("[id]").forEach((node) => node.removeAttribute("id"));
      Object.assign(footerCopy.style, {
        position: "absolute",
        inset: "auto",
        insetInline: "auto",
        insetBlock: "auto",
        left: `${rect.left}px`,
        top: `${rect.top}px`,
        width: `${rect.width}px`,
        maxWidth: "none",
        margin: "0",
        boxSizing: "border-box",
      });
      content.append(footerCopy);
    }
  }
  scene.append(content);
  return { scene, content, copy, main };
}

type Scene = NonNullable<ReturnType<typeof cloneScene>>;

function mountScene(scene: Scene) {
  document.body.append(scene.scene);
  // A sticky gallery can be displaced from its normal position when scrolled.
  const original = scene.main.querySelector<HTMLElement>(".product-detail-image");
  const image = scene.copy.querySelector<HTMLElement>(".product-detail-image");
  if (original && image) {
    const target = original.getBoundingClientRect();
    image.style.position = "relative";
    image.style.inset = "auto";
    image.style.insetBlock = "auto";
    image.style.insetInline = "auto";
    const actual = image.getBoundingClientRect();
    const offset = target.top - actual.top;
    if (Math.abs(offset) > 0.5) image.style.transform = `translateY(${offset}px)`;
  }
}

export function holdProductPage() {
  const old = cloneScene();
  if (!old) return null;
  old.scene.style.visibility = "hidden";
  mountScene(old);
  old.scene.style.visibility = "visible";
  return { remove: () => old.scene.remove() };
}

export async function revealProductPage(direction: Direction, pointerY: number, oldScene: HTMLCanvasElement | null, main: HTMLElement): Promise<"webgl" | "dom" | "unavailable"> {
  const next = cloneScene(main);
  if (!next) return "unavailable";
  next.scene.classList.add("product-liquid-next");
  next.scene.style.visibility = "hidden";
  mountScene(next);

  const canvas = getLiquidCanvas();
  canvas.className = "product-liquid-webgl";
  canvas.setAttribute("aria-hidden", "true");
  let renderer: ReturnType<typeof createLiquidRenderer> = null;
  try {
    const captureStart = performance.now();
    const newScene = oldScene ? captureProductScene(main) : null;
    liquidTrace("scene.new", { captured: !!newScene, elapsedMs: Math.round(performance.now() - captureStart) });
    if (oldScene && newScene && oldScene.width === newScene.width && oldScene.height === newScene.height) {
      if (canvas.width !== newScene.width) canvas.width = newScene.width;
      if (canvas.height !== newScene.height) canvas.height = newScene.height;
      try {
        renderer = createLiquidRenderer(canvas, oldScene, newScene, direction, pointerY);
      } catch (error) {
        liquidTrace("webgl.setup-error", { error: traceError(error) });
        renderer = null;
      }
    }
    liquidTrace("animation.start", { renderer: renderer ? "webgl" : "dom", sameSize: !!oldScene && !!newScene && oldScene.width === newScene.width && oldScene.height === newScene.height });
    if (renderer) document.body.append(canvas);

    const width = window.innerWidth;
    const height = window.innerHeight;
    const sign = direction === "right" ? 1 : -1;
    const render = (progress: number, t: number) => {
      const speed = 1.8 * Math.sin(Math.PI * t);
      const v = Math.min(1, Math.min(progress, 1 - progress) / 0.18);
      const amount = v * v * (3 - 2 * v);
      const points: [number, number][] = [];
      for (let i = 0; i <= 32; i++) {
        const y = i / 32;
        const bow = Math.exp(-Math.pow((y - pointerY) * 3.45, 2));
        const edge = 1.125 - 1.25 * progress + amount * (
          0.017 * Math.cos(y * Math.PI * 2 - 0.45) + 0.035 * speed - 0.185 * Math.tanh(speed * 0.62) * bow
        );
        const x = (direction === "right" ? edge : 1 - edge) * width;
        points.push([Math.max(0, Math.min(width, x)), y * height]);
      }
      const coordinates = points.map(([x, y]) => x + "px " + y + "px");
      next.scene.style.clipPath = direction === "right"
        ? "polygon(" + coordinates.join(", ") + ", 100% 100%, 100% 0)"
        : "polygon(0 0, 0 100%, " + [...coordinates].reverse().join(", ") + ")";
      next.content.style.transform = "translateX(" + sign * width * (1 - progress) + "px)";
      if (renderer) {
        renderer.draw(progress, speed);
        const radius = width * 0.085 * amount;
        const left = points.map(([x, y]) => Math.max(0, x - radius) + "px " + y + "px");
        const right = points.map(([x, y]) => Math.min(width, x + radius) + "px " + y + "px").reverse();
        canvas.style.clipPath = "polygon(" + [...left, ...right].join(", ") + ")";
      }
    };

    render(0, 0);
    next.scene.style.visibility = "visible";
    await new Promise<void>((resolve, reject) => {
      let start: number | undefined;
      let previous: number | undefined;
      let frames = 0;
      let longestFrame = 0;
      const tick = (now: number) => {
        start ??= now;
        if (previous !== undefined) longestFrame = Math.max(longestFrame, now - previous);
        previous = now;
        frames++;
        const t = Math.min(1, (now - start) / 650);
        try {
          render(t * t * (3 - 2 * t), t);
        } catch (error) {
          reject(error);
          return;
        }
        if (t < 1) requestAnimationFrame(tick);
        else {
          liquidTrace("animation.frames", { frames, longestFrameMs: Math.round(longestFrame), durationMs: Math.round(now - start) });
          resolve();
        }
      };
      requestAnimationFrame(tick);
    });
    return renderer ? "webgl" : "dom";
  } finally {
    renderer?.dispose();
    canvas.remove();
    next.scene.remove();
  }
}
