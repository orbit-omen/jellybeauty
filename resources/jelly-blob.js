/**
 * JellyBlob — Zero-dependency pointer-reactive 2D Canvas squishy jelly mascot.
 * Reads --jelly, --milk, and --ink directly from CSS variables and respects
 * prefers-reduced-motion as well as [data-motion="still"].
 *
 * Usage:
 *   <canvas data-jelly-blob width="420" height="420"></canvas>
 *   <script src="jelly-blob.js"></script>
 */
(function (global) {
  "use strict";

  class JellyBlob {
    constructor(canvas, options = {}) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.pointsCount = options.points || 20;
      this.maxDroplets = options.maxDroplets || 6;
      this.nodes = [];
      this.droplets = [];
      this.pointer = { x: 0, y: 0, down: false, active: false };
      this.rafId = null;
      this.time = 0;

      this.resize();
      this.initNodes();
      this.bindEvents();
      this.start();
    }

    isStill() {
      const reduced = global.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      const paused = document.documentElement.getAttribute("data-motion") === "still";
      return reduced || paused;
    }

    getColors() {
      const styles = getComputedStyle(document.documentElement);
      return {
        jelly: styles.getPropertyValue("--jelly").trim() || "#ef1f52",
        ink: styles.getPropertyValue("--ink").trim() || "#57061f",
        word: styles.getPropertyValue("--word").trim() || "#fff1f3",
      };
    }

    resize() {
      const rect = this.canvas.getBoundingClientRect();
      const dpr = Math.min(global.devicePixelRatio || 1, 2);
      const w = rect.width || this.canvas.width || 360;
      const h = rect.height || this.canvas.height || 360;
      this.canvas.width = w * dpr;
      this.canvas.height = h * dpr;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.w = w;
      this.h = h;
      this.cx = w / 2;
      this.cy = h / 2;
      this.radius = Math.min(w, h) * 0.28;
    }

    initNodes() {
      this.nodes = [];
      for (let i = 0; i < this.pointsCount; i++) {
        const angle = (i / this.pointsCount) * Math.PI * 2;
        const x = this.cx + Math.cos(angle) * this.radius;
        const y = this.cy + Math.sin(angle) * this.radius;
        this.nodes.push({ angle, x, y, vx: 0, vy: 0 });
      }
    }

    bindEvents() {
      const toLocal = (e) => {
        const r = this.canvas.getBoundingClientRect();
        return { x: e.clientX - r.left, y: e.clientY - r.top };
      };

      this.canvas.addEventListener("pointermove", (e) => {
        const p = toLocal(e);
        this.pointer.x = p.x;
        this.pointer.y = p.y;
        this.pointer.active = true;
      });

      this.canvas.addEventListener("pointerdown", (e) => {
        const p = toLocal(e);
        this.pointer.x = p.x;
        this.pointer.y = p.y;
        this.pointer.down = true;
        this.pointer.active = true;
      });

      global.addEventListener("pointerup", () => {
        if (this.pointer.down) {
          const dist = Math.hypot(this.pointer.x - this.cx, this.pointer.y - this.cy);
          if (dist > this.radius * 1.45 && this.droplets.length < this.maxDroplets) {
            this.droplets.push({
              x: this.pointer.x,
              y: this.pointer.y,
              vx: (this.pointer.x - this.cx) * 0.03,
              vy: (this.pointer.y - this.cy) * 0.03,
              r: 12 + Math.random() * 10,
            });
          }
        }
        this.pointer.down = false;
      });

      this.canvas.addEventListener("pointerleave", () => {
        this.pointer.active = false;
      });

      global.addEventListener("resize", () => {
        this.resize();
        this.initNodes();
      });
    }

    step() {
      const still = this.isStill();
      if (!still) {
        this.time += 0.035;
      }

      for (let i = 0; i < this.nodes.length; i++) {
        const n = this.nodes[i];
        const wobble = still ? 0 : Math.sin(this.time * 1.8 + n.angle * 3) * 5;
        const tx = this.cx + Math.cos(n.angle) * (this.radius + wobble);
        const ty = this.cy + Math.sin(n.angle) * (this.radius + wobble);

        // Spring back to rest ring
        n.vx += (tx - n.x) * 0.09;
        n.vy += (ty - n.y) * 0.09;

        // Pointer poke / drag pull
        if (this.pointer.active && !still) {
          const dx = this.pointer.x - n.x;
          const dy = this.pointer.y - n.y;
          const dist = Math.hypot(dx, dy) || 1;
          const influence = this.radius * 0.85;
          if (dist < influence) {
            const strength = (1 - dist / influence) * (this.pointer.down ? 0.24 : -0.14);
            n.vx += (dx / dist) * strength * 18;
            n.vy += (dy / dist) * strength * 18;
          }
        }

        n.vx *= 0.82;
        n.vy *= 0.82;
        n.x += n.vx;
        n.y += n.vy;
      }

      for (const d of this.droplets) {
        if (!still) {
          d.x += d.vx;
          d.y += d.vy;
          d.vx *= 0.94;
          d.vy *= 0.94;
        }
      }
    }

    draw() {
      const { ctx, w, h, nodes } = this;
      const { jelly, ink, word } = this.getColors();
      ctx.clearRect(0, 0, w, h);

      // Draw smooth closed spline through nodes
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i < nodes.length; i++) {
        const curr = nodes[i];
        const next = nodes[(i + 1) % nodes.length];
        const mx = (curr.x + next.x) / 2;
        const my = (curr.y + next.y) / 2;
        if (i === 0) {
          const prev = nodes[nodes.length - 1];
          ctx.moveTo((prev.x + curr.x) / 2, (prev.y + curr.y) / 2);
        }
        ctx.quadraticCurveTo(curr.x, curr.y, mx, my);
      }
      ctx.closePath();

      const grad = ctx.createRadialGradient(
        this.cx - this.radius * 0.28,
        this.cy - this.radius * 0.32,
        this.radius * 0.12,
        this.cx,
        this.cy,
        this.radius * 1.25
      );
      grad.addColorStop(0, word);
      grad.addColorStop(0.22, jelly);
      grad.addColorStop(1, ink);

      ctx.fillStyle = grad;
      ctx.shadowColor = jelly;
      ctx.shadowBlur = 24;
      ctx.fill();
      ctx.restore();

      // Specular jelly highlight
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(
        this.cx - this.radius * 0.32,
        this.cy - this.radius * 0.36,
        this.radius * 0.22,
        this.radius * 0.11,
        -0.5,
        0,
        Math.PI * 2
      );
      ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
      ctx.fill();
      ctx.restore();

      // Friendly eyes
      const eyeOffsetX = this.radius * 0.22;
      const eyeOffsetY = -this.radius * 0.05;
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(this.cx + side * eyeOffsetX, this.cy + eyeOffsetY, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = ink;
        ctx.fill();
      }

      // Detached droplets
      for (const d of this.droplets) {
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = jelly;
        ctx.fill();
      }
    }

    start() {
      const tick = () => {
        this.step();
        this.draw();
        this.rafId = global.requestAnimationFrame(tick);
      };
      this.rafId = global.requestAnimationFrame(tick);
    }
  }

  function initAll() {
    document.querySelectorAll("canvas[data-jelly-blob]").forEach((el) => {
      if (!el.__jellyBlob) {
        el.__jellyBlob = new JellyBlob(el);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else {
    initAll();
  }

  global.JellyBlob = JellyBlob;
})(window);
