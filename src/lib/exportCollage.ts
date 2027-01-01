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
  ctx.fillStyle = "#FCE3EC";
  ctx.strokeStyle = "#E295B2";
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

  // 1. Sculpted buttercream wooden corkboard frame + sunlit cream-cork surface
  const framePad = options.layout === "phone" ? 42 : 58;
  const woodGrad = ctx.createLinearGradient(0, 0, width, height);
  woodGrad.addColorStop(0, "#FFFCF0");
  woodGrad.addColorStop(0.32, "#FBF3D9");
  woodGrad.addColorStop(0.6, "#F1E5C0");
  woodGrad.addColorStop(1, "#E7D9B0");
  ctx.fillStyle = woodGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle cornflower-blue outer hairline accent
  ctx.strokeStyle = "rgba(78, 111, 168, 0.35)";
  ctx.lineWidth = 6;
  ctx.strokeRect(10, 10, width - 20, height - 20);

  // Recessed cork inner rectangle
  const corkX = framePad;
  const corkY = framePad;
  const corkW = width - framePad * 2;
  const corkH = height - framePad * 2;

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(corkX, corkY, corkW, corkH, 16);
  ctx.clip();

  const corkImg = await loadImage("/textures/cork-surface.webp");
  if (corkImg) {
    const pattern = ctx.createPattern(corkImg, "repeat");
    if (pattern) {
      ctx.fillStyle = pattern;
      ctx.fillRect(corkX, corkY, corkW, corkH);
    }
  } else {
    ctx.fillStyle = "#E6D8BD";
    ctx.fillRect(corkX, corkY, corkW, corkH);
  }

  // Soft sunlit buttercream & powder-blue wash over the corkboard
  const g1 = ctx.createRadialGradient(width * 0.2, height * 0.08, 20, width * 0.2, height * 0.08, width * 0.68);
  g1.addColorStop(0, "rgba(254, 250, 232, 0.54)");
  g1.addColorStop(1, "rgba(254, 250, 232, 0)");
  ctx.fillStyle = g1;
  ctx.fillRect(corkX, corkY, corkW, corkH);

  const g2 = ctx.createRadialGradient(width * 0.85, height * 0.2, 20, width * 0.85, height * 0.2, width * 0.58);
  g2.addColorStop(0, "rgba(220, 233, 247, 0.34)");
  g2.addColorStop(1, "rgba(220, 233, 247, 0)");
  ctx.fillStyle = g2;
  ctx.fillRect(corkX, corkY, corkW, corkH);

  // Recessed inner frame vignette shadow
  ctx.strokeStyle = "rgba(56, 76, 108, 0.24)";
  ctx.lineWidth = 22;
  ctx.strokeRect(corkX, corkY, corkW, corkH);
  ctx.restore();

  // Crisp cornflower-blue bevel trim around cork opening
  ctx.strokeStyle = "rgba(78, 111, 168, 0.42)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(corkX, corkY, corkW, corkH, 16);
  ctx.stroke();

  // 2. Pinned Buttercream Stationery Header Card
  let startY = corkY + 46;
  if (options.includeHeader) {
    const headerW = Math.min(corkW - 140, options.layout === "phone" ? 1140 : 1260);
    const headerH = 276;
    const hx = (width - headerW) / 2;
    const hy = corkY + 48;

    ctx.save();
    ctx.shadowColor = "rgba(45, 62, 92, 0.24)";
    ctx.shadowBlur = 28;
    ctx.shadowOffsetY = 12;
    ctx.fillStyle = "#FDF8E6";
    ctx.beginPath();
    ctx.roundRect(hx, hy, headerW, headerH, 8);
    ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.strokeStyle = "#C4D7EC";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Two cornflower-blue & blush pushpins holding header card
    const pinColors = ["#6D94BE", "#E69CB5"];
    [hx + 46, hx + headerW - 46].forEach((px, idx) => {
      ctx.fillStyle = "rgba(38,56,86,0.32)";
      ctx.beginPath();
      ctx.arc(px + 5, hy + 26, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pinColors[idx];
      ctx.beginPath();
      ctx.arc(px, hy + 22, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FFFDF5";
      ctx.beginPath();
      ctx.arc(px - 3, hy + 19, 4, 0, Math.PI * 2);
      ctx.fill();
    });

    drawSatinBow(ctx, width / 2, hy + 38, options.layout === "phone" ? 0.85 : 1.0);

    ctx.textAlign = "center";
    ctx.fillStyle = "#5A82B5";
    ctx.font = `500 ${options.layout === "phone" ? 20 : 22}px "DM Sans", sans-serif`;
    ctx.fillText("CONSISTENCY IS MORE IMPORTANT THAN PERFECTION", width / 2, hy + 104);

    ctx.fillStyle = "#2F4B78";
    const titleSize = options.layout === "phone" ? 96 : 112;
    ctx.font = `italic 500 ${titleSize}px "Cormorant Garamond", Georgia, serif`;
    ctx.fillText(options.title || "Becoming Her", width / 2, hy + 196);

    ctx.fillStyle = "#4D6C9B";
    ctx.font = `italic 400 ${options.layout === "phone" ? 28 : 32}px "Cormorant Garamond", Georgia, serif`;
    ctx.fillText(
      options.subtitle || "Everything I dream of is already on its way to me.",
      width / 2,
      hy + 244
    );

    drawSparkle(ctx, width / 2 - 320, hy + 152, 14, "#E69CB5");
    drawSparkle(ctx, width / 2 + 320, hy + 152, 14, "#6D94BE");
    ctx.restore();

    startY = hy + headerH + 46;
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

  // 4. Organic masonry placement inside corkboard bounds
  const padX = corkX + (options.layout === "phone" ? 44 : 58);
  const gap = options.layout === "phone" ? 28 : 34;
  const colW = (width - padX * 2 - gap * (cols - 1)) / cols;
  const colY = Array.from({ length: cols }, (_, idx) => startY + (idx % 2 === 1 ? 24 : 0));
  const maxY = height - framePad - 82;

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

      // Polaroid handwritten caption in denim-blue ink
      if (item.frame === "polaroid" && item.caption) {
        ctx.fillStyle = "#355589";
        ctx.textAlign = "center";
        ctx.font = `500 24px "Caveat", cursive`;
        const cap = item.caption.length > 34 ? item.caption.slice(0, 33) + "…" : item.caption;
        ctx.fillText(cap, 0, cardH / 2 - 22);
      }

      // Washi tape or 3D Pushpin fastener
      if (item.tape && item.tape !== "none") {
        ctx.save();
        ctx.translate(0, -cardH / 2 - 2);
        ctx.rotate(-0.04);
        ctx.fillStyle =
          item.tape === "champagne"
            ? "rgba(234, 216, 192, 0.84)"
            : item.tape === "rose"
              ? "rgba(201, 143, 159, 0.5)"
              : "rgba(248, 220, 227, 0.86)";
        ctx.fillRect(-52, -12, 104, 24);
        ctx.restore();
      } else {
        ctx.fillStyle = "rgba(56, 36, 26, 0.35)";
        ctx.beginPath();
        ctx.arc(5, -cardH / 2 + 12, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#F5ECE8";
        ctx.strokeStyle = "#B89385";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(0, -cardH / 2 + 7, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#FFFEFC";
        ctx.beginPath();
        ctx.arc(-4, -cardH / 2 + 3, 4, 0, Math.PI * 2);
        ctx.fill();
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
          ? "#FCE3EC"
          : note.paper === "champagne-card"
            ? "#E7F0FA"
            : "#FDF8E6";
      ctx.beginPath();
      ctx.roundRect(-colW / 2, -cardH / 2, colW, cardH, 6);
      ctx.fill();
      ctx.shadowColor = "transparent";

      ctx.strokeStyle = "rgba(109, 148, 190, 0.35)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = "#355589";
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

  // 5. Delicate Signature on Bottom Buttercream Frame
  ctx.textAlign = "center";
  ctx.fillStyle = "#3D5D8F";
  ctx.font = `italic 500 24px "Cormorant Garamond", Georgia, serif`;
  ctx.fillText("♡  Becoming Her  ·  Consistency Over Perfection  ♡", width / 2, height - framePad / 2 + 8);

  return canvas.toDataURL("image/png");
}
