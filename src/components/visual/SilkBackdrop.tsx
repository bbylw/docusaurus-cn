import {useEffect, useRef, useState, type ReactNode} from 'react';
import clsx from 'clsx';
import styles from './SilkBackdrop.module.css';

type SilkBackdropProps = {
  variant?: 'hero' | 'cta';
  seed?: number;
  className?: string;
};

const VERTEX_SHADER = `
attribute vec2 p;
void main() {
  gl_Position = vec4(p, 0.0, 1.0);
}
`;

/*
 * Luminous silk: a low-cost WebGL field of wide satin bands.
 * Obsidian-midnight, persimmon / apricot / moonlit slate-steel sheen and grain.
 */
const FRAGMENT_SHADER = `
precision mediump float;
uniform vec2 R;
uniform float T;
uniform float S;
uniform vec2 P;
uniform float M;

float h(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float n(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(h(i), h(i + vec2(1.0, 0.0)), f.x),
    mix(h(i + vec2(0.0, 1.0)), h(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float fb(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 3; i++) {
    v += a * n(p);
    p = p * 2.03 + vec2(4.7, 1.3);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 u = (gl_FragCoord.xy * 2.0 - R) / min(R.x, R.y);
  u.x -= mix(0.62, 0.02, M);
  u.y += mix(0.02, -0.03, M);
  u += P * 0.055;

  float angle = 0.42 + S * 0.19;
  float cs = cos(angle);
  float sn = sin(angle);
  vec2 p = mat2(cs, -sn, sn, cs) * u * 1.15;
  p += vec2(S * 1.31, S * 0.67);

  float t = T * 0.08;
  float f = fb(p * 1.1 + vec2(0.25 * t, -0.15 * t));

  float path = p.y * 1.85
    + 0.34 * sin(p.x * 1.05 + 0.45 * t + S * 1.7)
    + 0.15 * sin(p.x * 2.15 - 0.3 * t + 1.3 + S * 2.3)
    + (f - 0.5) * 0.72;

  float phase = path * 3.14159265 * 1.36;
  float band = sin(phase);
  float body = smoothstep(-0.95, 0.85, band);
  float ribbon = smoothstep(0.04, 1.0, body);

  float s = max(0.0, 1.0 - abs(band));
  float s2 = s * s;
  float s4 = s2 * s2;
  float sheen = s4 * s4 * s;
  float shade = 0.55 + 0.45 * sin(phase + 1.2);

  vec3 base = vec3(0.014, 0.018, 0.036);
  vec3 ember = vec3(1.0, 0.38, 0.18);
  vec3 apricot = vec3(1.0, 0.74, 0.52);
  vec3 steel = vec3(0.44, 0.60, 0.80);
  vec3 ivory = vec3(1.0, 0.95, 0.89);

  float k = fract(path * 0.34 + 0.06 * sin(p.x * 1.5 + 0.3 * t) + S * 0.21 + 0.15);
  vec3 c1 = mix(ember, apricot, smoothstep(0.04, 0.42, k));
  c1 = mix(c1, steel, smoothstep(0.50, 0.96, k) * 0.88);

  vec3 col = base + c1 * ribbon * (0.34 + 0.66 * shade);
  col += mix(apricot, ivory, 0.50) * sheen * 0.76;

  float l = max(0.0, 1.0 - abs(sin(phase * 0.5 + 0.8)));
  float l2 = l * l;
  float l4 = l2 * l2;
  float l9 = l4 * l4 * l;
  float line2 = l9 * l9 * l9;
  col += steel * line2 * ribbon * 0.24;
  col += steel * 0.07 * ribbon * (1.0 - body);

  float maskHero = smoothstep(-1.15, 0.22, u.x) * smoothstep(1.7, 0.32, length(u * vec2(0.5, 0.9)));
  float maskCta = smoothstep(-0.2, 1.0, 1.0 - length(u * vec2(0.67, 0.9)));
  float mask = mix(maskHero, maskCta, M);
  col *= 0.12 + 0.88 * mask;

  float vig = smoothstep(1.8, 0.42, length(u * vec2(0.76, 1.0)));
  col *= mix(0.62, 1.04, vig);

  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  col += (grain - 0.5) * 0.026;

  gl_FragColor = vec4(col, 1.0);
}
`;

function compile(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function SilkBackdrop({
  variant = 'hero',
  seed = 0.0,
  className,
}: SilkBackdropProps): ReactNode {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [fallbackHidden, setFallbackHidden] = useState(false);

  useEffect(() => {
    if (!ready) {
      setFallbackHidden(false);
      return;
    }
    const timer = window.setTimeout(() => setFallbackHidden(true), 900);
    return () => window.clearTimeout(timer);
  }, [ready]);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gl =
      canvas.getContext('webgl', {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: 'low-power',
      }) ?? null;

    if (!gl) {
      canvas.dataset.failed = 'true';
      return;
    }

    const vs = compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    const program = gl.createProgram();
    if (!vs || !fs || !program) {
      canvas.dataset.failed = 'true';
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      canvas.dataset.failed = 'true';
      return;
    }
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, 'R');
    const uTime = gl.getUniformLocation(program, 'T');
    const uSeed = gl.getUniformLocation(program, 'S');
    const uPointer = gl.getUniformLocation(program, 'P');
    const uVariant = gl.getUniformLocation(program, 'M');

    const isCta = variant === 'cta' ? 1 : 0;
    gl.uniform1f(uSeed, seed);
    gl.uniform1f(uVariant, isCta);

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const initRect = host.getBoundingClientRect();
    let visible = initRect.bottom > -120 && initRect.top < window.innerHeight + 120;
    let raf = 0;
    let running = false;
    let pointerAttached = false;
    let activeTime = 0;
    let lastFrame = 0;
    let pointerTargetX = 0;
    let pointerTargetY = 0;
    let pointerX = 0;
    let pointerY = 0;

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      pointerTargetX = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerTargetY = (event.clientY / window.innerHeight - 0.5) * -2;
    };

    const attachPointer = () => {
      if (!finePointer || reduced || pointerAttached) return;
      pointerAttached = true;
      window.addEventListener('pointermove', onPointerMove, {passive: true});
    };

    const detachPointer = () => {
      if (!pointerAttached) return;
      pointerAttached = false;
      window.removeEventListener('pointermove', onPointerMove);
    };

    const resize = () => {
      const rect = host.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width));
      const height = Math.max(1, Math.round(rect.height));
      const rawScale = Math.min(window.devicePixelRatio || 1, 0.85);
      const targetW = Math.min(960, Math.max(1, Math.round(width * rawScale)));
      const scale = targetW / width;
      const nextW = targetW;
      const nextH = Math.max(1, Math.round(height * scale));
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };

    let markedReady = false;
    const draw = () => {
      gl.uniform1f(uTime, activeTime * 0.75);
      gl.uniform2f(uPointer, pointerX, pointerY);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!markedReady) {
        markedReady = true;
        setReady(true);
      }
    };

    const tick = (now: number) => {
      if (!running) return;
      const delta = Math.min(50, lastFrame ? now - lastFrame : 16.67);
      lastFrame = now;
      activeTime += delta / 1000;
      const k = 1 - Math.exp(-delta * 0.0032);
      pointerX += (pointerTargetX - pointerX) * k;
      pointerY += (pointerTargetY - pointerY) * k;
      draw();
      raf = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || reduced || !visible || document.hidden) return;
      running = true;
      lastFrame = 0;
      attachPointer();
      raf = window.requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      detachPointer();
      window.cancelAnimationFrame(raf);
    };

    resize();
    if (reduced) {
      activeTime = 25;
      draw();
    } else {
      // Render first frame right away so backdrop is populated when scrolled into view.
      draw();
      if (visible) start();
    }

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reduced || !running) draw();
    });
    resizeObserver.observe(host);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
        if (visible) start();
        else stop();
      },
      {rootMargin: '120px 0px', threshold: 0.01},
    );
    intersectionObserver.observe(host);

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };
    document.addEventListener('visibilitychange', onVisibility);

    const onContextLost = (event: Event) => {
      event.preventDefault();
      stop();
      markedReady = false;
      canvas.dataset.failed = 'true';
      setReady(false);
    };
    const onContextRestored = () => {
      markedReady = false;
      canvas.dataset.failed = 'true';
      setReady(false);
    };
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [variant, seed]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={clsx(
        styles.root,
        variant === 'cta' && styles.cta,
        fallbackHidden && styles.rootReady,
        className,
      )}>
      <div className={styles.fallback} />
      <canvas
        ref={canvasRef}
        onTransitionEnd={() => {
          if (ready) setFallbackHidden(true);
        }}
        className={clsx(styles.canvas, ready && styles.canvasReady)}
      />
    </div>
  );
}