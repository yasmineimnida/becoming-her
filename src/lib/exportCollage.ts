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

function drawCutoutStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  fill = "#F5ECBA",
  rotateRad = 0
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rotateRad);
  ctx.shadowColor = "rgba(16, 24, 18, 0.38)";
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 5;
  ctx.fillStyle = fill;
  ctx.beginPath();
  const spikes = 5;
  const innerR = outerR * 0.45;
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / spikes - Math.PI / 2;
    if (i === 0) ctx.moveTo(Math.cos(angle) * r, Math.sin(angle) * r);
    else ctx.lineTo(Math.cos(angle) * r, Math.sin(angle) * r);
  }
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

  if (typeof document !== "undefined" && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // continue gracefully
    }
  }

  // 1. Warm oak wooden corkboard frame + matte sage-olive pinboard canvas
  const framePad = options.layout === "phone" ? 42 : 56;
  const woodGrad = ctx.createLinearGradient(0, 0, width, height);
  woodGrad.addColorStop(0, "#D8BF9B");
  woodGrad.addColorStop(0.35, "#C5A57C");
  woodGrad.addColorStop(0.7, "#B59164");
  woodGrad.addColorStop(1, "#A68256");
  ctx.fillStyle = woodGrad;
  ctx.fillRect(0, 0, width, height);

  const corkX = framePad;
  const corkY = framePad;
  const corkW = width - framePad * 2;
  const corkH = height - framePad * 2;

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(corkX, corkY, corkW, corkH, 16);
  ctx.clip();

  // Deep matte sage-olive collage backdrop
  const sageGrad = ctx.createRadialGradient(
    width * 0.35,
    height * 0.2,
    60,
    width * 0.5,
    height * 0.5,
    Math.max(width, height) * 0.85
  );
  sageGrad.addColorStop(0, "#4F6251");
  sageGrad.addColorStop(0.55, "#465748");
  sageGrad.addColorStop(1, "#374639");
  ctx.fillStyle = sageGrad;
  ctx.fillRect(corkX, corkY, corkW, corkH);

  // Subtle recessed inner vignette
  ctx.strokeStyle = "rgba(18, 26, 19, 0.38)";
  ctx.lineWidth = 26;
  ctx.strokeRect(corkX, corkY, corkW, corkH);
  ctx.restore();

  // Subtle cork rim trim
  ctx.strokeStyle = "rgba(74, 54, 34, 0.55)";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(corkX, corkY, corkW, corkH, 16);
  ctx.stroke();

  // 2. Butter-Yellow Organic Blob Header + Embroidered 2027 Patch
  let startY = corkY + 46;
  if (options.includeHeader) {
    const patchImg = await loadImage("/decor/patch-2027.png");
    const blobW = options.layout === "phone" ? 720 : 840;
    const blobH = 290;
    const cx = width / 2;
    const cy = corkY + 195;

    ctx.save();
    ctx.shadowColor = "rgba(15, 22, 16, 0.42)";
    ctx.shadowBlur = 28;
    ctx.shadowOffsetY = 12;
    ctx.fillStyle = "#EFE088";
    ctx.beginPath();
    ctx.ellipse(cx, cy, blobW / 2, blobH / 2, -0.02, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (patchImg) {
      const pw = options.layout === "phone" ? 330 : 380;
      const ph = pw * (patchImg.naturalHeight / patchImg.naturalWidth);
      ctx.save();
      ctx.shadowColor = "rgba(16, 24, 18, 0.35)";
      ctx.shadowBlur = 14;
      ctx.shadowOffsetY = 6;
      ctx.drawImage(patchImg, cx - pw / 2, cy - blobH / 2 - 14, pw, ph);
      ctx.restore();
    }

    ctx.save();
    ctx.textAlign = "center";
    ctx.fillStyle = "#354638";
    ctx.font = `700 ${options.layout === "phone" ? 74 : 84}px "Patrick Hand", "Caveat", cursive`;
    ctx.fillText("V★S★ON BOARD", cx, cy + 72);

    ctx.fillStyle = "#263328";
    ctx.font = `italic 500 ${options.layout === "phone" ? 28 : 30}px "Cormorant Garamond", Georgia, serif`;
    ctx.fillText(
      `${options.title || "2027 Vision Board"}  ·  ${options.subtitle || "Everything I dream of is on its way"}`,
      cx,
      cy + 116
    );
    ctx.restore();

    drawCutoutStar(ctx, cx - blobW / 2 + 12, cy - 84, 38, "#F7EFB9", -0.25);
    drawCutoutStar(ctx, cx + blobW / 2 - 16, cy + 68, 34, "#F5ECBA", 0.32);

    startY = cy + blobH / 2 + 46;
  }

  // 3. Preload photos
  const photoItems = items.filter((it): it is PhotoBoardItem => it.type === "photo");
  const loadedMap = new Map<string, HTMLImageElement>();
  await Promise.all(
    photoItems.slice(0, 30).map(async (item) => {
      const img = await loadImage(item.src);
      if (img) loadedMap.set(item.id, img);
    })
  );

  // 4. Tight cut-and-paste collage placement
  const padX = corkX + (options.layout === "phone" ? 36 : 48);
  const gap = options.layout === "phone" ? 18 : 22;
  const colW = (width - padX * 2 - gap * (cols - 1)) / cols;
  const colY = Array.from({ length: cols }, (_, idx) => startY + (idx % 2 === 1 ? 18 : 0));
  const maxY = height - framePad - 76;

  const selected = items.slice(0, options.layout === "desktop" ? 26 : 24);

  for (let idx = 0; idx < selected.length; idx++) {
    const item = selected[idx];
    let shortest = 0;
    for (let c = 1; c < cols; c++) {
      if (colY[c] < colY[shortest]) shortest = c;
    }

    const x = padX + shortest * (colW + gap);
    const y = colY[shortest];
    if (y > maxY - 210) continue;

    if (item.type === "photo") {
      const img = loadedMap.get(item.id);
      if (!img) continue;
      const ratio = Math.min(1.38, Math.max(0.7, img.naturalHeight / img.naturalWidth));
      const border = item.frame === "polaroid" ? 10 : 0;
      const imgW = colW - border * 2;
      const imgH = Math.min(imgW * ratio, maxY - y - 58);
      if (imgH < 130) continue;

      const boxH = imgH + border * 2;
      const cx = x + colW / 2;
      const cy = y + boxH / 2;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(((item.tilt || 0) * Math.PI) / 180);

      ctx.shadowColor = "rgba(15, 22, 16, 0.44)";
      ctx.shadowBlur = 22;
      ctx.shadowOffsetY = 10;

      if (border > 0) {
        ctx.fillStyle = "#FAF6EB";
        ctx.fillRect(-colW / 2, -boxH / 2, colW, boxH);
        ctx.shadowColor = "transparent";
      }

      ctx.drawImage(img, -colW / 2 + border, -boxH / 2 + border, imgW, imgH);
      ctx.shadowColor = "transparent";

      if (idx % 5 === 0) {
        drawCutoutStar(ctx, -colW / 2 + 8, -boxH / 2 + 6, 26, "#F5ECBA", -0.2);
      }
      ctx.restore();

      // Butter-yellow handwritten annotation right below the photo on the sage board
      let captionH = 0;
      if (item.caption && idx % 2 === 0) {
        ctx.save();
        ctx.fillStyle = "#EFE088";
        ctx.textAlign = "left";
        ctx.font = `400 26px "Patrick Hand", "Caveat", cursive`;
        const cap = item.caption.length > 34 ? item.caption.slice(0, 33) + "…" : item.caption;
        ctx.fillText(cap, x + 6, y + boxH + 30);
        ctx.restore();
        captionH = 38;
      }

      colY[shortest] += boxH + captionH + gap;
    } else {
      const note = item as NoteBoardItem;
      const cardH = 220;
      if (y + cardH > maxY) continue;
      const cx = x + colW / 2;
      const cy = y + cardH / 2;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(((note.tilt || 0) * Math.PI) / 180);

      ctx.shadowColor = "rgba(15, 22, 16, 0.36)";
      ctx.shadowBlur = 20;
      ctx.shadowOffsetY = 8;

      ctx.fillStyle =
        note.paper === "torn-vellum" || note.paper === "champagne-card"
          ? "#EFE088"
          : note.paper === "blush-sticky"
            ? "#FAF6F2"
            : "#FAF7F0";

      ctx.beginPath();
      if (note.paper === "champagne-card") {
        ctx.ellipse(0, 0, colW / 2, cardH / 2, 0, 0, Math.PI * 2);
      } else {
        ctx.roundRect(-colW / 2, -cardH / 2, colW, cardH, note.paper === "blush-sticky" ? 36 : 4);
      }
      ctx.fill();
      ctx.shadowColor = "transparent";

      if (note.paper === "blush-sticky") {
        ctx.strokeStyle = "#F0C7C2";
        ctx.lineWidth = 6;
        ctx.stroke();
      }

      ctx.fillStyle = note.paper === "blush-sticky" ? "#A86965" : "#243026";
      ctx.textAlign = "center";
      ctx.font = `600 30px "Caveat", cursive`;
      const lines = wrapLines(ctx, note.text, colW - 44, 4);
      const lineH = 38;
      const startTextY = -((lines.length - 1) * lineH) / 2 + 8;
      lines.forEach((ln, li) => {
        ctx.fillText(ln, 0, startTextY + li * lineH);
      });

      ctx.restore();
      colY[shortest] += cardH + gap;
    }
  }

  // 5. Subtle signature on wooden bottom frame
  ctx.textAlign = "center";
  ctx.fillStyle = "#2E2216";
  ctx.font = `italic 600 24px "Cormorant Garamond", Georgia, serif`;
  ctx.fillText("★  2027 Vision Board  ·  Goals Before 2028  ★", width / 2, height - framePad / 2 + 8);

  return canvas.toDataURL("image/png");
}
