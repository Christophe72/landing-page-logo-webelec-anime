import React, { useEffect, useRef } from "react";

export default function AnimatedBackground({ theme }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;

    const bg = theme === "dark" ? "#0A0F1F" : "#F4F8FF";

    // Génère les points sur toute la surface
    const points = Array.from({ length: 80 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4
    }));

    // Lors du resize, recalcule la taille du canvas et repositionne les points proportionnellement
    const resize = () => {
      const oldW = w;
      const oldH = h;
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      for (const p of points) {
        p.x = (p.x / oldW) * w;
        p.y = (p.y / oldH) * h;
      }
    };
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      for (const p of points) {
        p.x += p.vx;
        p.y += p.vy;
        // rebond sur les bords
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        ctx.fillStyle = theme === "dark" ? "#3BA4FF" : "#0068C9";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const dx = points[i].x - points[j].x;
          const dy = points[i].y - points[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            ctx.strokeStyle = theme === "dark"
              ? "rgba(59,164,255,0.25)"
              : "rgba(0,104,201,0.25)";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(points[i].x, points[i].y);
            ctx.lineTo(points[j].x, points[j].y);
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(draw);
    };

    draw();
    return () => window.removeEventListener("resize", resize);
  }, [theme]);

  return (
<canvas
  ref={ref}
  style={{ position: "fixed", inset: 0, zIndex: -1 }}
/>
  );
}