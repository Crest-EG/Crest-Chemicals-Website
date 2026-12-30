import { liquidTrace } from "./liquid-trace";

const vertex = `#version 300 es
out vec2 uv;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  uv = vec2(p.x, 1.0 - p.y);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

// LiquidDrag's lens, dispersion and travelling highlight, applied to page textures.
const fragment = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 fragColor;
uniform sampler2D oldPage, newPage;
uniform float progress, side, velocity, pointerY;
float bell(float x) { return exp(-x * x); }
void main() {
  float amount = smoothstep(0.0, 0.18, min(progress, 1.0 - progress));
  vec2 q = vec2(side > 0.0 ? uv.x : 1.0 - uv.x, uv.y);
  float y = q.y - pointerY;
  float bow = bell(y * 3.45);
  float speed = clamp(velocity, -3.0, 3.0);
  float edge = 1.125 - 1.25 * progress + amount * (0.017 * cos(q.y * 6.28 - 0.45) + 0.035 * speed - 0.185 * tanh(speed * 0.62) * bow);
  float d = q.x - edge;
  float x = d / (1.0 + 0.08 * sin(q.y * 5.4 - progress * 4.0) - 0.16 * bow);
  float lens = bell(x * (14.0 + 2.0 * bow));
  float band = bell(x * 6.2);
  vec2 p = q;
  p.x += (x * 1.22 * lens - 0.004 * sin(x * 48.0) * band + 0.012 * speed * band) * amount;
  p.y += (y * 0.023 * lens + 0.013 * sin(q.y * 7.5 + x * 21.0) * band) * amount;
  float split = (0.006 * lens + 0.0018 * band) * amount;
  float reveal = smoothstep(-0.014, 0.014, d);
  vec2 oldUV = vec2(side > 0.0 ? p.x : 1.0 - p.x, p.y);
  float localX = p.x - (1.0 - progress);
  vec2 newUV = vec2(side > 0.0 ? localX : 1.0 - localX, p.y);
  vec3 a = texture(oldPage, clamp(oldUV, 0.0, 1.0)).rgb;
  vec3 b = texture(newPage, clamp(newUV, 0.0, 1.0)).rgb;
  vec2 shift = vec2(split, 0.0);
  a.r = texture(oldPage, clamp(oldUV - shift, 0.0, 1.0)).r;
  a.b = texture(oldPage, clamp(oldUV + shift, 0.0, 1.0)).b;
  b.r = texture(newPage, clamp(newUV - shift, 0.0, 1.0)).r;
  b.b = texture(newPage, clamp(newUV + shift, 0.0, 1.0)).b;
  vec3 color = mix(a, b, reveal);
  float ridge = x + 0.023 * cos(q.y * 6.28) + 0.008 + 0.008 * sin(q.y * 14.0);
  float gleam = 0.19 * bell(ridge * 63.0) + 0.095 * bell(ridge * 34.0);
  float glint = smoothstep(-1.25, 1.25, speed);
  gleam += mix(0.23, 0.035, glint) * bell((ridge + 0.083) * 90.0);
  gleam += mix(0.052, 0.223, glint) * bell((ridge - 0.134) * 92.0);
  gleam += 0.075 * bell((ridge - 0.207) * 52.0) + 0.061 * bell((ridge + 0.174) * 44.0);
  color += amount * (gleam * (1.0 - color * 0.62) + 0.13 * band * (0.53 - color));
  if (progress <= 0.001) color = texture(oldPage, uv).rgb;
  if (progress >= 0.999) color = texture(newPage, uv).rgb;
  fragColor = vec4(color, 1.0);
}`;

type LiquidProgram = {
  gl: WebGL2RenderingContext;
  program: WebGLProgram;
  textures: WebGLTexture[];
  progress: WebGLUniformLocation | null;
  velocity: WebGLUniformLocation | null;
  pointerY: WebGLUniformLocation | null;
  side: WebGLUniformLocation | null;
};

const programs = new WeakMap<HTMLCanvasElement, LiquidProgram>();

function prepareProgram(canvas: HTMLCanvasElement): LiquidProgram | null {
  const cached = programs.get(canvas);
  if (cached && !cached.gl.isContextLost()) return cached;

  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false });
  if (!gl || gl.isContextLost()) {
    liquidTrace("webgl.context-unavailable", { lost: gl?.isContextLost() ?? false });
    return null;
  }
  liquidTrace("webgl.context-ready", { maxTextureSize: gl.getParameter(gl.MAX_TEXTURE_SIZE) as number });
  function shader(type: number, source: string) {
    const result = gl!.createShader(type);
    if (!result) return null;
    gl!.shaderSource(result, source);
    gl!.compileShader(result);
    if (!gl!.getShaderParameter(result, gl!.COMPILE_STATUS)) {
      liquidTrace("webgl.shader-failed", { stage: type === gl!.VERTEX_SHADER ? "vertex" : "fragment", log: (gl!.getShaderInfoLog(result) || "").slice(0, 500) });
      if (process.env.NODE_ENV === "development") console.warn("Liquid shader:", gl!.getShaderInfoLog(result));
      gl!.deleteShader(result);
      return null;
    }
    return result;
  }
  const vs = shader(gl.VERTEX_SHADER, vertex);
  const fs = shader(gl.FRAGMENT_SHADER, fragment);
  const program = gl.createProgram();
  if (!vs || !fs || !program) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    if (program) gl.deleteProgram(program);
    return null;
  }
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    liquidTrace("webgl.link-failed", { log: (gl.getProgramInfoLog(program) || "").slice(0, 500) });
    if (process.env.NODE_ENV === "development") console.warn("Liquid program:", gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return null;
  }
  const textures: WebGLTexture[] = [];
  for (let i = 0; i < 2; i++) {
    const texture = gl.createTexture();
    if (!texture) {
      textures.forEach((item) => gl.deleteTexture(item));
      gl.deleteProgram(program);
      return null;
    }
    textures.push(texture);
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  }
  const result = {
    gl, program, textures,
    progress: gl.getUniformLocation(program, "progress"),
    velocity: gl.getUniformLocation(program, "velocity"),
    pointerY: gl.getUniformLocation(program, "pointerY"),
    side: gl.getUniformLocation(program, "side"),
  };
  programs.set(canvas, result);
  liquidTrace("webgl.program-ready");
  return result;
}

export function warmLiquidRenderer(canvas: HTMLCanvasElement) {
  prepareProgram(canvas);
}

export function createLiquidRenderer(canvas: HTMLCanvasElement, oldScene: HTMLCanvasElement, newScene: HTMLCanvasElement, direction: "left" | "right", pointerY: number) {
  const state = prepareProgram(canvas);
  if (!state) {
    liquidTrace("webgl.renderer-unavailable");
    return null;
  }
  const { gl, program, textures, progress, velocity } = state;
  gl.useProgram(program);
  [oldScene, newScene].forEach((scene, index) => {
    gl.activeTexture(gl.TEXTURE0 + index);
    gl.bindTexture(gl.TEXTURE_2D, textures[index]);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, scene);
    gl.uniform1i(gl.getUniformLocation(program, index === 0 ? "oldPage" : "newPage"), index);
  });
  const uploadError = gl.getError();
  if (uploadError !== gl.NO_ERROR || gl.isContextLost()) {
    liquidTrace("webgl.upload-failed", { code: uploadError, contextLost: gl.isContextLost() });
    return null;
  }
  gl.uniform1f(state.pointerY, pointerY);
  gl.uniform1f(state.side, direction === "right" ? 1 : -1);
  gl.viewport(0, 0, canvas.width, canvas.height);
  liquidTrace("webgl.textures-uploaded", { width: canvas.width, height: canvas.height, contextLost: gl.isContextLost() });
  return {
    draw(value: number, speed = 0) {
      if (gl.isContextLost()) throw new Error("WebGL context lost during animation");
      gl.uniform1f(progress, value);
      gl.uniform1f(velocity, speed);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    // The program and textures are reused on the next transition.
    dispose() {},
  };
}

