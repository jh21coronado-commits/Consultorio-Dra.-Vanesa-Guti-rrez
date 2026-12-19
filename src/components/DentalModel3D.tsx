import { useEffect, useRef } from 'react';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Face {
  a: number;
  b: number;
  c: number;
  isRoot: boolean;
}

/**
 * Generates a smooth, anatomically inspired 3D molar tooth mesh
 * (sculpted 4-cusp occlusal crown, subtle waist neck, and dual tapering roots).
 */
function buildToothMesh(): { vertices: Vec3[]; faces: Face[]; rings: number[][] } {
  const vertices: Vec3[] = [];
  const faces: Face[] = [];
  const rings: number[][] = [];

  const uSteps = 28;
  const vSteps = 26;

  for (let iv = 0; iv <= vSteps; iv++) {
    const v = iv / vSteps; // 0 = crown top, 1 = root tip
    const ring: number[] = [];

    for (let iu = 0; iu < uSteps; iu++) {
      const u = (iu / uSteps) * Math.PI * 2;
      const cosU = Math.cos(u);
      const sinU = Math.sin(u);

      // Squarish rounded molar cross-section
      const squircle = Math.pow(Math.abs(cosU), 2.3) + Math.pow(Math.abs(sinU), 2.3);
      const baseR = 1 / Math.pow(Math.max(squircle, 0.001), 1 / 2.3);

      let radius = 0;
      let y = 0;
      let xOffset = 0;
      let zOffset = 0;

      if (v <= 0.54) {
        // Crown (0 .. 0.54)
        const t = v / 0.54;
        // Dome swell at crown middle, narrowing gently to gingival neck
        const profile =
          t < 0.25
            ? Math.sin((t / 0.25) * (Math.PI * 0.5)) * 0.96
            : 0.96 + 0.16 * Math.sin(((t - 0.25) / 0.75) * Math.PI) - 0.26 * Math.pow((t - 0.25) / 0.75, 1.8);

        radius = profile * baseR * 0.88;
        // Sculpted 4 cusps on top surface
        const cuspWave =
          Math.pow(Math.abs(Math.cos(2 * u)), 1.4) * 0.14 * (1 - t);
        const dimple = (1 - Math.min(1, t / 0.22)) * -0.14;
        y = -1.02 + t * 1.18 + cuspWave + dimple;
      } else {
        // Cervical neck tapering smoothly into dual aesthetic root silhouette
        const t = (v - 0.54) / 0.46;
        const neckRadius = 0.72 * (1 - Math.pow(t, 1.25)) * baseR * 0.85;
        radius = Math.max(0.03, neckRadius);
        // Subtle bifurcation indentation on front/back
        const pinch = Math.sin(t * Math.PI * 0.9) * Math.abs(Math.cos(u)) * 0.18;
        xOffset = Math.cos(u) * pinch * 0.2;
        zOffset = sinU * Math.max(0, 1 - t * 1.2) * -0.06;
        radius *= 1 - pinch * 0.45;
        y = 0.16 + t * 1.15;
      }

      ring.push(vertices.length);
      vertices.push({
        x: cosU * radius + xOffset,
        y,
        z: sinU * radius + zOffset,
      });
    }
    rings.push(ring);
  }

  for (let iv = 0; iv < vSteps; iv++) {
    const isRoot = iv / vSteps > 0.54;
    for (let iu = 0; iu < uSteps; iu++) {
      const nextU = (iu + 1) % uSteps;
      const a = rings[iv][iu];
      const b = rings[iv][nextU];
      const c = rings[iv + 1][nextU];
      const d = rings[iv + 1][iu];
      faces.push({ a, b, c, isRoot });
      faces.push({ a, b: c, c: d, isRoot });
    }
  }

  return { vertices, faces, rings };
}

export function DentalModel3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const { vertices, faces, rings } = buildToothMesh();

    // Subtle floating orbital sparkles around the tooth
    const orbiters = Array.from({ length: 24 }, (_, i) => ({
      angle: (i / 24) * Math.PI * 2,
      radius: 1.25 + (i % 4) * 0.16,
      y: -0.9 + ((i * 37) % 100) / 55,
      speed: 0.004 + (i % 3) * 0.002,
      size: 1.4 + (i % 3) * 0.7,
    }));

    let rotY = 0.5;
    let rotX = -0.22;
    let targetRotX = -0.22;
    let dragVelY = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let frameId = 0;
    let time = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) {
        const rect = canvas.getBoundingClientRect();
        const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
        targetRotX = -0.22 + ny * 0.42;
        return;
      }
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      rotY += dx * 0.011;
      dragVelY = dx * 0.004;
      targetRotX = Math.max(-0.85, Math.min(0.65, targetRotX + dy * 0.008));
    };

    const onPointerUp = () => {
      dragging = false;
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);

    const project = (v: Vec3, cx: number, cy: number, scale: number) => {
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // Rotate Y
      const x1 = v.x * cosY - v.z * sinY;
      const z1 = v.z * cosY + v.x * sinY;
      // Rotate X
      const y2 = v.y * cosX - z1 * sinX;
      const z2 = z1 * cosX + v.y * sinX;

      const dist = 4.2;
      const persp = dist / (dist + z2);
      return {
        x: cx + x1 * scale * persp,
        y: cy + y2 * scale * persp,
        z: z2,
        scale: persp,
      };
    };

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const cx = w / 2;
      const cy = h / 2 + (prefersReduced ? 0 : Math.sin(time * 0.025) * 6);
      const baseScale = Math.min(w, h) * 0.34;

      ctx.clearRect(0, 0, w, h);

      // Soft ambient volumetric halo behind sculpture
      const halo = ctx.createRadialGradient(cx, cy, baseScale * 0.1, cx, cy, baseScale * 1.45);
      halo.addColorStop(0, 'rgba(223, 195, 136, 0.24)');
      halo.addColorStop(0.55, 'rgba(184, 146, 74, 0.10)');
      halo.addColorStop(1, 'rgba(9, 21, 25, 0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      // Subtle tilted scanning ring
      ctx.save();
      ctx.translate(cx, cy + baseScale * 0.1);
      ctx.rotate(Math.sin(time * 0.012) * 0.08);
      ctx.scale(1, 0.28);
      ctx.beginPath();
      ctx.arc(0, 0, baseScale * 1.24, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(223, 195, 136, 0.28)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Scanning light arc
      const arcStart = time * 0.028;
      ctx.beginPath();
      ctx.arc(0, 0, baseScale * 1.24, arcStart, arcStart + 1.3);
      ctx.strokeStyle = 'rgba(224, 180, 84, 0.72)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();

      const projected = vertices.map((v) => project(v, cx, cy, baseScale));

      // Sort faces back-to-front
      const sorted = faces
        .map((f) => ({
          ...f,
          depth: (projected[f.a].z + projected[f.b].z + projected[f.c].z) / 3,
        }))
        .sort((a, b) => b.depth - a.depth);

      // Light direction from upper-left front
      const lx = -0.45;
      const ly = -0.65;
      const lz = -0.6;

      for (const f of sorted) {
        const pa = projected[f.a];
        const pb = projected[f.b];
        const pc = projected[f.c];

        // Compute screen-space normal winding for crisp shading
        const ux = pb.x - pa.x;
        const uy = pb.y - pa.y;
        const vx = pc.x - pa.x;
        const vy = pc.y - pa.y;
        const cross = ux * vy - uy * vx;
        if (cross < 0) continue; // subtle backface culling

        // World approx normal
        const va = vertices[f.a];
        const vb = vertices[f.b];
        const vc = vertices[f.c];
        const e1x = vb.x - va.x;
        const e1y = vb.y - va.y;
        const e1z = vb.z - va.z;
        const e2x = vc.x - va.x;
        const e2y = vc.y - va.y;
        const e2z = vc.z - va.z;
        let nx = e1y * e2z - e1z * e2y;
        let ny = e1z * e2x - e1x * e2z;
        let nz = e1x * e2y - e1y * e2x;
        const nLen = Math.hypot(nx, ny, nz) || 1;
        nx /= nLen; ny /= nLen; nz /= nLen;

        // Rotate normal lightly to match camera
        const rnx = nx * Math.cos(rotY) - nz * Math.sin(rotY);
        const rnz = nz * Math.cos(rotY) + nx * Math.sin(rotY);
        const diff = Math.max(0, rnx * lx + ny * ly + rnz * lz);
        const rim = Math.pow(Math.max(0, 1 - Math.abs(rnz)), 2.2);

        if (f.isRoot) {
          const alpha = 0.14 + diff * 0.18 + rim * 0.25;
          ctx.fillStyle = `rgba(184, 146, 74, ${alpha.toFixed(3)})`;
        } else {
          // Luminous porcelain crown shading
          const r = Math.round(145 + diff * 105 + rim * 12);
          const g = Math.round(210 + diff * 44 + rim * 22);
          const b = Math.round(215 + diff * 38 + rim * 26);
          const alpha = 0.24 + diff * 0.42 + rim * 0.22;
          ctx.fillStyle = `rgba(${Math.min(255, r)}, ${Math.min(255, g)}, ${Math.min(255, b)}, ${alpha.toFixed(3)})`;
        }

        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.lineTo(pc.x, pc.y);
        ctx.closePath();
        ctx.fill();
      }

      // Crisp 3D CAD latitude contour wireframe lines
      ctx.lineWidth = 0.75;
      for (let r = 0; r < rings.length; r += 2) {
        const ring = rings[r];
        ctx.beginPath();
        ring.forEach((idx, i) => {
          const p = projected[idx];
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });
        ctx.closePath();
        const isCrown = r / rings.length <= 0.54;
        ctx.strokeStyle = isCrown
          ? 'rgba(248, 238, 214, 0.34)'
          : 'rgba(223, 195, 136, 0.24)';
        ctx.stroke();
      }

      // Floating specular particles
      for (const orb of orbiters) {
        const a = orb.angle + time * orb.speed;
        const p = project(
          {
            x: Math.cos(a) * orb.radius,
            y: orb.y + Math.sin(time * 0.02 + orb.angle) * 0.08,
            z: Math.sin(a) * orb.radius,
          },
          cx,
          cy,
          baseScale
        );
        const opacity = p.z < 0 ? 0.85 : 0.28;
        ctx.beginPath();
        ctx.arc(p.x, p.y, orb.size * p.scale, 0, Math.PI * 2);
        ctx.fillStyle =
          orb.size > 2
            ? `rgba(224, 180, 84, ${opacity})`
            : `rgba(223, 195, 136, ${opacity})`;
        ctx.fill();
      }

      if (!prefersReduced) {
        time += 1;
        if (!dragging) {
          rotY += 0.0085 + dragVelY;
          dragVelY *= 0.94;
        }
        rotX += (targetRotX - rotX) * 0.08;
        frameId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(frameId);
      ro.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
    };
  }, []);

  return (
    <div className="relative mx-auto flex w-full max-w-[340px] flex-col items-center justify-center sm:max-w-[380px]">
      <canvas
        ref={canvasRef}
        aria-label="Escultura dental 3D interactiva: arrastra para rotar"
        className="h-[290px] w-full cursor-grab touch-none active:cursor-grabbing sm:h-[340px]"
      />
      <p className="type-sm -mt-2 text-center text-[#BFB6A6]">
        Modelo 3D interactivo · Arrastra para rotar
      </p>
    </div>
  );
}
