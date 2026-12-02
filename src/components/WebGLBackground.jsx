import { useEffect, useRef } from "react";
import { clamp01 } from "../utils/scrollMath";

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 v_uv;

  uniform vec2 u_resolution;
  uniform vec2 u_mouse;
  uniform float u_mix;
  uniform float u_time;
  uniform float u_hasTraffic;
  uniform float u_hasWpkoi;
  uniform sampler2D u_trafficTex;
  uniform sampler2D u_wpkoiTex;

  vec2 coverUv(vec2 uv, vec2 res, float texAspect) {
    float screenAspect = res.x / max(1.0, res.y);
    vec2 scaled = uv - 0.5;
    if (screenAspect > texAspect) {
      scaled.y *= texAspect / screenAspect;
    } else {
      scaled.x *= screenAspect / texAspect;
    }
    return vec2(scaled.x + 0.5, 1.0 - (scaled.y + 0.5));
  }

  void main() {
    vec2 pixel = gl_FragCoord.xy;
    float cellSize = 6.0;
    vec2 cellIndex = floor(pixel / cellSize);
    vec2 cellCenter = (cellIndex + 0.5) * cellSize;
    vec2 cellUv = cellCenter / u_resolution;

    vec2 videoUv = coverUv(cellUv, u_resolution, 16.0 / 9.0);

    vec3 trafficColor = u_hasTraffic > 0.5
      ? texture2D(u_trafficTex, videoUv).rgb
      : vec3(0.08, 0.05, 0.03);
    vec3 wpkoiColor = u_hasWpkoi > 0.5
      ? texture2D(u_wpkoiTex, videoUv).rgb
      : vec3(0.08);

    vec3 sampled = mix(trafficColor, wpkoiColor, u_mix);
    float luma = dot(sampled, vec3(0.299, 0.587, 0.114));

    // Distance to live mouse spotlight (GL coords have Y=0 at bottom)
    vec2 mousePx = vec2(u_mouse.x * u_resolution.x, (1.0 - u_mouse.y) * u_resolution.y);
    float dist = distance(cellCenter, mousePx);
    float radius = min(u_resolution.x, u_resolution.y) * 0.34;
    float spotlight = smoothstep(radius, 0.0, dist);

    // Subtle ambient center glow in hero so traffic lights show immediately
    vec2 heroCenter = vec2(0.50 * u_resolution.x, 0.44 * u_resolution.y);
    float heroGlow = (1.0 - u_mix) * smoothstep(radius * 1.15, 0.0, distance(cellCenter, heroCenter)) * 0.85;

    float spot = clamp(max(spotlight, heroGlow), 0.0, 1.0);

    // Halftone dot radius driven by video luminance + spotlight
    float baseDot = mix(0.14, 0.44, pow(luma, 1.15)) * (0.38 + 0.92 * spot);
    float d = length((pixel - cellCenter) / cellSize);
    float dotMask = 1.0 - smoothstep(baseDot - 0.12, baseDot + 0.08, d);

    // Tint: warm amber/cream in Hero traffic, subtle neutral/warm tint in WPKOI
    vec3 heroTint = mix(vec3(0.75, 0.56, 0.36), sampled * 1.35 + vec3(0.15, 0.08, 0.02), 0.65);
    vec3 wpkoiTint = vec3(luma * 0.72 + 0.16);
    vec3 dotColor = mix(heroTint, wpkoiTint, u_mix);

    // Subtle static background grid visibility even outside spotlight
    float ambientGrid = 0.055 * (1.0 - smoothstep(0.12, 0.25, d));

    vec3 bg = vec3(0.051, 0.051, 0.051); // #0D0D0D
    vec3 finalColor = bg + dotColor * dotMask * (0.28 + 0.72 * spot) + vec3(ambientGrid);

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

function compileShader(gl, type, source) {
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

function createVideoElement(src) {
  const video = document.createElement("video");
  video.src = src;
  video.loop = true;
  video.muted = true;
  video.playsInline = true;
  video.preload = "auto";
  video.crossOrigin = "anonymous";
  return video;
}

function createPlaceholderTexture(gl) {
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.RGBA,
    1,
    1,
    0,
    gl.RGBA,
    gl.UNSIGNED_BYTE,
    new Uint8Array([20, 20, 20, 255]),
  );
  return tex;
}

function WebGLBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      powerPreference: "high-performance",
    });
    if (!gl) return undefined;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return undefined;

    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return undefined;

    gl.useProgram(program);

    const posBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const aPos = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "u_resolution");
    const uMouse = gl.getUniformLocation(program, "u_mouse");
    const uMix = gl.getUniformLocation(program, "u_mix");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uHasTraffic = gl.getUniformLocation(program, "u_hasTraffic");
    const uHasWpkoi = gl.getUniformLocation(program, "u_hasWpkoi");
    const uTrafficTex = gl.getUniformLocation(program, "u_trafficTex");
    const uWpkoiTex = gl.getUniformLocation(program, "u_wpkoiTex");

    const trafficTex = createPlaceholderTexture(gl);
    const wpkoiTex = createPlaceholderTexture(gl);

    const trafficVideo = createVideoElement("/assets/videos/traffic.mp4");
    const wpkoiVideo = createVideoElement("/assets/videos/wpkoi-bg.mp4");

    trafficVideo.play().catch(() => {});
    wpkoiVideo.play().catch(() => {});

    const targetMouse = { x: 0.5, y: 0.56 };
    const currentMouse = { x: 0.5, y: 0.56 };

    const handleMouseMove = (event) => {
      targetMouse.x = event.clientX / Math.max(1, window.innerWidth);
      targetMouse.y = event.clientY / Math.max(1, window.innerHeight);
    };

    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    handleResize();
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    let rafId;
    const startTime = performance.now();

    const render = (now) => {
      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.14;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.14;

      const introEl = document.getElementById("introduce");
      const heroEnd = introEl
        ? introEl.offsetHeight * 0.72
        : window.innerHeight * 1.4;
      const mixFactor = clamp01((window.scrollY - heroEnd * 0.35) / Math.max(1, heroEnd * 0.5));

      let hasTraffic = 0;
      if (trafficVideo.readyState >= 2) {
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, trafficTex);
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGBA,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          trafficVideo,
        );
        hasTraffic = 1;
      }

      let hasWpkoi = 0;
      if (wpkoiVideo.readyState >= 2) {
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, wpkoiTex);
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGBA,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          wpkoiVideo,
        );
        hasWpkoi = 1;
      }

      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uMouse, currentMouse.x, currentMouse.y);
      gl.uniform1f(uMix, mixFactor);
      gl.uniform1f(uTime, (now - startTime) * 0.001);
      gl.uniform1f(uHasTraffic, hasTraffic);
      gl.uniform1f(uHasWpkoi, hasWpkoi);
      gl.uniform1i(uTrafficTex, 0);
      gl.uniform1i(uWpkoiTex, 1);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      trafficVideo.pause();
      trafficVideo.removeAttribute("src");
      trafficVideo.load();
      wpkoiVideo.pause();
      wpkoiVideo.removeAttribute("src");
      wpkoiVideo.load();
      gl.deleteTexture(trafficTex);
      gl.deleteTexture(wpkoiTex);
      gl.deleteBuffer(posBuffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="webgl-halftone-canvas"
      aria-hidden="true"
    />
  );
}

export default WebGLBackground;
