/**
 * Bentuk-bentuk dasar untuk tugu, gerbang dan penanda kampus, dalam meter (x ke timur, y ke utara, z ke atas):
 * silinder, balok, prisma miring, cakram, bendera di tiangnya, lampu jalan.
 */
import { Drawing, mix, type Vertex } from "../render/pixi3d/assets/primitives.ts"
import { CELL_M, flat, P, PX } from "./ink.ts"
import type { Xy } from "./types.ts"

/** Silinder tegak di (x, y) dari z0 ke z1 m, jari-jari r m. */
export function drum(d: Drawing, x: number, y: number, r: number, z0: number, z1: number, side: number, top: number, n = 16, width = 1) {
  d.cylinder(x / CELL_M, -y / CELL_M, r / CELL_M, z0 * PX, (z1 - z0) * PX, side, top, width, n)
}

/** Balok sejajar sumbu dari (x0, y0, z0) ke (x1, y1, z1), sisinya diwarnai menurut arah. */
export function box(d: Drawing, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, color: number, width = 1) {
  const q: ReadonlyArray<Xy> = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  for (let k = 0; k < 4; k++) {
    const a = q[k]!, b = q[(k + 1) % 4]!
    d.face([P(a[0], a[1], z0), P(b[0], b[1], z0), P(b[0], b[1], z1), P(a[0], a[1], z1)], k % 2 ? mix(color, 0x000000, 0.18) : mix(color, 0xffffff, 0.06), width)
  }
  d.face(q.map(([x, y]) => P(x, y, z1)), mix(color, 0xffffff, 0.22), width)
}

/** Balok berpusat di (x, y), selebar `w` dan sedalam `h` m. */
export const block = (d: Drawing, x: number, y: number, w: number, h: number, z0: number, z1: number, color: number, width = 1) =>
  box(d, x - w / 2, x + w / 2, y - h / 2, y + h / 2, z0, z1, color, width)

/** Lingkaran bersudut `n` berpusat di (x, y). */
export const ring = (x: number, y: number, r: number, n = 16): Array<Xy> =>
  Array.from({ length: n }, (_, i): Xy => [x + Math.cos((i / n) * Math.PI * 2) * r, y + Math.sin((i / n) * Math.PI * 2) * r])

/** Cincin datar antara jari-jari r0 dan r1, setinggi z. */
export function annulus(d: Drawing, x: number, y: number, r0: number, r1: number, z: number, color: number, n = 24) {
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, b = ((i + 1) / n) * Math.PI * 2
    d.face([P(x + Math.cos(a) * r1, y + Math.sin(a) * r1, z), P(x + Math.cos(b) * r1, y + Math.sin(b) * r1, z), P(x + Math.cos(b) * r0, y + Math.sin(b) * r0, z), P(x + Math.cos(a) * r0, y + Math.sin(a) * r0, z)], color, 0)
  }
  d.line(ring(x, y, r1, n).concat([[x + r1, y]]).map(([u, v]) => P(u, v, z)), 0.8)
}

/** Atap pelana di atas persegi (x0..x1, y0..y1), bubungannya sejajar x, dari tritisan z0 ke bubungan z1. */
export function gableX(d: Drawing, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, roof: number, gable: number) {
  const ym = (y0 + y1) / 2
  d.face([P(x0, y0, z0), P(x1, y0, z0), P(x1, ym, z1), P(x0, ym, z1)], mix(roof, 0xffffff, 0.08), 1)
  d.face([P(x1, y1, z0), P(x0, y1, z0), P(x0, ym, z1), P(x1, ym, z1)], mix(roof, 0x000000, 0.12), 1)
  for (const x of [x0, x1]) d.face([P(x, y0, z0), P(x, y1, z0), P(x, ym, z1)], gable, 1)
}

/** Atap limas runcing (piramida) di atas persegi berpusat (x, y), setengah lebar s, dari z0 ke puncak z1. */
export function pyramid(d: Drawing, x: number, y: number, s: number, z0: number, z1: number, roof: number) {
  const c: ReadonlyArray<Xy> = [[x - s, y - s], [x + s, y - s], [x + s, y + s], [x - s, y + s]]
  for (let k = 0; k < 4; k++) {
    const a = c[k]!, b = c[(k + 1) % 4]!
    d.face([P(a[0], a[1], z0), P(b[0], b[1], z0), P(x, y, z1)], k % 2 ? mix(roof, 0x000000, 0.14) : mix(roof, 0xffffff, 0.06), 1)
  }
}

/** Tiang bendera putih setinggi `top` m dengan bendera merah putih berkibar ke timur. */
export function flagpole(d: Drawing, x: number, y: number, from: number, top: number) {
  drum(d, x, y, 0.11, from, top, 0xf1f0ec, 0xffffff, 6, 0.8)
  drum(d, x, y, 0.17, top, top + 0.3, 0xd8b24a, 0xe9c968, 6, 0.6)
  const fx = (t: number) => x + 0.1 + t * 2.2, wave = (t: number) => y + Math.sin(t * 3.2) * 0.25 * t
  for (let i = 0; i < 3; i++) {
    const t0 = i / 3, t1 = (i + 1) / 3
    d.face([P(fx(t0), wave(t0), top - 0.1), P(fx(t1), wave(t1), top - 0.1), P(fx(t1), wave(t1), top - 0.8), P(fx(t0), wave(t0), top - 0.8)], 0xd23a32, 0.8)
    d.face([P(fx(t0), wave(t0), top - 0.8), P(fx(t1), wave(t1), top - 0.8), P(fx(t1), wave(t1), top - 1.5), P(fx(t0), wave(t0), top - 1.5)], 0xf6f4ee, 0.8)
  }
}

/** Kedua sisi sebuah bidang (untuk yang tampak dari depan dan belakang). */
export function both(d: Drawing, pts: ReadonlyArray<Vertex>, color: number, width = 1) {
  d.face(pts, color, width)
  d.face([...pts].reverse(), color, width)
}

/** Palang pintu: tiang di `px`, lengan merah putih sepanjang `length` m ke arah `side` di sepanjang x. */
export function liftGate(d: Drawing, px: number, y: number, side: 1 | -1, length = 4.2) {
  box(d, px - 0.2, px + 0.2, y - 0.2, y + 0.2, 0, 1.05, 0xe9e6dd)
  const n = Math.round(length / 0.75)
  for (let i = 0; i < n; i++) {
    const a = px + side * (0.2 + i * 0.75), b = a + side * 0.75
    d.line([P(a, y, 0.95), P(b, y, 0.95)], 2.4, i % 2 ? 0xf6f4ee : 0xd23a32)
  }
}

/** Lantai datar berbentuk poligon (diteruskan ke `flat`). */
export const floor = flat
