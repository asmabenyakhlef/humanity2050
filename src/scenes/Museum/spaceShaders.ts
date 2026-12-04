"use client";

import { AdditiveBlending, Color, DoubleSide, Vector3, type ShaderMaterialParameters } from "three";

const uvVertex = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const haloFragment = `
uniform vec3 uColor;
varying vec2 vUv;
void main() {
  float d = length(vUv - 0.5) * 2.0;
  float glow = pow(max(1.0 - d, 0.0), 2.6);
  gl_FragColor = vec4(uColor, glow);
}`;

export function sunHaloParameters(color: string, strength: number): ShaderMaterialParameters {
  return {
    uniforms: { uColor: { value: new Color(color).multiplyScalar(strength) } },
    vertexShader: uvVertex,
    fragmentShader: haloFragment,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  };
}

const portalFragment = `
uniform vec3 uColor;
uniform float uTime;
varying vec2 vUv;
void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  float a = atan(p.y, p.x);
  float swirl = sin(a * 5.0 + r * 14.0 - uTime * 2.5) * 0.5 + 0.5;
  float alpha = smoothstep(1.0, 0.15, r) * (0.3 + 0.7 * swirl);
  gl_FragColor = vec4(uColor * (0.6 + swirl), alpha * 0.85);
}`;

export function portalParameters(color: string, strength: number): ShaderMaterialParameters {
  return {
    uniforms: { uColor: { value: new Color(color).multiplyScalar(strength) }, uTime: { value: 0 } },
    vertexShader: uvVertex,
    fragmentShader: portalFragment,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    side: DoubleSide,
  };
}

const noise = `
float hash(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
float noise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y),
    f.z);
}
float fbm(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p *= 2.03;
    a *= 0.5;
  }
  return v;
}`;

const globeVertex = `
varying vec3 vLocal;
varying vec3 vNormal;
varying vec3 vWorld;
void main() {
  vLocal = normalize(position);
  vNormal = normalize(mat3(modelMatrix) * normal);
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}`;

const earthFragment = `
uniform vec3 uSun;
uniform vec3 uOcean;
uniform vec3 uDeep;
uniform vec3 uLand;
uniform vec3 uDesert;
uniform vec3 uIce;
uniform vec3 uAtmosphere;
varying vec3 vLocal;
varying vec3 vNormal;
varying vec3 vWorld;
${noise}
void main() {
  float h = fbm(vLocal * 2.4);
  float land = smoothstep(0.5, 0.53, h);
  vec3 sea = mix(uDeep, uOcean, smoothstep(0.3, 0.5, h));
  vec3 ground = mix(uLand, uDesert, smoothstep(0.45, 0.75, fbm(vLocal * 6.0 + 3.0)));
  vec3 color = mix(sea, ground, land);
  color = mix(color, uIce, smoothstep(0.78, 0.86, abs(vLocal.y) + h * 0.12));
  vec3 n = normalize(vNormal);
  float light = max(dot(n, normalize(uSun)), 0.0);
  float rim = pow(1.0 - max(dot(n, normalize(cameraPosition - vWorld)), 0.0), 3.0);
  gl_FragColor = vec4(color * (0.06 + light) + uAtmosphere * rim * (0.25 + light), 1.0);
}`;

const cloudFragment = `
uniform vec3 uSun;
uniform vec3 uColor;
uniform float uTime;
varying vec3 vLocal;
varying vec3 vNormal;
varying vec3 vWorld;
${noise}
void main() {
  float c = smoothstep(0.52, 0.72, fbm(vLocal * 3.2 + vec3(uTime * 0.02, 0.0, 0.0)));
  float light = max(dot(normalize(vNormal), normalize(uSun)), 0.0);
  gl_FragColor = vec4(uColor * (0.08 + light), c * 0.8);
}`;

type EarthColors = { ocean: string; deep: string; land: string; desert: string; ice: string; cloud: string; atmosphere: string };

export function earthParameters(colors: EarthColors, sun: Vector3): ShaderMaterialParameters {
  return {
    uniforms: {
      uSun: { value: sun },
      uOcean: { value: new Color(colors.ocean) },
      uDeep: { value: new Color(colors.deep) },
      uLand: { value: new Color(colors.land) },
      uDesert: { value: new Color(colors.desert) },
      uIce: { value: new Color(colors.ice) },
      uAtmosphere: { value: new Color(colors.atmosphere) },
    },
    vertexShader: globeVertex,
    fragmentShader: earthFragment,
  };
}

export function cloudParameters(color: string, sun: Vector3): ShaderMaterialParameters {
  return {
    uniforms: { uSun: { value: sun }, uColor: { value: new Color(color) }, uTime: { value: 0 } },
    vertexShader: globeVertex,
    fragmentShader: cloudFragment,
    transparent: true,
    depthWrite: false,
  };
}
