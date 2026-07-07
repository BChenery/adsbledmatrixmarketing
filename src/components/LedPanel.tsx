"use client";

import { useEffect, useRef } from "react";

type Aircraft = {
  cs: string;
  dest: string;
  reg: string;
  type: string;
  alt: number;
  spd: number;
  hdg: number;
  dist: number;
  vs: number;
};

export default function LedPanel() {
  const ledRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const ledCanvas = ledRef.current;
    const glowCanvas = glowRef.current;

    if (!ledCanvas || !glowCanvas) {
      return undefined;
    }

    const maybeParentElement = ledCanvas.parentElement;

    if (!maybeParentElement) {
      return undefined;
    }

    const ledElement: HTMLCanvasElement = ledCanvas;
    const glowElement: HTMLCanvasElement = glowCanvas;
    const parentElement: HTMLElement = maybeParentElement;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const PW = 256;
    const PH = 128;
    const off = document.createElement("canvas");
    off.width = PW;
    off.height = PH;
    const offscreenContext = off.getContext("2d");

    if (!offscreenContext) {
      return undefined;
    }

    const octx: CanvasRenderingContext2D = offscreenContext;

    const CYAN = "#35e0ff";
    const AMBER = "#ffb02e";
    const WHITE = "#e8eef4";
    const DIMW = "#9fb0bc";

    const fleet: Aircraft[] = [
      { cs: "QFA435", dest: "MEL", reg: "VH-VXK", type: "B738", alt: 11600, spd: 447, hdg: 212, dist: 18.4, vs: -1 },
      { cs: "JST515", dest: "OOL", reg: "VH-VGF", type: "A320", alt: 9800, spd: 415, hdg: 15, dist: 7.2, vs: 0 },
      { cs: "UAE414", dest: "DXB", reg: "A6-EOG", type: "A388", alt: 3400, spd: 285, hdg: 291, dist: 4.8, vs: 1 },
      { cs: "RXA6712", dest: "ABX", reg: "VH-ZLW", type: "SF34", alt: 5100, spd: 240, hdg: 195, dist: 12.1, vs: -1 },
    ];

    let cur = 0;
    let ctx: CanvasRenderingContext2D | null = null;
    let gctx: CanvasRenderingContext2D | null = null;
    let maskPattern: CanvasPattern | null = null;
    let width = 0;
    let height = 0;
    let resizeTimeout: number | null = null;
    let tickInterval: number | null = null;
    let sweepInterval: number | null = null;
    let powerTimeout: number | null = null;
    let animationFrame: number | null = null;
    let active = true;

    function hdgName(h: number) {
      const n = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
      return n[Math.round((h % 360) / 45) % 8];
    }

    function drawReadout(a: Aircraft) {
      octx.fillStyle = "#000";
      octx.fillRect(0, 0, PW, PH);
      octx.textBaseline = "alphabetic";
      octx.fillStyle = CYAN;
      octx.font = "700 30px Verdana,sans-serif";
      octx.textAlign = "left";
      octx.fillText(a.cs, 8, 34);
      octx.fillStyle = AMBER;
      octx.font = "700 24px Verdana,sans-serif";
      octx.textAlign = "right";
      octx.fillText(a.dest, PW - 8, 32);
      octx.fillStyle = DIMW;
      octx.font = "600 13px Verdana,sans-serif";
      octx.textAlign = "left";
      octx.fillText(`${a.reg} · ${a.type}`, 8, 56);
      octx.font = "700 13px Verdana,sans-serif";
      let x = 8;
      [
        ["ALT", String(a.alt)],
        ["SPD", String(a.spd)],
        ["HDG", hdgName(a.hdg)],
      ].forEach((p) => {
        octx.fillStyle = CYAN;
        octx.fillText(`${p[0]}:`, x, 82);
        x += octx.measureText(`${p[0]}:`).width + 5;
        octx.fillStyle = WHITE;
        octx.fillText(p[1], x, 82);
        x += octx.measureText(p[1]).width + 14;
      });
      octx.fillStyle = AMBER;
      octx.font = "700 18px Verdana,sans-serif";
      octx.fillText(`${a.dist.toFixed(1)} km`, 8, 110);
      octx.fillStyle = WHITE;
      octx.font = "600 12px Verdana,sans-serif";
      octx.textAlign = "right";
      octx.fillText(`${a.vs > 0 ? "▲ " : a.vs < 0 ? "▼ " : "■ "}${Math.abs(a.vs * 1200)}`, PW - 8, 110);
      octx.fillStyle = "#10333d";
      octx.fillRect(0, PH - 6, PW, 6);
      const fill = Math.max(0.06, Math.min(1, 1 - a.dist / 40));
      octx.fillStyle = CYAN;
      octx.fillRect(0, PH - 6, PW * fill, 6);
      octx.textAlign = "left";
    }

    function rebuild() {
      const rect = parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cell = Math.max(2, Math.round((rect.width * dpr) / PW));
      width = PW * cell;
      height = PH * cell;
      [ledElement, glowElement].forEach((canvas) => {
        canvas.width = width;
        canvas.height = height;
      });
      ctx = ledElement.getContext("2d");
      gctx = glowElement.getContext("2d");
      const tile = document.createElement("canvas");
      tile.width = cell;
      tile.height = cell;
      const tctx = tile.getContext("2d");

      if (!ctx || !gctx || !tctx) {
        return;
      }

      tctx.fillStyle = "#04060a";
      tctx.fillRect(0, 0, cell, cell);
      tctx.globalCompositeOperation = "destination-out";
      tctx.beginPath();
      tctx.arc(cell / 2, cell / 2, cell * 0.4, 0, Math.PI * 2);
      tctx.fill();
      maskPattern = ctx.createPattern(tile, "repeat");
    }

    function blit() {
      if (!ctx || !gctx || !maskPattern) {
        return;
      }

      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(off, 0, 0, PW, PH, 0, 0, width, height);
      ctx.fillStyle = maskPattern;
      ctx.fillRect(0, 0, width, height);
      gctx.imageSmoothingEnabled = false;
      gctx.clearRect(0, 0, width, height);
      gctx.drawImage(off, 0, 0, PW, PH, 0, 0, width, height);
    }

    function tick() {
      const a = fleet[cur];
      a.dist = Math.max(1.2, a.dist + (Math.random() - 0.55) * 0.4);
      a.alt = Math.max(400, a.alt + a.vs * Math.round(20 + Math.random() * 30));
      a.spd = Math.max(140, a.spd + Math.round((Math.random() - 0.5) * 6));
      drawReadout(a);
      blit();
    }

    function sweep(next: number, done: () => void) {
      const t0 = performance.now();
      const DUR = 620;
      drawReadout(fleet[next]);

      function frame(now: number) {
        if (!active || !ctx) {
          return;
        }

        const p = Math.min(1, (now - t0) / DUR);
        blit();
        const edge = p * width;
        ctx.fillStyle = "rgba(4,6,10,.94)";
        ctx.fillRect(edge, 0, width - edge, height);
        ctx.fillStyle = CYAN;
        ctx.globalAlpha = 0.9;
        ctx.fillRect(edge - 2, 0, 3, height);
        ctx.globalAlpha = 1;

        if (p < 1) {
          animationFrame = window.requestAnimationFrame(frame);
        } else {
          done();
        }
      }

      frame(t0);
    }

    function powerOn(done: () => void) {
      const cols = ["#e8312a", "#2ade4b", "#2a6de8"];
      let i = 0;

      function flash() {
        if (!active) {
          return;
        }

        if (i < cols.length) {
          octx.fillStyle = cols[i];
          octx.fillRect(0, 0, PW, PH);
          blit();
          i += 1;
          powerTimeout = window.setTimeout(flash, 200);
        } else {
          done();
        }
      }

      flash();
    }

    function handleResize() {
      if (resizeTimeout !== null) {
        window.clearTimeout(resizeTimeout);
      }

      resizeTimeout = window.setTimeout(() => {
        rebuild();
        drawReadout(fleet[cur]);
        blit();
      }, 150);
    }

    rebuild();
    window.addEventListener("resize", handleResize);

    if (reduced) {
      drawReadout(fleet[0]);
      blit();
    } else {
      powerOn(() => {
        drawReadout(fleet[cur]);
        blit();
        tickInterval = window.setInterval(tick, 1200);
        sweepInterval = window.setInterval(() => {
          const next = (cur + 1) % fleet.length;
          sweep(next, () => {
            cur = next;
          });
        }, 9000);
      });
    }

    return () => {
      active = false;
      window.removeEventListener("resize", handleResize);

      if (resizeTimeout !== null) {
        window.clearTimeout(resizeTimeout);
      }

      if (tickInterval !== null) {
        window.clearInterval(tickInterval);
      }

      if (sweepInterval !== null) {
        window.clearInterval(sweepInterval);
      }

      if (powerTimeout !== null) {
        window.clearTimeout(powerTimeout);
      }

      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  return (
    <div className="device">
      <div className="bezel">
        <div className="screen">
          <canvas id="led-glow" ref={glowRef} width="1024" height="512" aria-hidden="true" />
          <canvas
            id="led"
            ref={ledRef}
            width="1024"
            height="512"
            role="img"
            aria-label="Simulated LED matrix showing the nearest aircraft: callsign, route, altitude, speed, heading and distance"
          />
        </div>
        <div className="bezel-foot">
          <span className="pwr">
            <i />
            RX 1090
          </span>
          <span className="plate">256 &times; 128 RGB &middot; ADS-B DISPLAY</span>
        </div>
      </div>
      <p className="device-cap">
        &#9656; <b>Live simulation</b> — this is the display logic running in your browser, not
        a video. Product photos incoming.
      </p>
    </div>
  );
}
