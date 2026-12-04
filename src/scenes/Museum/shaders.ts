"use client";

import { AdditiveBlending, Color, DoubleSide, type ShaderMaterial, type ShaderMaterialParameters } from "three";

export function setUniform(material: ShaderMaterial | null, name: string, value: number) {
  const uniform = material?.uniforms[name];
  if (uniform) uniform.value = value;
}

const beamVertex = `
uniform float uHeight;
varying float vY;
varying vec3 vNormal;
varying vec3 vView;
void main() {
  vY = position.y / uHeight + 0.5;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;

const beamFragment = `
uniform vec3 uColor;
uniform float uOpacity;
varying float vY;
varying vec3 vNormal;
varying vec3 vView;
void main() {
  float edge = pow(abs(dot(vNormal, vView)), 1.5);
  float fade = smoothstep(0.0, 0.35, vY) * mix(0.2, 1.0, vY);
  gl_FragColor = vec4(uColor, uOpacity * edge * fade);
}`;

export function beamParameters(color: string, opacity: number, height: number): ShaderMaterialParameters {
  return {
    uniforms: { uColor: { value: new Color(color) }, uOpacity: { value: opacity }, uHeight: { value: height } },
    vertexShader: beamVertex,
    fragmentShader: beamFragment,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    side: DoubleSide,
  };
}

const dustVertex = `
uniform float uTime;
uniform float uHeight;
uniform float uSize;
uniform float uPixelRatio;
uniform float uRise;
uniform float uSway;
attribute float aSeed;
varying float vAlpha;
void main() {
  vec3 p = position;
  p.y = mod(p.y + uTime * uRise * (0.5 + aSeed), uHeight);
  p.x += sin(uTime * 0.3 + aSeed * 6.283) * uSway;
  p.z += cos(uTime * 0.23 + aSeed * 12.0) * uSway;
  float h = p.y / uHeight;
  vAlpha = smoothstep(0.0, 0.15, h) * (1.0 - smoothstep(0.75, 1.0, h)) * (0.35 + 0.65 * aSeed);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = uSize * uPixelRatio * (0.4 + aSeed) / -mv.z;
  gl_Position = projectionMatrix * mv;
}`;

const dustFragment = `
uniform vec3 uColor;
uniform float uOpacity;
varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - 0.5);
  gl_FragColor = vec4(uColor, smoothstep(0.5, 0.0, d) * vAlpha * uOpacity);
}`;

type DustOptions = { color: string; opacity: number; height: number; size: number; rise: number; sway: number; pixelRatio: number };

export function dustParameters({ color, opacity, height, size, rise, sway, pixelRatio }: DustOptions): ShaderMaterialParameters {
  return {
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new Color(color) },
      uOpacity: { value: opacity },
      uHeight: { value: height },
      uSize: { value: size },
      uRise: { value: rise },
      uSway: { value: sway },
      uPixelRatio: { value: pixelRatio },
    },
    vertexShader: dustVertex,
    fragmentShader: dustFragment,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  };
}

const haloVertex = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const haloFragment = `
uniform vec3 uColor;
uniform float uOpacity;
varying vec2 vUv;
void main() {
  float d = length(vUv - 0.5) * 2.0;
  gl_FragColor = vec4(uColor, pow(max(0.0, 1.0 - d), 2.5) * uOpacity);
}`;

export function haloParameters(color: string, opacity: number): ShaderMaterialParameters {
  return {
    uniforms: { uColor: { value: new Color(color) }, uOpacity: { value: opacity } },
    vertexShader: haloVertex,
    fragmentShader: haloFragment,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  };
}

const warpVertex = `
uniform float uTime;
uniform float uSpeed;
uniform float uDepth;
uniform float uStretch;
attribute float aEnd;
attribute float aSeed;
varying float vAlpha;
void main() {
  vec3 p = position;
  float head = -uDepth + mod(p.z + uTime * uSpeed * (0.6 + aSeed), uDepth);
  p.z = head - aEnd * uStretch * (0.5 + aSeed);
  vAlpha = smoothstep(-uDepth, -uDepth * 0.6, head) * (1.0 - aEnd * 0.85);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`;

const warpFragment = `
uniform vec3 uColor;
uniform float uIntensity;
varying float vAlpha;
void main() {
  gl_FragColor = vec4(uColor, vAlpha * uIntensity);
}`;

export function warpParameters(color: string, glow: number, speed: number, depth: number): ShaderMaterialParameters {
  return {
    uniforms: {
      uTime: { value: 0 },
      uSpeed: { value: speed },
      uDepth: { value: depth },
      uStretch: { value: 0 },
      uIntensity: { value: 0 },
      uColor: { value: new Color(color).multiplyScalar(glow) },
    },
    vertexShader: warpVertex,
    fragmentShader: warpFragment,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: AdditiveBlending,
  };
}

const hologramVertex = `
varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vView;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  vNormal = normalize(mat3(modelMatrix) * normal);
  vView = normalize(cameraPosition - world.xyz);
  gl_Position = projectionMatrix * viewMatrix * world;
}`;

const hologramFragment = `
uniform vec3 uColor;
uniform float uTime;
uniform float uOpacity;
uniform float uBase;
uniform float uRise;
uniform float uPulse;
uniform float uScan;
uniform float uScanSpeed;
uniform float uFlicker;
uniform float uFresnel;
uniform float uGlow;
varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vView;
void main() {
  float height = vWorld.y - uBase;
  if (height > uRise) discard;
  float rim = pow(1.0 - abs(dot(normalize(vNormal), vView)), uFresnel);
  float scan = 0.6 + 0.4 * sin(height * uScan - uTime * uScanSpeed);
  float flicker = 1.0 - uFlicker * step(0.9, fract(sin(floor(uTime * 20.0) * 12.9898) * 43758.5453));
  float edge = smoothstep(uRise - 0.06, uRise, height);
  vec3 color = uColor * uGlow * (0.3 + rim * 1.4 + edge * 2.0) * (1.0 + uPulse);
  gl_FragColor = vec4(color * scan * flicker, (0.2 + rim * 0.8 + edge) * scan * uOpacity);
}`;

export function hologramParameters(color: string, options: { scan: number; scanSpeed: number; flicker: number; fresnel: number; glow: number }): ShaderMaterialParameters {
  return {
    uniforms: {
      uColor: { value: new Color(color) },
      uTime: { value: 0 },
      uOpacity: { value: 0 },
      uBase: { value: 0 },
      uRise: { value: 0 },
      uPulse: { value: 0 },
      uScan: { value: options.scan },
      uScanSpeed: { value: options.scanSpeed },
      uFlicker: { value: options.flicker },
      uFresnel: { value: options.fresnel },
      uGlow: { value: options.glow },
    },
    vertexShader: hologramVertex,
    fragmentShader: hologramFragment,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  };
}
