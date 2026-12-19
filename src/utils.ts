import {Easing, interpolate} from 'remotion';

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

/** Monotone cubic (PCHIP) interpolation through [t, v] keys. */
export const curve = (keys: Array<[number, number]>, t: number): number => {
  const n = keys.length;
  if (t <= keys[0][0]) return keys[0][1];
  if (t >= keys[n - 1][0]) return keys[n - 1][1];
  let i = 0;
  while (i < n - 2 && t > keys[i + 1][0]) i++;
  const [t0, v0] = keys[i];
  const [t1, v1] = keys[i + 1];
  const h = t1 - t0;
  const d = (v1 - v0) / h;
  const slope = (k: number): number => {
    const prev = k > 0 ? (keys[k][1] - keys[k - 1][1]) / (keys[k][0] - keys[k - 1][0]) : d;
    const next = k < n - 1 ? (keys[k + 1][1] - keys[k][1]) / (keys[k + 1][0] - keys[k][0]) : d;
    if (prev * next <= 0) return 0;
    const w1 = 2 * (t1 - t0) + (keys[k + 1][0] - keys[k][0]);
    const w2 = (t1 - t0) + 2 * (keys[k][0] - keys[k - 1][0]);
    return (w1 + w2) / (w1 / prev + w2 / next);
  };
  const m0 = i === 0 ? d : slope(i);
  const m1 = i === n - 2 ? d : slope(i + 1);
  const u = (t - t0) / h;
  const u2 = u * u;
  const u3 = u2 * u;
  const h00 = 2 * u3 - 3 * u2 + 1;
  const h10 = u3 - 2 * u2 + u;
  const h01 = -2 * u3 + 3 * u2;
  const h11 = u3 - u2;
  return h00 * v0 + h10 * h * m0 + h01 * v1 + h11 * h * m1;
};

export const ramp = (t: number, a: number, b: number, from = 0, to = 1, ease = Easing.inOut(Easing.cubic)) =>
  interpolate(t, [a, b], [from, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});

export const pad2 = (n: number) => String(n).padStart(2, '0');
