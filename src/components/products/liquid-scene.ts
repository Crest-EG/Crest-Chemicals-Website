import { liquidTrace, traceError } from "./liquid-trace";

// Paint only the visible part of the page. No network requests or SVG decoding
// are needed to prepare the small WebGL distortion band.
export function captureProductScene(main = document.querySelector<HTMLElement>("main#main-content.product-detail-page")): HTMLCanvasElement | null {
  if (!main) return null;
  const width = window.innerWidth;
  const height = window.innerHeight;
  const ratio = Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(1500000 / (width * height)));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.scale(ratio, ratio);
  ctx.fillStyle = getComputedStyle(document.body).backgroundColor || "#fff";
  ctx.fillRect(0, 0, width, height);

  const visible = (rect: DOMRect) =>
    rect.width > 0 && rect.height > 0 && rect.right > 0 && rect.left < width && rect.bottom > 0 && rect.top < height;
  const range = document.createRange();

  function roundedRect(x: number, y: number, w: number, h: number, r: number) {
    ctx!.beginPath();
    ctx!.moveTo(x + r, y);
    ctx!.lineTo(x + w - r, y);
    ctx!.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx!.lineTo(x + w, y + h - r);
    ctx!.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx!.lineTo(x + r, y + h);
    ctx!.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx!.lineTo(x, y + r);
    ctx!.quadraticCurveTo(x, y, x + r, y);
    ctx!.closePath();
  }

  function paintText(node: Text, style: CSSStyleDeclaration) {
    const text = node.data;
    if (!text.trim()) return;
    ctx!.font = style.fontStyle + " " + style.fontWeight + " " + style.fontSize + " " + style.fontFamily;
    ctx!.fillStyle = style.color;
    ctx!.textBaseline = "alphabetic";
    ctx!.direction = style.direction === "rtl" ? "rtl" : "ltr";
    ctx!.textAlign = ctx!.direction === "rtl" ? "right" : "left";
    const draw = (start: number, end: number) => {
      range.setStart(node, start);
      range.setEnd(node, end);
      const rect = range.getBoundingClientRect();
      if (!visible(rect)) return;
      const value = text.slice(start, end);
      const metrics = ctx!.measureText(value);
      const ascent = metrics.fontBoundingBoxAscent || parseFloat(style.fontSize) * 0.8;
      const descent = metrics.fontBoundingBoxDescent || parseFloat(style.fontSize) * 0.2;
      const baseline = rect.top + (rect.height - ascent - descent) / 2 + ascent;
      ctx!.fillText(value, ctx!.direction === "rtl" ? rect.right : rect.left, baseline);
    };
    range.selectNodeContents(node);
    if (range.getClientRects().length <= 1) {
      draw(0, text.length);
    } else {
      // Measure words in their actual line boxes, including RTL text.
      const words = /\S+/g;
      let match: RegExpExecArray | null;
      while ((match = words.exec(text))) draw(match.index, match.index + match[0].length);
    }
  }

  function paint(element: Element, opacity: number) {
    if (!(element instanceof HTMLElement) || element.matches(".product-edge-navigation, script, style")) return;
    const rect = element.getBoundingClientRect();
    const style = getComputedStyle(element);
    if (style.display === "none" || style.visibility === "hidden") return;
    const alpha = opacity * Number(style.opacity || 1);
    if (alpha <= 0) return;
    // Children of display:contents and sticky elements can be visible outside
    // their parent's box, so only prune ordinary offscreen blocks.
    if (!visible(rect) && style.display !== "contents" && style.position !== "sticky") return;
    ctx!.save();
    ctx!.globalAlpha = alpha;
    if (visible(rect)) {
      const radius = Math.min(parseFloat(style.borderTopLeftRadius) || 0, rect.width / 2, rect.height / 2);
      if (style.backgroundColor !== "rgba(0, 0, 0, 0)" && style.backgroundColor !== "transparent") {
        ctx!.fillStyle = style.backgroundColor;
        roundedRect(rect.left, rect.top, rect.width, rect.height, radius);
        ctx!.fill();
      }
      const border = parseFloat(style.borderTopWidth);
      if (border > 0 && style.borderTopStyle !== "none") {
        ctx!.strokeStyle = style.borderTopColor;
        ctx!.lineWidth = border;
        roundedRect(rect.left + border / 2, rect.top + border / 2, Math.max(0, rect.width - border), Math.max(0, rect.height - border), radius);
        ctx!.stroke();
      }
      if (element instanceof HTMLImageElement) {
        const source = element.currentSrc || element.src;
        let local = false;
        try {
          const url = new URL(source, location.href);
          local = url.origin === location.origin || url.protocol === "data:" || url.protocol === "blob:";
        } catch {}
        if (local && element.complete && element.naturalWidth) {
          const scale = style.objectFit === "cover"
            ? Math.max(rect.width / element.naturalWidth, rect.height / element.naturalHeight)
            : Math.min(rect.width / element.naturalWidth, rect.height / element.naturalHeight);
          const w = element.naturalWidth * scale;
          const h = element.naturalHeight * scale;
          try { ctx!.drawImage(element, rect.left + (rect.width - w) / 2, rect.top + (rect.height - h) / 2, w, h); } catch {}
        }
      }
    }
    for (const child of element.childNodes) {
      if (child instanceof Text) paintText(child, style);
      else if (child instanceof Element) paint(child, alpha);
    }
    ctx!.restore();
  }

  try {
    paint(main, 1);
    return canvas;
  } catch (error) {
    liquidTrace("scene.capture-error", { error: traceError(error) });
    return null;
  } finally {
    range.detach();
  }
}
