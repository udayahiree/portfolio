"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { useSnowTheme, type SnowIntensity } from "@/context/snow-theme-context";

const emptySubscribe = () => () => {};

const HEIGHT_BINS = 512;
const MAX_PARTICLES = 1080;
const BALLISTIC_SLOTS = 160;
const TOTAL_SLOTS = MAX_PARTICLES + BALLISTIC_SLOTS;
// Interleaved float attributes per particle: x, y, size, alpha, depth, seed
const FLOATS_PER_PARTICLE = 6;

const STATE_FALLING = 0;
const STATE_SLIDING = 1;

const INTENSITY_COUNTS: Record<SnowIntensity, number> = {
  calm: 360,
  steady: 660,
  flurry: 1020,
};

const INTENSITY_SPEED: Record<SnowIntensity, number> = {
  calm: 0.78,
  steady: 1.0,
  flurry: 1.32,
};

const INTENSITY_DEPOSIT: Record<SnowIntensity, number> = {
  calm: 0.48,
  steady: 0.75,
  flurry: 1.12,
};

const GLSL_PRECISION = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
`;

const SNOWBANK_VERT = `${GLSL_PRECISION}
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const SNOWBANK_FRAG = `${GLSL_PRECISION}

uniform sampler2D uHeightTex;
uniform vec2 uViewport;
uniform float uDpr;
uniform float uMaxHeight;
uniform float uMaxPowder;
uniform float uTime;
uniform float uIsDark;
uniform float uTexelWidth;

varying vec2 vUv;

// Smooth cubic Hermite sampling of the 512-bin RGBA physics field:
// R = total foreground height, G = fluffy powder thickness, B = back drift height, A = kinetic energy
vec4 samplePhysicsField(float u) {
  float bins = 1.0 / uTexelWidth;
  float x = clamp(u, 0.0, 1.0) * (bins - 1.0);
  float i = floor(x);
  float f = fract(x);
  float s = f * f * (3.0 - 2.0 * f);

  float u0 = (i + 0.5) * uTexelWidth;
  float u1 = min((i + 1.5) * uTexelWidth, 1.0 - 0.5 * uTexelWidth);

  vec4 a = texture2D(uHeightTex, vec2(u0, 0.5));
  vec4 b = texture2D(uHeightTex, vec2(u1, 0.5));
  return mix(a, b, s);
}

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

void main() {
  float distFromBottom = gl_FragCoord.y / uDpr;
  float bandLimit = uMaxHeight + 34.0;
  if (distFromBottom > bandLimit) {
    discard;
  }

  float u = clamp(gl_FragCoord.x / (uViewport.x * uDpr), 0.0, 1.0);
  vec4 field = samplePhysicsField(u);
  vec4 fieldL = samplePhysicsField(u - uTexelWidth * 2.0);
  vec4 fieldR = samplePhysicsField(u + uTexelWidth * 2.0);

  float fgH = field.r * uMaxHeight;
  float powderH = field.g * uMaxPowder;
  float bgH = field.b * uMaxHeight;
  float energy = field.a;

  // Surface slopes for directional normal & rim lighting
  float fgSlope = (fieldR.r - fieldL.r) * uMaxHeight * 0.28;
  float bgSlope = (fieldR.b - fieldL.b) * uMaxHeight * 0.28;

  // 1. Background distant wind-sculpted drift
  float bgMask = 1.0 - smoothstep(bgH - 1.6, bgH + 1.4, distFromBottom);
  float bgAbove = max(0.0, distFromBottom - bgH);
  float bgShadow = exp(-bgAbove * 0.16) * (1.0 - bgMask);

  float bgNorm = clamp(distFromBottom / max(bgH, 1.0), 0.0, 1.0);
  vec3 bgColorDark = mix(vec3(0.36, 0.52, 0.74), vec3(0.68, 0.82, 0.96), bgNorm);
  bgColorDark += vec3(0.09, 0.11, 0.15) * clamp(-bgSlope, -0.5, 0.85);

  vec3 bgColorLight = mix(vec3(0.72, 0.82, 0.93), vec3(0.94, 0.97, 1.0), bgNorm);
  bgColorLight += vec3(0.04, 0.05, 0.07) * clamp(-bgSlope, -0.5, 0.85);

  vec3 bgColor = mix(bgColorLight, bgColorDark, uIsDark);
  float bgAlpha = bgMask * mix(0.58, 0.38, uIsDark) * smoothstep(0.0, 2.0, bgH);
  float bgRimShadowAlpha = (1.0 - uIsDark) * bgShadow * 0.09 * smoothstep(1.0, 7.0, bgH);

  // 2. Foreground physics snowpack (compacted base + freshly fallen fluffy powder layer)
  float fgMask = 1.0 - smoothstep(fgH - 1.25, fgH + 1.25, distFromBottom);
  float depthRatio = clamp(distFromBottom / max(fgH, 1.0), 0.0, 1.0);
  float depthFromTop = max(0.0, fgH - distFromBottom);

  // Powder ratio: 1 inside the fresh top powder layer, 0 deep in compacted base
  float powderLayer = 1.0 - smoothstep(0.0, max(powderH, 2.2), depthFromTop);
  float crestBand = smoothstep(fgH - 3.6, fgH - 0.3, distFromBottom) * fgMask;

  // Normal lighting from surface slope
  vec3 surfNormal = normalize(vec3(-fgSlope, 1.0, 0.42));
  vec3 lightDir = normalize(vec3(-0.35, 0.85, 0.4));
  float diffuse = clamp(dot(surfNormal, lightDir), 0.25, 1.0);

  // Dark mode snowpack colors: deep glacial ice -> soft snow -> bright backlit powder crest
  vec3 compactedDark = vec3(0.50, 0.68, 0.88);
  vec3 bodyDark = vec3(0.80, 0.89, 0.98);
  vec3 powderDark = vec3(0.96, 0.985, 1.0);
  vec3 fgColorDark = mix(compactedDark, bodyDark, smoothstep(0.0, 0.72, depthRatio));
  fgColorDark = mix(fgColorDark, powderDark, powderLayer * 0.68 + crestBand * 0.85);
  fgColorDark *= (0.86 + 0.18 * diffuse);

  // Light mode snowpack colors: crisp glacial shadow base -> sunlit snow -> pure crest
  vec3 compactedLight = vec3(0.72, 0.82, 0.93);
  vec3 bodyLight = vec3(0.91, 0.955, 0.995);
  vec3 powderLight = vec3(1.0, 1.0, 1.0);
  vec3 fgColorLight = mix(compactedLight, bodyLight, smoothstep(0.0, 0.70, depthRatio));
  fgColorLight = mix(fgColorLight, powderLight, powderLayer * 0.72 + crestBand * 0.92);
  fgColorLight *= (0.90 + 0.12 * diffuse);

  vec3 fgColor = mix(fgColorLight, fgColorDark, uIsDark);

  // Kinetic crystalline sparkle on avalanching / newly disturbed snow
  vec2 sparkleCell = floor(gl_FragCoord.xy / (2.0 * uDpr));
  float n = hash21(sparkleCell);
  float twinkle = pow(max(0.0, sin(uTime * 2.6 + n * 48.0)), 10.0);
  float sparkleMask = step(0.962, n) * twinkle * fgMask * smoothstep(0.12, 0.95, depthRatio);
  fgColor += vec3(0.28, 0.34, 0.44) * sparkleMask * (0.25 + energy * 1.15);

  // Soft ambient occlusion halo just above the foreground crest
  float aboveDist = max(0.0, distFromBottom - fgH);
  float crestAo = exp(-aboveDist * 0.22) * (1.0 - fgMask) * smoothstep(1.2, 7.5, fgH);
  float aoAlpha = crestAo * mix(0.20, 0.09, uIsDark);
  vec3 aoColor = mix(vec3(0.28, 0.44, 0.66), vec3(0.04, 0.08, 0.16), uIsDark);

  // Premultiplied alpha composite
  vec3 outRgb = aoColor * aoAlpha + aoColor * bgRimShadowAlpha * (1.0 - aoAlpha);
  float outAlpha = aoAlpha + bgRimShadowAlpha * (1.0 - aoAlpha);

  outRgb = bgColor * bgAlpha + outRgb * (1.0 - bgAlpha);
  outAlpha = bgAlpha + outAlpha * (1.0 - bgAlpha);

  float fgAlpha = fgMask * smoothstep(0.0, 1.8, fgH);
  outRgb = fgColor * fgAlpha + outRgb * (1.0 - fgAlpha);
  outAlpha = fgAlpha + outAlpha * (1.0 - fgAlpha);

  gl_FragColor = vec4(outRgb, outAlpha);
}
`;

const PARTICLE_VERT = `${GLSL_PRECISION}
attribute vec2 aPos;
attribute float aSize;
attribute float aAlpha;
attribute float aDepth;
attribute float aSeed;

uniform vec2 uViewport;
uniform float uDpr;
uniform float uTime;

varying float vAlpha;
varying float vDepth;
varying float vSeed;
varying float vSize;

void main() {
  vec2 ndc = vec2(
    (aPos.x / uViewport.x) * 2.0 - 1.0,
    1.0 - (aPos.y / uViewport.y) * 2.0
  );
  gl_Position = vec4(ndc, 0.0, 1.0);
  gl_PointSize = clamp(aSize * uDpr, 2.0, 36.0);

  // Keep central editorial column easy to read while letting snow shine across the full viewport
  float distFromCenter = abs(aPos.x - uViewport.x * 0.5) / max(uViewport.x * 0.5, 1.0);
  float centerEase = mix(0.74, 1.0, smoothstep(0.08, 0.56, distFromCenter));

  float twinkle = 0.88 + 0.12 * sin(uTime * 2.4 + aSeed * 19.0);
  vAlpha = aAlpha * centerEase * twinkle;
  vDepth = aDepth;
  vSeed = aSeed;
  vSize = aSize;
}
`;

const PARTICLE_FRAG = `${GLSL_PRECISION}

uniform float uIsDark;
uniform float uTime;

varying float vAlpha;
varying float vDepth;
varying float vSeed;
varying float vSize;

void main() {
  vec2 uv = gl_PointCoord - 0.5;
  float r = length(uv);
  if (r > 0.5) discard;

  float core = 1.0 - smoothstep(0.0, 0.48, r);
  float glow = pow(core, mix(1.85, 1.35, vDepth));

  // Subtle 6-fold crystal facet hint on foreground snowflakes
  float angle = atan(uv.y, uv.x) + vSeed * 6.283 + uTime * (0.35 + vSeed * 0.4);
  float crystal = 0.5 + 0.5 * cos(angle * 6.0);
  float crystalWeight = smoothstep(5.0, 9.2, vSize) * (1.0 - smoothstep(0.12, 0.48, r));
  float shape = mix(glow, glow * (0.76 + 0.34 * crystal), crystalWeight);

  vec3 darkCore = vec3(0.97, 0.99, 1.0);
  vec3 darkHalo = vec3(0.72, 0.86, 1.0);
  vec3 darkCol = mix(darkHalo, darkCore, smoothstep(0.1, 0.85, core));

  vec3 lightCore = vec3(0.96, 0.988, 1.0);
  vec3 lightRim = vec3(0.32, 0.54, 0.82);
  vec3 lightCol = mix(lightRim, lightCore, smoothstep(0.28, 0.72, core));

  vec3 col = mix(lightCol, darkCol, uIsDark);
  float alphaBoost = mix(1.26, 0.94, uIsDark);
  float a = clamp(shape * vAlpha * alphaBoost, 0.0, 0.95);

  gl_FragColor = vec4(col * a, a);
}
`;

function compileProgram(
  gl: WebGLRenderingContext,
  vertSrc: string,
  fragSrc: string
): WebGLProgram | null {
  const program = gl.createProgram();
  if (!program) return null;

  const shaders: WebGLShader[] = [];
  const cleanup = () => {
    for (const s of shaders) gl.deleteShader(s);
    gl.deleteProgram(program);
  };

  for (const [type, src] of [
    [gl.VERTEX_SHADER, vertSrc],
    [gl.FRAGMENT_SHADER, fragSrc],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      cleanup();
      return null;
    }
    shaders.push(shader);
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.error("[WebGLSnowTheme] Shader compile error:", gl.getShaderInfoLog(shader));
      cleanup();
      return null;
    }
    gl.attachShader(program, shader);
  }

  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error("[WebGLSnowTheme] Program link error:", gl.getProgramInfoLog(program));
    cleanup();
    return null;
  }

  for (const s of shaders) {
    gl.detachShader(program, s);
    gl.deleteShader(s);
  }

  return program;
}

/**
 * Physics-based WebGL snow simulation:
 * - Falling snowflakes driven by curl-like spatial wind eddies, gravity, drag, & pointer wake
 * - Slope-aware surface sliding: flakes hitting angled snowbanks slide/avalanche downhill
 * - Mass-conserving snowpack terrain: compacted base + fluffy powder layer, angle-of-repose
 *   cellular avalanches, wind saltation spindrift, and interactive cursor carving & ballistic clumps.
 */
export function WebGLSnowTheme() {
  const { snowEnabled, snowIntensity, meltEpoch, gustEpoch } = useSnowTheme();
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const intensityRef = useRef<SnowIntensity>(snowIntensity);
  const isDarkRef = useRef<boolean>(true);
  const meltTimerRef = useRef<number>(0);
  const gustTimerRef = useRef<number>(0);
  const lastMeltEpochRef = useRef<number>(meltEpoch);
  const lastGustEpochRef = useRef<number>(gustEpoch);

  useEffect(() => {
    intensityRef.current = snowIntensity;
  }, [snowIntensity]);

  useEffect(() => {
    isDarkRef.current = !mounted || resolvedTheme === "dark";
  }, [mounted, resolvedTheme]);

  useEffect(() => {
    if (meltEpoch !== lastMeltEpochRef.current) {
      lastMeltEpochRef.current = meltEpoch;
      meltTimerRef.current = 1.5;
    }
  }, [meltEpoch]);

  useEffect(() => {
    if (gustEpoch !== lastGustEpochRef.current) {
      lastGustEpochRef.current = gustEpoch;
      gustTimerRef.current = 2.4;
    }
  }, [gustEpoch]);

  useEffect(() => {
    if (!mounted || !snowEnabled) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      premultipliedAlpha: true,
      depth: false,
      stencil: false,
      powerPreference: "high-performance",
    });
    if (!gl) return;

    let snowbankProgram: WebGLProgram | null = null;
    let particleProgram: WebGLProgram | null = null;
    let quadBuffer: WebGLBuffer | null = null;
    let particleBuffer: WebGLBuffer | null = null;
    let heightTex: WebGLTexture | null = null;

    const initResources = () => {
      snowbankProgram = compileProgram(gl, SNOWBANK_VERT, SNOWBANK_FRAG);
      particleProgram = compileProgram(gl, PARTICLE_VERT, PARTICLE_FRAG);
      if (!snowbankProgram || !particleProgram) return false;

      quadBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
        gl.STATIC_DRAW
      );

      particleBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, particleBuffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        TOTAL_SLOTS * FLOATS_PER_PARTICLE * 4,
        gl.DYNAMIC_DRAW
      );

      heightTex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, heightTex);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      return true;
    };

    if (!initResources()) return;

    // Snowpack physics fields (CSS pixels)
    const settledH = new Float32Array(HEIGHT_BINS);
    const powderH = new Float32Array(HEIGHT_BINS);
    const bgH = new Float32Array(HEIGHT_BINS);
    const energy = new Float32Array(HEIGHT_BINS);
    const relaxTmp = new Float32Array(HEIGHT_BINS);
    const heightPixels = new Uint8Array(HEIGHT_BINS * 4);

    // Start with a subtle natural frost line so real-time piling & drift sculpting are immediately visible
    const seedInitialDrift = () => {
      for (let i = 0; i < HEIGHT_BINS; i++) {
        const u = i / (HEIGHT_BINS - 1);
        const undulation =
          Math.sin(u * Math.PI * 2.4 + 0.5) * 2.4 +
          Math.sin(u * Math.PI * 6.1 + 1.3) * 1.2;
        settledH[i] = Math.max(2.0, 4.2 + undulation * 0.7);
        powderH[i] = Math.max(1.2, 2.8 + undulation * 0.45);
        bgH[i] = Math.max(4.0, 9.5 - undulation * 0.8 + Math.cos(u * Math.PI * 3.3) * 2.1);
        energy[i] = 0.25;
      }
    };
    seedInitialDrift();

    // Falling + sliding particle arrays
    const pState = new Uint8Array(MAX_PARTICLES);
    const px = new Float32Array(TOTAL_SLOTS);
    const py = new Float32Array(TOTAL_SLOTS);
    const pVx = new Float32Array(TOTAL_SLOTS);
    const pVy = new Float32Array(TOTAL_SLOTS);
    const pSize = new Float32Array(TOTAL_SLOTS);
    const pAlpha = new Float32Array(TOTAL_SLOTS);
    const pDepth = new Float32Array(TOTAL_SLOTS);
    const pSeed = new Float32Array(TOTAL_SLOTS);
    const pSwayFreq = new Float32Array(MAX_PARTICLES);
    const pSwayAmp = new Float32Array(MAX_PARTICLES);
    const pSlideTimer = new Float32Array(MAX_PARTICLES);
    const pMass = new Float32Array(TOTAL_SLOTS);

    // Ballistic spindrift / kicked-up snow clump slots (MAX_PARTICLES .. TOTAL_SLOTS - 1)
    const bActive = new Uint8Array(BALLISTIC_SLOTS);
    let nextBallisticSlot = 0;

    const gpuData = new Float32Array(TOTAL_SLOTS * FLOATS_PER_PARTICLE);

    let viewW = Math.max(320, window.innerWidth);
    let viewH = Math.max(320, window.innerHeight);
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const getMaxSnowHeight = () => (viewW < 640 ? 54 : 84);
    const getMaxPowderHeight = () => 30;

    const spawnFlake = (i: number, randomY: boolean) => {
      const depth = Math.random();
      pState[i] = STATE_FALLING;
      pDepth[i] = depth;
      pSeed[i] = Math.random();
      px[i] = Math.random() * (viewW + 80) - 40;
      py[i] = randomY
        ? Math.random() * (viewH - 14)
        : -8 - Math.random() * 68;

      const size = 2.0 + Math.pow(depth, 1.4) * 7.8 + Math.random() * 1.4;
      pSize[i] = size;
      pAlpha[i] = 0.28 + depth * 0.56;
      pVx[i] = (Math.random() - 0.5) * 14;
      pVy[i] = 28 + depth * 56 + Math.random() * 18;
      pSwayFreq[i] = 0.7 + Math.random() * 1.4;
      pSwayAmp[i] = 8 + (1 - depth * 0.35) * 18;
      pSlideTimer[i] = 0;
      pMass[i] = 0.26 + (size / 10) * 0.62;
    };

    for (let i = 0; i < MAX_PARTICLES; i++) {
      spawnFlake(i, true);
    }

    const emitBallisticGrain = (
      x: number,
      y: number,
      vx: number,
      vy: number,
      size: number,
      mass: number
    ) => {
      const slot = nextBallisticSlot;
      nextBallisticSlot = (nextBallisticSlot + 1) % BALLISTIC_SLOTS;
      const idx = MAX_PARTICLES + slot;

      bActive[slot] = 1;
      px[idx] = x;
      py[idx] = y;
      pVx[idx] = vx;
      pVy[idx] = vy;
      pSize[idx] = size;
      pAlpha[idx] = 0.72 + Math.random() * 0.22;
      pDepth[idx] = 0.88;
      pSeed[idx] = Math.random();
      pMass[idx] = mass;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      viewW = Math.max(1, canvas.clientWidth || window.innerWidth);
      viewH = Math.max(1, canvas.clientHeight || window.innerHeight);
      canvas.width = Math.max(1, Math.round(viewW * dpr));
      canvas.height = Math.max(1, Math.round(viewH * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    // Pointer tracking for aerodynamic wake & mass-conserving snow carving
    const pointer = {
      x: -9999,
      y: -9999,
      vx: 0,
      vy: 0,
      active: false,
      lastMoveAt: 0,
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const now = performance.now();
      const dtMove = Math.max(0.008, (now - pointer.lastMoveAt) / 1000);
      if (pointer.active) {
        pointer.vx = Math.max(-650, Math.min(650, (e.clientX - pointer.x) / dtMove));
        pointer.vy = Math.max(-650, Math.min(650, (e.clientY - pointer.y) / dtMove));
      }
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      pointer.lastMoveAt = now;
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.vx = 0;
      pointer.vy = 0;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("blur", onPointerLeave);

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const totalHeightAtBin = (bin: number) => settledH[bin] + powderH[bin];

    const sampleTotalHeight = (x: number) => {
      const f = Math.max(0, Math.min(HEIGHT_BINS - 1, (x / viewW) * (HEIGHT_BINS - 1)));
      const i0 = Math.floor(f);
      const i1 = Math.min(HEIGHT_BINS - 1, i0 + 1);
      const t = f - i0;
      return totalHeightAtBin(i0) * (1 - t) + totalHeightAtBin(i1) * t;
    };

    const localSlopeAtBin = (bin: number, binWidthPx: number) => {
      const l = Math.max(0, bin - 2);
      const r = Math.min(HEIGHT_BINS - 1, bin + 2);
      const span = Math.max(1, r - l) * binWidthPx;
      return (totalHeightAtBin(r) - totalHeightAtBin(l)) / span;
    };

    const depositPowder = (centerBin: number, amount: number, maxH: number) => {
      const weights = [0.07, 0.21, 0.44, 0.21, 0.07];
      const maxPowder = getMaxPowderHeight();
      for (let k = -2; k <= 2; k++) {
        const idx = centerBin + k;
        if (idx < 0 || idx >= HEIGHT_BINS) continue;
        const tot = totalHeightAtBin(idx);
        const headroom = Math.max(0.03, 1.0 - Math.pow(Math.min(1, tot / maxH), 1.45));
        const add = amount * weights[k + 2] * headroom;
        powderH[idx] = Math.min(maxPowder, powderH[idx] + add);
        // Excess powder overflows gently into settled height if powder layer is full
        if (tot + add > maxH) {
          powderH[idx] = Math.max(0, maxH - settledH[idx]);
        }
        energy[idx] = Math.min(1, energy[idx] + add * 0.65);
      }
    };

    const depositBg = (centerBin: number, amount: number, maxBg: number) => {
      const weights = [0.1, 0.25, 0.3, 0.25, 0.1];
      for (let k = -2; k <= 2; k++) {
        const idx = centerBin + k;
        if (idx < 0 || idx >= HEIGHT_BINS) continue;
        const headroom = Math.max(0.03, 1.0 - Math.pow(Math.min(1, bgH[idx] / maxBg), 1.4));
        bgH[idx] = Math.min(maxBg, bgH[idx] + amount * weights[k + 2] * headroom);
      }
    };

    // Angle-of-repose cellular avalanche + surface diffusion
    const relaxLayer = (
      arr: Float32Array,
      maxDiffPerBin: number,
      rate: number,
      recordEnergy: boolean
    ) => {
      relaxTmp.set(arr);
      for (let i = 0; i < HEIGHT_BINS - 1; i++) {
        const diff = arr[i] - arr[i + 1];
        if (Math.abs(diff) > maxDiffPerBin) {
          const transfer = (diff - Math.sign(diff) * maxDiffPerBin) * rate;
          relaxTmp[i] -= transfer;
          relaxTmp[i + 1] += transfer;
          if (recordEnergy) {
            const boost = Math.min(0.45, Math.abs(transfer) * 0.35);
            energy[i] = Math.min(1, energy[i] + boost);
            energy[i + 1] = Math.min(1, energy[i + 1] + boost);
          }
        }
      }
      for (let i = 1; i < HEIGHT_BINS - 1; i++) {
        arr[i] = relaxTmp[i] * 0.94 + (relaxTmp[i - 1] + relaxTmp[i + 1]) * 0.03;
      }
      arr[0] = relaxTmp[0] * 0.97 + relaxTmp[1] * 0.03;
      arr[HEIGHT_BINS - 1] = relaxTmp[HEIGHT_BINS - 1] * 0.97 + relaxTmp[HEIGHT_BINS - 2] * 0.03;
    };

    const sbLocs = () =>
      snowbankProgram
        ? {
            aPos: gl.getAttribLocation(snowbankProgram, "aPos"),
            uHeightTex: gl.getUniformLocation(snowbankProgram, "uHeightTex"),
            uViewport: gl.getUniformLocation(snowbankProgram, "uViewport"),
            uDpr: gl.getUniformLocation(snowbankProgram, "uDpr"),
            uMaxHeight: gl.getUniformLocation(snowbankProgram, "uMaxHeight"),
            uMaxPowder: gl.getUniformLocation(snowbankProgram, "uMaxPowder"),
            uTime: gl.getUniformLocation(snowbankProgram, "uTime"),
            uIsDark: gl.getUniformLocation(snowbankProgram, "uIsDark"),
            uTexelWidth: gl.getUniformLocation(snowbankProgram, "uTexelWidth"),
          }
        : null;

    const ptLocs = () =>
      particleProgram
        ? {
            aPos: gl.getAttribLocation(particleProgram, "aPos"),
            aSize: gl.getAttribLocation(particleProgram, "aSize"),
            aAlpha: gl.getAttribLocation(particleProgram, "aAlpha"),
            aDepth: gl.getAttribLocation(particleProgram, "aDepth"),
            aSeed: gl.getAttribLocation(particleProgram, "aSeed"),
            uViewport: gl.getUniformLocation(particleProgram, "uViewport"),
            uDpr: gl.getUniformLocation(particleProgram, "uDpr"),
            uTime: gl.getUniformLocation(particleProgram, "uTime"),
            uIsDark: gl.getUniformLocation(particleProgram, "uIsDark"),
          }
        : null;

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let contextLost = false;

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
    };
    const handleContextRestored = () => {
      contextLost = false;
      initResources();
    };
    canvas.addEventListener("webglcontextlost", handleContextLost);
    canvas.addEventListener("webglcontextrestored", handleContextRestored);

    const stepAndRender = (now: number) => {
      rafId = requestAnimationFrame(stepAndRender);

      if (document.hidden || contextLost || !snowbankProgram || !particleProgram) {
        lastTime = now;
        return;
      }

      const rawDt = (now - lastTime) / 1000;
      lastTime = now;
      const dt = Math.min(Math.max(rawDt, 0.001), 0.05);

      const reducedMotion = motionQuery.matches;
      const intensity = intensityRef.current;
      const activeFlakes = reducedMotion ? 110 : INTENSITY_COUNTS[intensity];
      const speedScale = reducedMotion ? 0.24 : INTENSITY_SPEED[intensity];
      const depositScale = INTENSITY_DEPOSIT[intensity];
      const maxH = getMaxSnowHeight();
      const maxPowder = getMaxPowderHeight();
      const binWidthPx = viewW / (HEIGHT_BINS - 1);

      elapsed += dt;

      // Decay pointer velocity
      pointer.vx *= Math.pow(0.04, dt);
      pointer.vy *= Math.pow(0.04, dt);
      if (now - pointer.lastMoveAt > 1800) {
        pointer.vx = 0;
        pointer.vy = 0;
      }

      // Melt animation
      if (meltTimerRef.current > 0) {
        meltTimerRef.current = Math.max(0, meltTimerRef.current - dt);
        const meltRate = Math.pow(0.12, dt);
        for (let i = 0; i < HEIGHT_BINS; i++) {
          settledH[i] = Math.max(1.5, settledH[i] * meltRate);
          powderH[i] = Math.max(0.5, powderH[i] * meltRate);
          bgH[i] = Math.max(3.0, bgH[i] * meltRate);
          energy[i] *= meltRate;
        }
      }

      // Wind gust burst timer
      let gustBoost = 0;
      if (gustTimerRef.current > 0) {
        gustTimerRef.current = Math.max(0, gustTimerRef.current - dt);
        gustBoost = Math.sin((gustTimerRef.current / 2.4) * Math.PI) * 95;
      }

      const globalWind =
        Math.sin(elapsed * 0.32) * 18 +
        Math.sin(elapsed * 0.85 + 1.2) * 8 +
        gustBoost;

      // Interactive cursor carving along bottom snowpack (mass-conserving ballistic ejection)
      if (pointer.active && pointer.y > viewH - maxH - 42 && !reducedMotion) {
        const speedMag = Math.hypot(pointer.vx, pointer.vy);
        if (speedMag > 22) {
          const centerBin = Math.floor((pointer.x / viewW) * (HEIGHT_BINS - 1));
          const radiusBins = Math.max(6, Math.round((52 / viewW) * HEIGHT_BINS));
          const pointerFromBottom = Math.max(0, viewH - pointer.y);
          let ejectedMass = 0;

          for (let b = centerBin - radiusBins; b <= centerBin + radiusBins; b++) {
            if (b < 0 || b >= HEIGHT_BINS) continue;
            const tot = totalHeightAtBin(b);
            if (tot <= pointerFromBottom * 0.72 + 2.0) continue;

            const distNorm = Math.abs(b - centerBin) / radiusBins;
            const falloff = 1 - distNorm * distNorm;
            const carveAmt = Math.min(tot - 1.5, falloff * dt * 58);

            // Carve powder first, then settled base
            const fromPowder = Math.min(powderH[b], carveAmt);
            powderH[b] -= fromPowder;
            const rem = carveAmt - fromPowder;
            if (rem > 0) {
              settledH[b] = Math.max(1.5, settledH[b] - rem);
            }
            energy[b] = Math.min(1, energy[b] + falloff * 0.55);
            ejectedMass += carveAmt;

            // Push part of snow laterally into side berms
            const sideDir = b >= centerBin ? 1 : -1;
            const bermBin = Math.max(
              0,
              Math.min(HEIGHT_BINS - 1, centerBin + sideDir * (radiusBins + 3))
            );
            powderH[bermBin] = Math.min(
              maxPowder,
              powderH[bermBin] + carveAmt * 0.32
            );
          }

          if (ejectedMass > 0.15) {
            const clumpCount = Math.min(5, 1 + Math.floor(ejectedMass * 0.35));
            for (let c = 0; c < clumpCount; c++) {
              emitBallisticGrain(
                pointer.x + (Math.random() - 0.5) * 26,
                Math.min(viewH - 3, pointer.y),
                pointer.vx * 0.32 + (Math.random() - 0.5) * 95,
                -65 - Math.random() * 125 - Math.min(80, speedMag * 0.15),
                2.6 + Math.random() * 3.8,
                0.35
              );
            }
          }
        }
      }

      // Wind saltation: strong wind erodes exposed peaks into low-skimming spindrift
      const windMag = Math.abs(globalWind);
      if (windMag > 26 && !reducedMotion) {
        const windDir = Math.sign(globalWind);
        const saltationProb = Math.min(0.65, (windMag - 26) * 0.015);
        if (Math.random() < saltationProb) {
          const sampleBin = Math.floor(Math.random() * (HEIGHT_BINS - 4)) + 2;
          const hHere = totalHeightAtBin(sampleBin);
          if (hHere > 12 && powderH[sampleBin] > 1.5) {
            const eroded = Math.min(powderH[sampleBin], 0.45);
            powderH[sampleBin] -= eroded;
            energy[sampleBin] = Math.min(1, energy[sampleBin] + 0.35);
            const sx = (sampleBin / (HEIGHT_BINS - 1)) * viewW;
            emitBallisticGrain(
              sx,
              viewH - hHere - 1,
              windDir * (45 + windMag * 1.4 + Math.random() * 45),
              -18 - Math.random() * 38,
              2.2 + Math.random() * 2.6,
              0.38
            );
          }
        }
      }

      let activeRenderCount = 0;

      // Update falling & slope-sliding particles
      for (let i = 0; i < activeFlakes; i++) {
        const depth = pDepth[i];
        const seed = pSeed[i];

        if (pState[i] === STATE_FALLING) {
          // Coherent spatial curl-like turbulence + global wind
          const eddy =
            Math.sin(px[i] * 0.005 + elapsed * 0.8 + seed * 3.1) *
            Math.cos(py[i] * 0.006 - elapsed * 0.45) *
            22;
          const sway =
            Math.sin(elapsed * pSwayFreq[i] + seed * 6.283) * pSwayAmp[i];

          const targetVx =
            (globalWind * (0.45 + 0.72 * depth) + eddy + sway) * speedScale;
          pVx[i] += (targetVx - pVx[i]) * Math.min(1, dt * 3.5);

          let vy = pVy[i] * speedScale;

          // Pointer aerodynamic wake
          if (pointer.active && !reducedMotion) {
            const dx = px[i] - pointer.x;
            const dy = py[i] - pointer.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < 15625 && d2 > 1) {
              const dist = Math.sqrt(d2);
              const force = (1 - dist / 125) * (0.45 + 0.55 * depth);
              pVx[i] += (dx / dist) * force * 180 * dt + pointer.vx * force * 0.22 * dt;
              vy += (dy / dist) * force * 42 + pointer.vy * force * 0.08;
            }
          }

          px[i] += pVx[i] * dt;
          py[i] += vy * dt;

          if (px[i] < -40) px[i] += viewW + 80;
          else if (px[i] > viewW + 40) px[i] -= viewW + 80;

          const bin = Math.max(
            0,
            Math.min(HEIGHT_BINS - 1, Math.round((px[i] / viewW) * (HEIGHT_BINS - 1)))
          );
          const localH = totalHeightAtBin(bin);
          const groundY = viewH - localH;

          if (py[i] >= groundY) {
            if (depth < 0.30) {
              depositBg(bin, pMass[i] * depositScale * 0.85, maxH * 1.15);
              spawnFlake(i, false);
            } else {
              const slope = localSlopeAtBin(bin, binWidthPx);
              // On sloped snow, flake slides downhill before settling into troughs!
              if (!reducedMotion && (Math.abs(slope) > 0.14 || Math.abs(pVx[i]) > 34)) {
                pState[i] = STATE_SLIDING;
                py[i] = groundY - 0.5;
                pVx[i] = pVx[i] * 0.35 - slope * 95;
                pSlideTimer[i] = 0.35 + Math.random() * 0.55;
                energy[bin] = Math.min(1, energy[bin] + 0.18);
              } else {
                depositPowder(bin, pMass[i] * depositScale, maxH);
                spawnFlake(i, false);
              }
            }
          }
        } else {
          // STATE_SLIDING: tumbling/avalanching along the snowbank surface
          const bin = Math.max(
            0,
            Math.min(HEIGHT_BINS - 1, Math.round((px[i] / viewW) * (HEIGHT_BINS - 1)))
          );
          const slope = localSlopeAtBin(bin, binWidthPx);

          // Downhill gravity component + wind shear + snow friction
          pVx[i] += (-slope * 420 + globalWind * 0.35) * dt;
          pVx[i] *= Math.exp(-4.6 * dt);
          px[i] += pVx[i] * dt;

          if (px[i] < 0) px[i] = 0;
          else if (px[i] > viewW) px[i] = viewW;

          const surfaceH = sampleTotalHeight(px[i]);
          py[i] = viewH - surfaceH - 0.5;
          energy[bin] = Math.min(1, energy[bin] + 0.08 * dt * 60);

          pSlideTimer[i] -= dt;
          if (
            pSlideTimer[i] <= 0 ||
            (Math.abs(pVx[i]) < 9 && Math.abs(slope) < 0.14)
          ) {
            const settleBin = Math.max(
              0,
              Math.min(HEIGHT_BINS - 1, Math.round((px[i] / viewW) * (HEIGHT_BINS - 1)))
            );
            depositPowder(settleBin, pMass[i] * depositScale, maxH);
            spawnFlake(i, false);
          }
        }

        const base = activeRenderCount * FLOATS_PER_PARTICLE;
        gpuData[base] = px[i];
        gpuData[base + 1] = py[i];
        gpuData[base + 2] = pSize[i];
        gpuData[base + 3] = pAlpha[i];
        gpuData[base + 4] = depth;
        gpuData[base + 5] = seed;
        activeRenderCount++;
      }

      // Update ballistic spindrift & cursor-kicked snow clumps (mass-conserving re-accumulation!)
      for (let s = 0; s < BALLISTIC_SLOTS; s++) {
        if (!bActive[s]) continue;
        const idx = MAX_PARTICLES + s;

        pVy[idx] += 320 * dt; // Gravity
        pVx[idx] += (globalWind * 0.45 - pVx[idx] * 1.4) * dt;
        pVy[idx] *= Math.exp(-0.65 * dt);

        px[idx] += pVx[idx] * dt;
        py[idx] += pVy[idx] * dt;

        if (px[idx] < -20 || px[idx] > viewW + 20) {
          bActive[s] = 0;
          continue;
        }

        const bin = Math.max(
          0,
          Math.min(HEIGHT_BINS - 1, Math.round((px[idx] / viewW) * (HEIGHT_BINS - 1)))
        );
        const groundY = viewH - totalHeightAtBin(bin);

        if (pVy[idx] > 0 && py[idx] >= groundY) {
          depositPowder(bin, pMass[idx], maxH);
          bActive[s] = 0;
          continue;
        }

        const base = activeRenderCount * FLOATS_PER_PARTICLE;
        gpuData[base] = px[idx];
        gpuData[base + 1] = py[idx];
        gpuData[base + 2] = pSize[idx];
        gpuData[base + 3] = pAlpha[idx];
        gpuData[base + 4] = pDepth[idx];
        gpuData[base + 5] = pSeed[idx];
        activeRenderCount++;
      }

      // Snowpack physics: compaction (powder -> settled), angle-of-repose avalanches, & energy decay
      const compactRate = 0.08 * dt;
      for (let i = 0; i < HEIGHT_BINS; i++) {
        const compacted = powderH[i] * compactRate;
        powderH[i] -= compacted;
        settledH[i] = Math.min(maxH, settledH[i] + compacted);
        energy[i] *= Math.pow(0.28, dt);
      }

      // Fresh powder has gentler repose slope than packed base snow
      const powderMaxDiff = Math.max(0.18, binWidthPx * 0.36);
      const settledMaxDiff = Math.max(0.28, binWidthPx * 0.58);
      relaxLayer(powderH, powderMaxDiff, 0.30, true);
      relaxLayer(settledH, settledMaxDiff, 0.20, false);
      relaxLayer(bgH, settledMaxDiff * 0.85, 0.22, false);

      // Pack 4 physics channels into RGBA height texture
      for (let i = 0; i < HEIGHT_BINS; i++) {
        const tot = Math.min(maxH, settledH[i] + powderH[i]);
        const o = i * 4;
        heightPixels[o] = Math.max(0, Math.min(255, Math.round((tot / maxH) * 255)));
        heightPixels[o + 1] = Math.max(
          0,
          Math.min(255, Math.round((powderH[i] / maxPowder) * 255))
        );
        heightPixels[o + 2] = Math.max(
          0,
          Math.min(255, Math.round((bgH[i] / maxH) * 255))
        );
        heightPixels[o + 3] = Math.max(
          0,
          Math.min(255, Math.round(energy[i] * 255))
        );
      }

      // --- WebGL Draw Pass ---
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      const isDarkVal = isDarkRef.current ? 1.0 : 0.0;

      // 1. Draw Physics-Simulated Bottom Snowbank
      const sb = sbLocs();
      if (sb && quadBuffer && heightTex) {
        gl.useProgram(snowbankProgram);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, heightTex);
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGBA,
          HEIGHT_BINS,
          1,
          0,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          heightPixels
        );

        gl.uniform1i(sb.uHeightTex, 0);
        gl.uniform2f(sb.uViewport, viewW, viewH);
        gl.uniform1f(sb.uDpr, dpr);
        gl.uniform1f(sb.uMaxHeight, maxH);
        gl.uniform1f(sb.uMaxPowder, maxPowder);
        gl.uniform1f(sb.uTime, elapsed);
        gl.uniform1f(sb.uIsDark, isDarkVal);
        gl.uniform1f(sb.uTexelWidth, 1.0 / HEIGHT_BINS);

        gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
        gl.enableVertexAttribArray(sb.aPos);
        gl.vertexAttribPointer(sb.aPos, 2, gl.FLOAT, false, 0, 0);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        gl.disableVertexAttribArray(sb.aPos);
      }

      // 2. Draw Falling, Sliding, & Ballistic Snow Particles
      const pt = ptLocs();
      if (pt && particleBuffer && activeRenderCount > 0) {
        gl.useProgram(particleProgram);
        gl.uniform2f(pt.uViewport, viewW, viewH);
        gl.uniform1f(pt.uDpr, dpr);
        gl.uniform1f(pt.uTime, elapsed);
        gl.uniform1f(pt.uIsDark, isDarkVal);

        gl.bindBuffer(gl.ARRAY_BUFFER, particleBuffer);
        gl.bufferSubData(
          gl.ARRAY_BUFFER,
          0,
          gpuData.subarray(0, activeRenderCount * FLOATS_PER_PARTICLE)
        );

        const stride = FLOATS_PER_PARTICLE * 4;
        gl.enableVertexAttribArray(pt.aPos);
        gl.vertexAttribPointer(pt.aPos, 2, gl.FLOAT, false, stride, 0);
        gl.enableVertexAttribArray(pt.aSize);
        gl.vertexAttribPointer(pt.aSize, 1, gl.FLOAT, false, stride, 8);
        gl.enableVertexAttribArray(pt.aAlpha);
        gl.vertexAttribPointer(pt.aAlpha, 1, gl.FLOAT, false, stride, 12);
        gl.enableVertexAttribArray(pt.aDepth);
        gl.vertexAttribPointer(pt.aDepth, 1, gl.FLOAT, false, stride, 16);
        gl.enableVertexAttribArray(pt.aSeed);
        gl.vertexAttribPointer(pt.aSeed, 1, gl.FLOAT, false, stride, 20);

        gl.drawArrays(gl.POINTS, 0, activeRenderCount);

        gl.disableVertexAttribArray(pt.aPos);
        gl.disableVertexAttribArray(pt.aSize);
        gl.disableVertexAttribArray(pt.aAlpha);
        gl.disableVertexAttribArray(pt.aDepth);
        gl.disableVertexAttribArray(pt.aSeed);
      }
    };

    rafId = requestAnimationFrame(stepAndRender);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("blur", onPointerLeave);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      canvas.removeEventListener("webglcontextrestored", handleContextRestored);

      if (quadBuffer) gl.deleteBuffer(quadBuffer);
      if (particleBuffer) gl.deleteBuffer(particleBuffer);
      if (heightTex) gl.deleteTexture(heightTex);
      if (snowbankProgram) gl.deleteProgram(snowbankProgram);
      if (particleProgram) gl.deleteProgram(particleProgram);
    };
  }, [mounted, snowEnabled]);

  if (!mounted || !snowEnabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-20 pointer-events-none h-full w-full select-none"
    />
  );
}
