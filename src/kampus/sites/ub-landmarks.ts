/**
 * Penanda khas kampus Universitas Brawijaya yang tak tercatat sebagai gedung, digambar menurut foto dan
 * letaknya di OpenStreetMap:
 *
 * - Bundaran Tugu UB (jalan "Bundaran Tugu Universitas Brawijaya", `amenity=clock` di tengahnya): plaza bundar
 *   bercincin taman bunga dan kolam, lampu-lampu emas berbentuk candi kecil, dan tugu jam: batang batu hitam
 *   dengan pita krem berjam di keempat sisinya, sangkar lentera emas dan jarum menara di puncaknya
 *   (foto Commons "MonumenTuguUB.jpg", "Universitas-Brawijaya-tampak-dari-atas.jpg");
 * - tiang bendera di Lapangan Rektorat (`man_made=flagpole`);
 * - Gerbang Veteran (`historic=city_gate` "Gerbang UB Veteran", palang pintu "Gerbang Veteran UB"):
 *   kanopi beratap pelana abu tua di atas kedua lajur, pos jaga abu gelap di antara lajur, dan di pulau
 *   Jl. Veteran di depannya (`historic=monument`) arca dewi berwarna tembaga di atas alas batu gelap, diapit
 *   lampu jalan bertenaga surya (foto "04 270925 universitas brawijaya gerbang.jpg", "02 270925 …");
 * - Candi Ketawanggede (`historic=archaeological_site`): batu-batu purbakala (yoni dan balok batu) di bawah
 *   cungkup kecil 5 × 5 m (jpnn.com, "Ditemukan Situs Ketawang Gede", 2012).
 */
import type { Drawing } from "../../render/pixi3d/assets/primitives.ts"
import { CELL_M, flat, P, PX } from "../ink.ts"
import { annulus, block, both, box, drum, flagpole, gableX, liftGate, pyramid, ring } from "../kit.ts"

/** Pusat Bundaran Tugu UB (pusat lingkar jalan dan jalan setapaknya di OSM; tugunya `amenity=clock`). */
const bundaran = { x: -6, y: -77, r: 17.6 }
const rektoratFlag = { x: -93, y: -62 }
/** Gerbang Veteran: lajur masuk (barat) dan keluar (timur), palang pintu dan kanopi (OSM). */
const veteran = { inLane: -132.8, outLane: -123.8, bar: -435.6, y0: -457, y1: -446 }
const statue = { x: -123, y: -490 }
const candi = { x: -237, y: 559 }

const clearings: ReadonlyArray<(x: number, y: number) => boolean> = [
  (x, y) => Math.hypot(x - bundaran.x, y - bundaran.y) < bundaran.r + 1,
  (x, y) => Math.hypot(x - rektoratFlag.x, y - rektoratFlag.y) < 3,
  (x, y) => x > -146 && x < -110 && y > -462 && y < -430,
  (x, y) => Math.hypot(x - statue.x, y - statue.y) < 5,
  (x, y) => Math.hypot(x - candi.x, y - candi.y) < 5
]

export const ubLandmarks = {
  clear: (x: number, y: number) => clearings.some((f) => f(x, y)),
  draw(tile: (x: number, y: number) => Drawing) {
    roundabout(tile(bundaran.x, bundaran.y))
    clockTower(tile(bundaran.x, bundaran.y), bundaran.x, bundaran.y)
    flagpole(tile(rektoratFlag.x, rektoratFlag.y), rektoratFlag.x, rektoratFlag.y, 0, 17)
    flat(tile(rektoratFlag.x, rektoratFlag.y), ring(rektoratFlag.x, rektoratFlag.y, 1.4, 8), 0.2, 0xdcd8cd, 1)
    veteranGate(tile(-128, -450))
    goddess(tile(statue.x, statue.y))
    ketawanggede(tile(candi.x, candi.y))
  }
}

// ------------------------------------------------------------------ Bundaran Tugu UB

function roundabout(d: Drawing) {
  const { x, y, r } = bundaran
  // a kerb of dark stone, then a hedge ring in flower, a lawn, a pool, a paved ring and the raised base
  flat(d, ring(x, y, r, 28), 0.16, 0x6f6a62, 1)
  flat(d, ring(x, y, r - 0.4, 28), 0.3, 0x8faa5e, 0.5)
  annulus(d, x, y, 9.4, 12.2, 0.31, 0x7fb0c6, 28)
  annulus(d, x, y, 6.2, 9.4, 0.33, 0xddd7ca, 28)
  annulus(d, x, y, 12.2, 12.7, 0.34, 0x8a847a, 28)
  drum(d, x, y, 6.2, 0.2, 0.7, 0x8a847a, 0xd4cebf, 24)
  drum(d, x, y, 3.4, 0.7, 1.3, 0x55524d, 0x6e6a63, 16)
  // the flower beds round the edge: yellow-green leaves and red, in mounds
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2, rr = r - 2.2
    const c = i % 3 === 0 ? 0xc9b94a : i % 3 === 1 ? 0xb5473d : 0x6f9a3c
    d.ellipsoid((x + Math.cos(a) * rr) / CELL_M, -(y + Math.sin(a) * rr) / CELL_M, 0.45 * PX, 1.25 / CELL_M, 1.25 / CELL_M, 0.5 * PX, c, 0.6, undefined, 8)
  }
  // golden lamps like small candi on the paved ring
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + 0.13, lx = x + Math.cos(a) * 7.8, ly = y + Math.sin(a) * 7.8
    block(d, lx, ly, 0.5, 0.5, 0.33, 1.3, 0x3d3b38, 0.6)
    block(d, lx, ly, 0.42, 0.42, 1.3, 1.85, 0xd1a640, 0.6)
    pyramid(d, lx, ly, 0.26, 1.85, 2.4, 0xd8b24a)
  }
}

/** Tugu jam: batang batu hitam, pita krem berjam, sangkar lentera emas, jarum menara. */
function clockTower(d: Drawing, x: number, y: number) {
  const dark = 0x2d2f31, cream = 0xe4d3a6, gold = 0xd1a640
  block(d, x, y, 3.4, 3.4, 1.3, 2.4, 0x3a3b3c)
  block(d, x, y, 2.5, 2.5, 2.4, 13, dark)
  // the joints of the stone cladding
  for (let z = 3.6; z < 13; z += 1.2) for (const s of [-1, 1] as const) {
    d.line([P(x - 1.26, y + s * 1.26, z), P(x + 1.26, y + s * 1.26, z)], 0.5, 0x4c4f52)
    d.line([P(x + s * 1.26, y - 1.26, z), P(x + s * 1.26, y + 1.26, z)], 0.5, 0x4c4f52)
  }
  block(d, x, y, 2.7, 2.7, 13, 15.6, cream)
  // a clock on each face
  for (const [nx, ny] of [[0, -1], [0, 1], [-1, 0], [1, 0]] as const) {
    const n = 12
    // the bezel on the stone, the white dial a little proud of it, the hands on the dial
    const at = (a: number, r: number, out: number) =>
      P(x + nx * out + (ny !== 0 ? Math.cos(a) * r : 0), y + ny * out + (nx !== 0 ? Math.cos(a) * r : 0), 14.3 + Math.sin(a) * r)
    both(d, Array.from({ length: n }, (_, i) => at((i / n) * Math.PI * 2, 0.78, 1.38)), 0x2b2d2f, 0)
    both(d, Array.from({ length: n }, (_, i) => at((i / n) * Math.PI * 2, 0.62, 1.44)), 0xf4f1e6, 0)
    d.line([at(0, 0, 1.47), at(Math.PI / 2, 0.5, 1.47)], 1, 0x222222)
    d.line([at(0, 0, 1.47), at(0.4, 0.38, 1.47)], 1, 0x222222)
  }
  block(d, x, y, 2.3, 2.3, 15.6, 18.6, dark)
  block(d, x, y, 2.6, 2.6, 18.6, 19.0, gold)
  // the lantern: a golden cage of eight ribs under a small dome
  const r = 0.95, n = 8
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2
    d.line([P(x + Math.cos(a) * r, y + Math.sin(a) * r, 19), P(x + Math.cos(a) * r, y + Math.sin(a) * r, 21.2), P(x + Math.cos(a) * r * 0.3, y + Math.sin(a) * r * 0.3, 22.4)], 1.4, gold)
  }
  for (const z of [19.8, 20.6, 21.2]) d.line(ring(x, y, r, n).concat([[x + r, y]]).map(([u, v]) => P(u, v, z)), 1.2, gold)
  drum(d, x, y, 0.32, 22.3, 22.8, gold, 0xe9c968, 8, 0.6)
  // the spire
  drum(d, x, y, 0.06, 22.8, 30, 0xb8b4aa, 0xd0ccc2, 5, 0.5)
}

// ------------------------------------------------------------------ Gerbang Veteran

function veteranGate(d: Drawing) {
  const { inLane, outLane, y0, y1, bar } = veteran
  const x0 = inLane - 6.5, x1 = outLane + 6.5, mid = (inLane + outLane) / 2
  // the canopy over both lanes: grey steel posts, a dark grey gable, its ridge across the road
  for (const x of [x0 + 0.4, mid, x1 - 0.4]) for (const y of [y0 + 0.6, y1 - 0.6]) block(d, x, y, 0.45, 0.45, 0, 5.4, 0xcfcfca, 0.8)
  box(d, x0, x1, y0 + 0.4, y0 + 0.8, 5.0, 5.4, 0x8d8f8f, 0.8)
  box(d, x0, x1, y1 - 0.8, y1 - 0.4, 5.0, 5.4, 0x8d8f8f, 0.8)
  gableX(d, x0 - 1, x1 + 1, y0 - 1, y1 + 1, 5.4, 8.2, 0x4a4d50, 0x6a6c6e)
  // the guard post between the lanes, dark grey with slatted sides, and the island it stands on
  flat(d, [[mid - 2, y0 - 2], [mid + 2, y0 - 2], [mid + 2, bar + 3], [mid - 2, bar + 3]], 0.18, 0xc9c4b8, 1)
  block(d, mid, bar - 3.5, 2.6, 3.2, 0.18, 3.1, 0x4b4e51)
  block(d, mid, bar - 3.5, 3.2, 3.8, 3.1, 3.45, 0x3a3c3e)
  for (let z = 1; z < 3; z += 0.35) d.line([P(mid - 1.31, bar - 4.9, z), P(mid - 1.31, bar - 2.1, z)], 0.6, 0x6d7174)
  // the barriers, one on each lane
  liftGate(d, inLane - 2.4, bar, 1)
  liftGate(d, outLane + 2.4, bar, -1)
}

/** Arca dewi berwarna tembaga di atas alas batu gelap bertangga, diapit dua arca kecil dan lampu surya. */
function goddess(d: Drawing) {
  const { x, y } = statue
  const stone = 0x45464a, copper = 0xa86b48, copperLit = 0xc58a62
  flat(d, ring(x, y, 4.4, 14), 0.2, 0xb9b2a5, 1)
  block(d, x, y, 3.6, 3.6, 0.2, 1.4, stone)
  block(d, x, y, 2.8, 2.8, 1.4, 2.1, 0x55565a)
  // the lotus seat
  drum(d, x, y, 1.05, 2.1, 2.45, 0x9c6243, copperLit, 12)
  // the stela behind her (the prabha), rounded at the top
  const plate = Array.from({ length: 11 }, (_, i) => {
    const t = Math.PI * (i / 10)
    return P(x + Math.cos(t) * 0.85, y + 0.35, 4.3 + Math.sin(t) * 1.3)
  })
  both(d, [P(x + 0.85, y + 0.35, 2.45), ...plate, P(x - 0.85, y + 0.35, 2.45)], 0x93603f, 1)
  // the figure, standing: a long robe, the body, the head and its high crown
  const figure = (bx: number, by: number, z: number, h: number) => {
    drum(d, bx, by, h * 0.11, z, z + h * 0.5, copper, copperLit, 8, 0.7)
    drum(d, bx, by, h * 0.085, z + h * 0.5, z + h * 0.78, copperLit, copperLit, 8, 0.7)
    d.ellipsoid(bx / CELL_M, -(by - 0.02) / CELL_M, (z + h * 0.85) * PX, (h * 0.055) / CELL_M, (h * 0.055) / CELL_M, h * 0.07 * PX, copperLit, 0.7, undefined, 8)
    drum(d, bx, by, h * 0.04, z + h * 0.9, z + h, 0xb98a50, 0xd0a060, 6, 0.6)
  }
  figure(x, y, 2.45, 2.7)
  for (const s of [-1, 1]) figure(x + s * 0.95, y - 0.15, 2.1, 1.2)
  // her arms out to the lotus stalks either side, the flowers level with her crown
  for (const s of [-1, 1]) {
    d.line([P(x + s * 0.22, y - 0.05, 4.4), P(x + s * 0.42, y - 0.1, 4.0)], 1.6, copper)
    d.line([P(x + s * 0.42, y - 0.1, 2.5), P(x + s * 0.45, y - 0.1, 5.1)], 1, 0x7c6a3c)
    d.ellipsoid((x + s * 0.45) / CELL_M, -(y - 0.1) / CELL_M, 5.2 * PX, 0.16 / CELL_M, 0.16 / CELL_M, 0.13 * PX, copperLit, 0.6, undefined, 6)
  }
  // the solar street lamps beside her: a tall pole, three arms, a panel on top
  for (const s of [-1, 1]) {
    const lx = x + s * 5.5, ly = y + 1.5
    drum(d, lx, ly, 0.13, 0, 10, 0xc9cbcc, 0xdfe0e0, 6, 0.6)
    for (const a of [0, 2.1, 4.2]) {
      const ex = lx + Math.cos(a) * 1.6, ey = ly + Math.sin(a) * 1.6
      d.line([P(lx, ly, 8.4), P(ex, ey, 9.2)], 1.2, 0xc9cbcc)
      block(d, ex, ey, 0.5, 0.25, 9.05, 9.25, 0xe9e7df, 0.5)
    }
    const panel = [P(lx - 0.8, ly - 0.5, 10.4), P(lx + 0.8, ly - 0.5, 10.4), P(lx + 0.8, ly + 0.5, 10.9), P(lx - 0.8, ly + 0.5, 10.9)]
    both(d, panel, 0x2c3e5c, 0.6)
  }
}

// ------------------------------------------------------------------ Candi Ketawanggede

/** Cungkup kecil berlantai bata di atas batu-batu purbakala: yoni, balok batu, batu berbentuk gong. */
function ketawanggede(d: Drawing) {
  const { x, y } = candi
  flat(d, ring(x, y, 4.2, 12), 0.18, 0xc7c0b0, 1)
  block(d, x, y, 5.4, 5.4, 0.18, 0.5, 0xb45f3d)
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]] as const) block(d, x + sx * 2.4, y + sy * 2.4, 0.25, 0.25, 0.5, 3.0, 0x5b4636, 0.6)
  pyramid(d, x, y, 3.3, 3.0, 5.0, 0x5c534d)
  // the yoni: a square block with its spout, two of them, and the stone beams beside
  for (const [ox, oy] of [[-0.9, 0.4], [1.0, -0.3]] as const) {
    block(d, x + ox, y + oy, 0.9, 0.9, 0.5, 1.15, 0x7d7a72, 0.7)
    block(d, x + ox + 0.6, y + oy, 0.35, 0.22, 0.95, 1.08, 0x7d7a72, 0.6)
  }
  box(d, x - 1.8, x + 0.4, y - 1.7, y - 1.3, 0.5, 0.8, 0x8b877e, 0.6)
  drum(d, x + 1.3, y + 1.4, 0.35, 0.5, 0.75, 0x6f6c66, 0x8b877e, 8, 0.6)
  drum(d, x - 1.5, y + 1.6, 0.3, 0.5, 0.72, 0x6f6c66, 0x8b877e, 8, 0.6)
}

