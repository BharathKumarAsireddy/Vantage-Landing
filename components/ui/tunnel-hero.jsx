"use client";

import * as THREE from "three";
import { useRef, useEffect, useCallback } from "react";

/* ─────────────────────── shaders ─────────────────────── */

const vertexShader = `void main(){ gl_Position = vec4(position, 1.0); }`;

const fragmentShader = `
uniform float iTime;
uniform vec3  iResolution;

#define TAU          6.2831853071795865
#define TUNNEL_LAYERS 96
#define RING_POINTS   128
#define POINT_SIZE    1.8
#define POINT_COLOR_A vec3(1.0)
#define POINT_COLOR_B vec3(0.7)
#define SPEED         0.7

float sq(float x){ return x*x; }

vec2 AngRep(vec2 uv, float angle){
  vec2 polar = vec2(atan(uv.y, uv.x), length(uv));
  polar.x = mod(polar.x + angle/2.0, angle) - angle/2.0;
  return polar.y * vec2(cos(polar.x), sin(polar.x));
}

float sdCircle(vec2 uv, float r){ return length(uv) - r; }

vec3 MixShape(float sd, vec3 fill, vec3 target){
  float blend = smoothstep(0.0, 1.0/iResolution.y, sd);
  return mix(fill, target, blend);
}

vec2 TunnelPath(float x){
  vec2 offs = vec2(
    0.2 * sin(TAU * x * 0.5) + 0.4 * sin(TAU * x * 0.2 + 0.3),
    0.3 * cos(TAU * x * 0.3) + 0.2 * cos(TAU * x * 0.1)
  );
  offs *= smoothstep(1.0, 4.0, x);
  return offs;
}

void main(){
  vec2 res   = iResolution.xy / iResolution.y;
  vec2 uv    = gl_FragCoord.xy / iResolution.y - res/2.0;
  vec3 color = vec3(0.0);

  float repAngle  = TAU / float(RING_POINTS);
  float pointSize = POINT_SIZE / (2.0 * iResolution.y);
  float camZ      = iTime * SPEED;
  vec2  camOffs   = TunnelPath(camZ);

  for(int i = 1; i <= TUNNEL_LAYERS; i++){
    float pz = 1.0 - (float(i) / float(TUNNEL_LAYERS));
    pz -= mod(camZ, 4.0 / float(TUNNEL_LAYERS));
    vec2  offs    = TunnelPath(camZ + pz) - camOffs;
    float ringRad = 0.15 * (1.0 / sq(pz * 0.8 + 0.4));

    if(abs(length(uv + offs) - ringRad) < pointSize * 1.5){
      vec2  aruv    = AngRep(uv + offs, repAngle);
      float pdist   = sdCircle(aruv - vec2(ringRad, 0.0), pointSize);
      vec3  ptColor = (mod(float(i/2), 2.0) == 0.0) ? POINT_COLOR_A : POINT_COLOR_B;
      float shade   = (1.0 - pz);
      color = MixShape(pdist, ptColor * shade, color);
    }
  }

  gl_FragColor = vec4(color, 1.0);
}
`;

/* ─────────────────────── three helpers ─────────────────────── */

function createThreeForCanvas(canvas, width, height) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  const dpr = Math.min(typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1, 2);
  renderer.setPixelRatio(dpr);
  renderer.setSize(width, height);

  const scene    = new THREE.Scene();
  const camera   = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const material = new THREE.ShaderMaterial({
    uniforms: {
      iTime:       { value: 0 },
      iResolution: { value: new THREE.Vector3(width, height, 1) },
    },
    vertexShader,
    fragmentShader,
  });

  const geometry = new THREE.PlaneGeometry(2, 2);
  const mesh     = new THREE.Mesh(geometry, material);
  scene.add(mesh);

  return { renderer, scene, camera, material, mesh, geometry };
}

function disposeThree(ctx) {
  try {
    ctx.scene.remove(ctx.mesh);
    ctx.geometry.dispose();
    ctx.material.dispose();
    ctx.renderer.dispose();
  } catch (_) { /* ignore */ }
}

/* ─────────────────────── TunnelBackground ─────────────────────── */
/**
 * Drop-in absolute-position canvas layer.
 * Place inside a `relative overflow-hidden` container.
 * Optionally pass an `opacity` (0-1) and a dark `overlay` colour.
 */
export function TunnelBackground({ opacity = 1, overlay = "rgba(8,11,9,0.45)" }) {
  const canvasRef  = useRef(null);
  const ctxRef     = useRef(null);
  const lastRef    = useRef(0);
  const animRef    = useRef(null);
  const pausedRef  = useRef(false);
  const rafRef     = useRef(false);

  const animate = useCallback((time) => {
    if (!ctxRef.current) return;
    animRef.current = requestAnimationFrame(animate);
    if (pausedRef.current) { lastRef.current = time; return; }
    time *= 0.001;
    const delta = time - (lastRef.current || time);
    lastRef.current = time;
    ctxRef.current.material.uniforms.iTime.value += delta * 0.5;
    ctxRef.current.renderer.render(ctxRef.current.scene, ctxRef.current.camera);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === "undefined") return;

    const container = canvas.parentElement;
    if (!container) return;

    const ctx = createThreeForCanvas(canvas, container.clientWidth, container.clientHeight);
    ctxRef.current = ctx;

    const ro = new ResizeObserver(() => {
      if (!ctxRef.current || rafRef.current) return;
      rafRef.current = true;
      requestAnimationFrame(() => {
        rafRef.current = false;
        const w = container.clientWidth;
        const h = container.clientHeight;
        ctxRef.current.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        ctxRef.current.renderer.setSize(w, h);
        ctxRef.current.material.uniforms.iResolution.value.set(w, h, 1);
      });
    });
    ro.observe(container);

    const onVisibility = () => { pausedRef.current = !!document.hidden; };
    document.addEventListener("visibilitychange", onVisibility);
    onVisibility();

    animRef.current = requestAnimationFrame(animate);

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      if (ctxRef.current) { disposeThree(ctxRef.current); ctxRef.current = null; }
    };
  }, [animate]);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ opacity }}
      />
      {/* brand-tinted overlay so hero text stays legible */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: overlay }}
      />
    </>
  );
}

/* ─────────────────────── TunnelShowcase (full-page) ─────────────────────── */

export default function TunnelShowcase() {
  const canvasRef = useRef(null);
  const ctxRef    = useRef(null);
  const lastRef   = useRef(0);
  const animRef   = useRef(null);
  const pausedRef = useRef(false);
  const rafRef    = useRef(false);

  const animate = useCallback((time) => {
    if (!ctxRef.current) return;
    animRef.current = requestAnimationFrame(animate);
    if (pausedRef.current) { lastRef.current = time; return; }
    time *= 0.001;
    const delta = time - (lastRef.current || time);
    lastRef.current = time;
    ctxRef.current.material.uniforms.iTime.value += delta * 0.5;
    ctxRef.current.renderer.render(ctxRef.current.scene, ctxRef.current.camera);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === "undefined") return;

    const w   = window.innerWidth;
    const h   = window.innerHeight;
    const ctx = createThreeForCanvas(canvas, w, h);
    ctxRef.current = ctx;

    const handleResize = () => {
      if (!ctxRef.current || rafRef.current) return;
      rafRef.current = true;
      requestAnimationFrame(() => {
        rafRef.current = false;
        const nw = window.innerWidth;
        const nh = window.innerHeight;
        ctxRef.current.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        ctxRef.current.renderer.setSize(nw, nh);
        ctxRef.current.material.uniforms.iResolution.value.set(nw, nh, 1);
      });
    };
    window.addEventListener("resize", handleResize);

    const onVisibility = () => { pausedRef.current = !!document.hidden; };
    document.addEventListener("visibilitychange", onVisibility);
    onVisibility();

    animRef.current = requestAnimationFrame(animate);

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", onVisibility);
      if (ctxRef.current) { disposeThree(ctxRef.current); ctxRef.current = null; }
    };
  }, [animate]);

  return (
    <div className="bg-black text-white min-h-screen overflow-hidden relative">
      <canvas ref={canvasRef} className="fixed inset-0 w-full h-full" />
    </div>
  );
}
