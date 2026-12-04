export const clamp01 = (value: number) => Math.min(Math.max(value, 0), 1);
export const progress = (t: number, from: number, length: number) => clamp01((t - from) / length);
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
export const easeOut = (t: number) => 1 - (1 - t) ** 3;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
