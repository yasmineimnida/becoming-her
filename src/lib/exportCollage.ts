import type { BoardItem, NoteBoardItem, PhotoBoardItem } from "@/types/vision";

export type ExportLayout = "poster" | "desktop" | "phone";

export interface ExportOptions {
  layout: ExportLayout;
  includeHeader: boolean;
  title?: string;
  subtitle?: string;
}

const DIMENSIONS: Record<
  ExportLayout,
  { width: number; height: number; cols: number; label: string }
> = {
  poster: { width: 2000, height: 2800, cols: 4, label: "Scrapbook Poster (2:3)" },
  desktop: { width: 2560, height: 1600, cols: 6, label: "Desktop Wallpaper (16:10)" },
  phone: { width: 1440, height: 2960, cols: 3, label: "Phone Wallpaper (9:18.5)" },
};

export const EXPORT_PRESETS = DIMENSIONS;

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 4
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
      if (lines.length >= maxLines - 1) break;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines.slice(0, maxLines);
}

function drawSatinBow(ctx: CanvasRenderingContext2D, cx: number, cy: number, scale = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  // Tails
  ctx.fillStyle = "#ECC3D0";
  ctx.strokeStyle = "#C98F9F";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-4, 4);
  ctx.quadraticCurveTo(-16, 22, -30, 38);
  ctx.lineTo(-20, 35);
  ctx.lineTo(-15, 42);
  ctx.quadraticCurveTo(-8, 25, 0, 8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(4, 4);
  ctx.quadraticCurveTo(16, 22, 30, 38);
  ctx.lineTo(20, 35);
  ctx.lineTo(15, 42);
  ctx.quadraticCurveTo(8, 25, 0, 8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Left loop
  ctx.fillStyle = "#F8DCE3";
  ctx.beginPath();
  ctx.moveTo(-3, 0);
  ctx.bezierCurveTo(-18, -22, -48, -24, -50, -4);
  ctx.bezierCurveTo(-52, 14, -22, 18, -4, 5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Right loop
  ctx.beginPath();
  ctx.moveTo(3, 0);
  ctx.bezierCurveTo(18, -22, 48, -24, 50, -4);
  ctx.bezierCurveTo(52, 14, 22, 18, 4, 5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Center knot
  ctx.fillStyle = "#E8B9C7";
  ctx.beginPath();
  ctx.roundRect(-8, -7, 16, 15, 7);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

function drawSparkle(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color: string) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.quadraticCurveTo(r * 0.14, -r * 0.14, r, 0);
  ctx.quadraticCurveTo(r * 0.14, r * 0.14, 0, r);
  ctx.quadraticCurveTo(-r * 0.14, r * 0.14, -r, 0);
  ctx.quadraticCurveTo(-r * 0.14, -r * 0.14, 0, -r);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export async function renderVisionCollage(
  items: BoardItem[],
  options: ExportOptions
): Promise<string> {
  const { width, height, cols } = DIMENSIONS[options.layout];
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D unavailable");

  // Wait for loaded web fonts if supported
  if (typeof document !== "undefined" && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // continue gracefully
    }
  }

  // 1. Cream paper base + soft blush & champagne ambient glows
  ctx.fillStyle = "#FFF9F5";
  ctx.fillRect(0, 0, width, height);

  const g1 = ctx.createRadialGradient(width * 0.16, height * 0.08, 20, width * 0.16, height * 0.08, width * 0.65);
  g1.addColorStop(0, "rgba(248, 220, 227, 0.58)");
  g1.addColorStop(1, "rgba(255, 249, 245, 0)");
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, width, height);

  const g2 = ctx.createRadialGradient(width * 0.85, height * 0.18, 20, width * 0.85, height * 0.18, width * 0.55);
  g2.addColorStop(0, "rgba(234, 216, 192, 0.48)");
  g2.addColorStop(1, "rgba(255, 249, 245, 0)");
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, width, height);

  const g3 = ctx.createRadialGradient(width * 0.5, height * 0.86, 20, width * 0.5, height * 0.86, width * 0.7);
  g3.addColorStop(0, "rgba(252, 238, 242, 0.72)");
  g3.addColorStop(1, "rgba(255, 249, 245, 0)");
  ctx.fillStyle = g3;
  ctx.fillRect(0, 0, width, height);

  // Subtle decorative border frame
  ctx.strokeStyle = "rgba(201, 143, 159, 0.25)";
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 36, width - 72, height - 72);

  // 2. Editorial Header
  let startY = 86;
  if (options.includeHeader) {
    drawSatinBow(ctx, width / 2, 114, options.layout === "phone" ? 0.95 : 1.15);

    ctx.textAlign = "center";
    ctx.fillStyle = "#C98F9F";
    ctx.font = `500 ${options.layout === "phone" ? 22 : 24}px "DM Sans", sans-serif`;
    ctx.fillText("MY DREAM LIFE VISION BOARD", width / 2, 192);

    ctx.fillStyle = "#503C3C";
    const titleSize = options.layout === "phone" ? 104 : 122;
    ctx.font = `italic 500 ${titleSize}px "Cormorant Garamond", Georgia, serif`;
    ctx.fillText(options.title || "Becoming Her", width / 2, 294);

    ctx.fillStyle = "#7D6262";
    ctx.font = `italic 400 ${options.layout === "phone" ? 30 : 34}px "Cormorant Garamond", Georgia, serif`;
    ctx.fillText(
      options.subtitle || "Everything I dream of is already on its way to me.",
      width / 2,
      348
    );

    drawSparkle(ctx, width / 2 - 340, 242, 14, "#C98F9F");
    drawSparkle(ctx, width / 2 + 340, 242, 14, "#EAD8C0");
    drawSparkle(ctx, width / 2 - 260, 175, 9, "#E3B3C1");
    drawSparkle(ctx, width / 2 + 275, 180, 10, "#C98F9F");

    startY = 408;
  }

  // 3. Preload images
  const photoItems = items.filter((it): it is PhotoBoardItem => it.type === "photo");
  const loadedMap = new Map<string, HTMLImageElement>();
  await Promise.all(
    photoItems.slice(0, 30).map(async (item) => {
      const img = await loadImage(item.src);
      if (img) loadedMap.set(item.id, img);
    })
  );

  // 4. Organic masonry placement
  const padX = options.layout === "phone" ? 64 : 84;
  const gap = options.layout === "phone" ? 30 : 36;
  const colW = (width - padX * 2 - gap * (cols - 1)) / cols;
  const colY = Array.from({ length: cols }, (_, idx) => startY + (idx % 2 === 1 ? 26 : 0));
  const maxY = height - 104;

  const selected = items.slice(0, options.layout === "desktop" ? 24 : 22);

  for (const item of selected) {
    // Pick shortest column
    let shortest = 0;
    for (let c = 1; c < cols; c++) {
      if (colY[c] < colY[shortest]) shortest = c;
    }

    const x = padX + shortest * (colW + gap);
    const y = colY[shortest];
    if (y > maxY - 220) continue;

    if (item.type === "photo") {
      const img = loadedMap.get(item.id);
      if (!img) continue;
      const ratio = Math.min(1.42, Math.max(0.72, img.naturalHeight / img.naturalWidth));
      const framePad = item.frame === "polaroid" ? 18 : 10;
      const bottomPad = item.frame === "polaroid" ? 66 : 12;
      const imgW = colW - framePad * 2;
      const imgH = Math.min(imgW * ratio, maxY - y - bottomPad - framePad);
      if (imgH < 130) continue;

      const cardH = imgH + framePad + bottomPad;
      const cx = x + colW / 2;
      const cy = y + cardH / 2;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(((item.tilt || 0) * Math.PI) / 180);

      // Warm shadow
      ctx.shadowColor = "rgba(80, 60, 60, 0.16)";
      ctx.shadowBlur = 24;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 10;

      // Paper mat
      ctx.fillStyle = item.frame === "torn" ? "#FFFDF9" : "#FFFEFC";
      ctx.beginPath();
      ctx.roundRect(-colW / 2, -cardH / 2, colW, cardH, item.frame === "editorial" ? 8 : 4);
      ctx.fill();

      // Clear shadow for inner photo
      ctx.shadowColor = "transparent";
      ctx.drawImage(img, -colW / 2 + framePad, -cardH / 2 + framePad, imgW, imgH);

      // Subtle inner border
      ctx.strokeStyle = "rgba(80, 60, 60, 0.08)";
      ctx.lineWidth = 1;
      ctx.strokeRect(-colW / 2 + framePad, -cardH / 2 + framePad, imgW, imgH);

      // Polaroid handwritten caption
      if (item.frame === "polaroid" && item.caption) {
        ctx.fillStyle = "#5A4444";
        ctx.textAlign = "center";
        ctx.font = `500 24px "Caveat", cursive`;
        const cap = item.caption.length > 34 ? item.caption.slice(0, 33) + "…" : item.caption;
        ctx.fillText(cap, 0, cardH / 2 - 22);
      }

      // Washi tape strip
      if (item.tape && item.tape !== "none") {
        ctx.save();
        ctx.translate(0, -cardH / 2 - 2);
        ctx.rotate(-0.04);
        ctx.fillStyle =
          item.tape === "champagne"
            ? "rgba(234, 216, 192, 0.8)"
            : item.tape === "rose"
              ? "rgba(201, 143, 159, 0.45)"
              : "rgba(248, 220, 227, 0.82)";
        ctx.fillRect(-52, -12, 104, 24);
        ctx.restore();
      }

      ctx.restore();
      colY[shortest] += cardH + gap;
    } else {
      const note = item as NoteBoardItem;
      const cardH = 230;
      if (y + cardH > maxY) continue;
      const cx = x + colW / 2;
      const cy = y + cardH / 2;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(((note.tilt || 0) * Math.PI) / 180);

      ctx.shadowColor = "rgba(80, 60, 60, 0.13)";
      ctx.shadowBlur = 20;
      ctx.shadowOffsetY = 8;

      ctx.fillStyle =
        note.paper === "blush-sticky"
          ? "#FCEEF2"
          : note.paper === "champagne-card"
            ? "#F6EADA"
            : "#FFFEFC";
      ctx.beginPath();
      ctx.roundRect(-colW / 2, -cardH / 2, colW, cardH, 6);
      ctx.fill();
      ctx.shadowColor = "transparent";

      ctx.strokeStyle = "rgba(201, 143, 159, 0.3)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = "#503C3C";
      ctx.textAlign = "center";
      ctx.font = `600 30px "Caveat", cursive`;
      const lines = wrapLines(ctx, `“${note.text}”`, colW - 44, 4);
      const lineH = 38;
      const startTextY = -((lines.length - 1) * lineH) / 2 + 8;
      lines.forEach((ln, idx) => {
        ctx.fillText(ln, 0, startTextY + idx * lineH);
      });

      // Tiny tape
      ctx.fillStyle = "rgba(248, 220, 227, 0.85)";
      ctx.fillRect(-44, -cardH / 2 - 10, 88, 22);

      ctx.restore();
      colY[shortest] += cardH + gap;
    }
  }

  // 5. Delicate Footer Signature
  ctx.textAlign = "center";
  ctx.fillStyle = "#9A7D7D";
  ctx.font = `italic 400 26px "Cormorant Garamond", Georgia, serif`;
  ctx.fillText("♡  Becoming Her  ·  Curated With Love & Intention  ♡", width / 2, height - 48);

  return canvas.toDataURL("image/png");
}
