// Capture the visible product page into an origin-clean texture for LiquidDrag.
export async function captureProductScene(main = document.querySelector<HTMLElement>("main#main-content.product-detail-page")): Promise<HTMLCanvasElement | null> {
  if (!main) return null;
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  const rect = main.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(2400000 / (viewportWidth * viewportHeight)));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(viewportWidth * dpr);
  canvas.height = Math.round(viewportHeight * dpr);
  const context = canvas.getContext("2d");
  if (!context) return null;

  const clone = main.cloneNode(true) as HTMLElement;
  const originals = [main, ...main.querySelectorAll<HTMLElement | SVGElement>("*")];
  const copies = [clone, ...clone.querySelectorAll<HTMLElement | SVGElement>("*")];
  const images: Promise<void>[] = [];
  for (let i = 0; i < originals.length; i++) {
    const original = originals[i];
    const copy = copies[i];
    const style = getComputedStyle(original);
    for (const property of style) copy.style.setProperty(property, style.getPropertyValue(property));
    copy.style.animation = "none";
    copy.style.transition = "none";
    if (style.position === "sticky") {
      copy.style.position = "relative";
      copy.style.top = "auto";
      copy.style.insetBlockStart = "auto";
    }
    if (original instanceof HTMLImageElement && copy instanceof HTMLImageElement) {
      const source = original.currentSrc || original.src;
      copy.removeAttribute("srcset");
      copy.removeAttribute("sizes");
      images.push((async () => {
        const response = await fetch(source);
        if (!response.ok) throw new Error("Image unavailable");
        const blob = await response.blob();
        copy.src = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        });
      })());
    }
  }
  clone.querySelectorAll("script, .product-edge-navigation, .product-liquid-filters").forEach((node) => node.remove());
  clone.style.setProperty("position", "relative", "important");
  for (const property of ["inset", "inset-inline", "inset-block", "left", "right", "top", "bottom"]) {
    clone.style.removeProperty(property);
  }
  clone.style.setProperty("width", `${rect.width}px`, "important");
  clone.style.setProperty("margin", "0", "important");
  clone.style.setProperty("box-sizing", "border-box", "important");
  try {
    await Promise.all(images);
    const markup = new XMLSerializer().serializeToString(clone);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${viewportWidth}" height="${viewportHeight}"><foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml" style="position:relative;width:${viewportWidth}px;height:${viewportHeight}px;overflow:hidden"><div style="position:absolute;left:${rect.left}px;top:${rect.top}px;width:${rect.width}px">${markup}</div></div></foreignObject></svg>`;
    const image = new Image();
    image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    await image.decode();
    context.fillStyle = getComputedStyle(document.body).backgroundColor === "rgba(0, 0, 0, 0)" ? "#fff" : getComputedStyle(document.body).backgroundColor;
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    // Check that the browser permits this texture to be uploaded to WebGL.
    context.getImageData(0, 0, 1, 1);
    return canvas;
  } catch {
    return null;
  }
}
