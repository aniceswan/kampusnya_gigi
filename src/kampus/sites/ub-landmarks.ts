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
 *   Jl. Veteran di depannya (`historic=monument`) arca Raden Wijaya sebagai Harihara diapit dua dewi, seperti
 *   di lambang UB (akun X resmi @UB_Official: "patung Raden Wijaya bisa dilihat di gerbang Veteran"), berwarna
 *   tembaga di atas alas batu gelap, diapit lampu jalan bertenaga surya (foto "04 270925 universitas brawijaya
 *   gerbang.jpg", "02 270925 …"); di kedua sisi jalan masuknya gapura bata terbelah (candi bentar) di atas
 *   alas batu abu yang meniru Gapura Wringin Lawang Majapahit (foto Wikipedia "GapuraGerbangUB.jpg";
 *   Radar Malang: "gerbang utama disambut dengan gapura bata seperti kerajaan");
 * - tulisan "UNIVERSITAS BRAWIJAYA" berhuruf biru besar di atas pagar tanaman di tepi selatan Bundaran,
 *   terbaca dari selatan dengan tugu jam dan menara FEB di belakangnya (foto Google Maps "Slamet Riyadi",
 *   Des 2017; detik.com; grid.id 2023);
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
/** The split brick gate before the canopy: the halves' inner faces either side of the road in. */
const gapura = { x: -128, y: -465.5, half: 13 }
/** The "I ♥ UB" sign at the western end of Lapangan Rektorat, south of the flagpole beyond the path,
 * read from the lawn and the Bundaran (placed by a student of UB on the map). */
const love = { x: -105, y: -70 }
/** Tugu UB, the copper "cube", north of the flagpole beyond the same path (placed likewise). */
const kubus = { x: -103, y: -51 }
const candi = { x: -234, y: 559 }
/** Gedung Utama FEB: the crown on its tower (the roof's peak) and the podium at the tip of its southern prong. */
const feb = { x: -46.23, y: 11.15, top: 52.95, podium: { x: -48.4, y: -2.6 } }
/**
 * Fakultas Hukum Gedung A: the middle of its western face, where the satellite shows the porch over the loop of
 * road that drops people at the door, and that face's direction.
 */
const fh = { x: -89.15, y: 140.3, tx: -0.168, ty: -0.985 }
/** FKG Gedung Kuliah's faces (OSM, anticlockwise: each runs with the building on its left), and the RSGM's. */
const fkg = {
  west: [[-1.8, -342.1], [-8.8, -397.9]],
  south: [[-8.8, -397.9], [25.7, -401.9]],
  east: [[25.7, -401.9], [31.7, -346.3]],
  eave: 28.45
} as const
const rsgm = {
  south: [[45.3, -404.7], [81.1, -408.1]],
  east: [[81.1, -408.1], [87, -344]],
  north: [[87, -344], [51.2, -340.1]],
  west: [[51.2, -340.1], [45.3, -404.7]],
  eave: 31.65
} as const
/** Jl. Veteran's carriageway on the campus side, west to east (OSM, 12 m wide), and its gap at the FKG entrance. */
const veteranNorth: ReadonlyArray<readonly [number, number]> = [[-99, -475], [23, -453], [27, -452], [96, -441]]
/** The way in from the Veteran gate to FKG (OSM service roads): north from the gate, then east. */
const toFkg: ReadonlyArray<readonly [number, number]> = [[-123, -435], [-113, -352], [-50, -359], [-7, -363]]
/** Masjid Raden Patah: its footprint (OSM), for the stone frames on its walls. */
const masjid: ReadonlyArray<readonly [number, number]> = [[88.4, 53.9], [67.6, 7.3], [110.7, -11.7], [124.1, 17.9], [138.8, 11.3], [144.1, 22.6], [122.1, 32.1], [124.5, 37.9]]

const clearings: ReadonlyArray<(x: number, y: number) => boolean> = [
  (x, y) => Math.hypot(x - bundaran.x, y - bundaran.y) < bundaran.r + 1,
  (x, y) => Math.hypot(x - rektoratFlag.x, y - rektoratFlag.y) < 3,
  (x, y) => Math.abs(x - love.x) < 4 && Math.abs(y - love.y) < 7,
  (x, y) => Math.abs(x - kubus.x) < 4.5 && Math.abs(y - kubus.y) < 4.5,
  // under the porch of Fakultas Hukum Gedung A
  (x, y) => Math.hypot(x - (fh.x + fh.ty * 4.5), y - (fh.y - fh.tx * 4.5)) < 7.5,
  // the open ground west of FKG Gedung Kuliah
  (x, y) => x > -36 && x < -9 && y > -396 && y < -344,
  (x, y) => x > -149 && x < -106 && y > -472 && y < -430,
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
    for (const s of [-1, 1] as const) candiBentar(tile(gapura.x + s * gapura.half, gapura.y), gapura.x + s * gapura.half, s)
    raja(tile(statue.x, statue.y))
    lettering(tile(bundaran.x, bundaran.y - 12))
    loveUB(tile(love.x, love.y))
    tugu(tile(kubus.x, kubus.y))
    ketawanggede(tile(candi.x, candi.y))
    febCrown(tile(feb.x, feb.y))
    febPodium(tile(feb.podium.x, feb.podium.y))
    fhPortico(tile(fh.x, fh.y))
    masjidFrames(tile)
    fkgFacade(tile, fkg.west, "glass")
    fkgFacade(tile, fkg.east, "grey")
    fkgSouth(tile)
    fkgSign(tile)
    rsgmFront(tile)
    fkgGate(tile)
    veteranKerb(tile)
    wayToFkg(tile)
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
  // (where the blue letters stand, a low clipped hedge behind them instead)
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2, rr = r - 2.2
    if (Math.abs(a - letters.at) < letters.span / 2 + 0.15) continue
    const c = i % 3 === 0 ? 0xc9b94a : i % 3 === 1 ? 0xb5473d : 0x6f9a3c
    d.ellipsoid((x + Math.cos(a) * rr) / CELL_M, -(y + Math.sin(a) * rr) / CELL_M, 0.45 * PX, 1.25 / CELL_M, 1.25 / CELL_M, 0.5 * PX, c, 0.6, undefined, 8)
  }
  for (let i = 0; i <= 26; i++) {
    const a = letters.at - letters.span / 2 - 0.1 + (i / 26) * (letters.span + 0.2), rr = letters.R - 1.1
    d.ellipsoid((x + Math.cos(a) * rr) / CELL_M, -(y + Math.sin(a) * rr) / CELL_M, 0.3 * PX, 0.62 / CELL_M, 0.62 / CELL_M, 0.42 * PX, i % 2 ? 0x5f8a3a : 0x6b9741, 0.5, undefined, 6)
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

/**
 * Separuh candi bentar: sisi dalamnya tegak rata menghadap jalan, sisi luarnya bertingkat menyempit ke atas;
 * alas batu abu, tubuh bata merah berlis, setinggi ±13 m (kira-kira dua kali kanopi di foto).
 */
function candiBentar(d: Drawing, xi: number, s: -1 | 1) {
  const y = gapura.y
  const part = (w: number, dep: number, z0: number, z1: number, color: number, width = 0.8) => {
    const xo = xi + s * w
    box(d, Math.min(xi, xo), Math.max(xi, xo), y - dep, y + dep, z0, z1, color, width)
  }
  part(4.7, 2.45, 0, 0.4, 0x9a978f)
  part(4.3, 2.15, 0.4, 3.4, 0x76756f)
  part(4.5, 2.3, 3.4, 3.7, 0x8f8d86)
  for (let k = 0; k < 7; k++) {
    const z = 3.7 + k * 1.25, w = 4.05 - k * 0.45, dep = 2.0 - k * 0.2
    part(w, dep, z, z + 1, 0xb25a3a)
    part(w + 0.15, dep + 0.12, z + 1, z + 1.25, 0x96482f, 0.6)
  }
  part(0.9, 0.55, 12.45, 13.4, 0xa3523a, 0.6)
}

// ------------------------------------------------------------------ the blue letters at the Bundaran

const letters = (() => {
  const text = "UNIVERSITAS BRAWIJAYA", R = bundaran.r - 2.2, step = 1.14
  // centred on the south of the ring (angles from east, counter-clockwise; the mounds count from 0 to 2π)
  return { text, R, h: 1.05, step, span: ((text.length - 1) * step) / R, at: (3 * Math.PI) / 2 }
})()

/** Huruf balok garis tunggal, tinggi 1 dan lebar 0,7: garis-garis tiap huruf. */
const font: Readonly<Record<string, ReadonlyArray<ReadonlyArray<readonly [number, number]>>>> = {
  U: [[[0, 1], [0, 0], [0.7, 0], [0.7, 1]]],
  N: [[[0, 0], [0, 1], [0.7, 0], [0.7, 1]]],
  I: [[[0.35, 0], [0.35, 1]]],
  V: [[[0, 1], [0.35, 0], [0.7, 1]]],
  E: [[[0.7, 1], [0, 1], [0, 0], [0.7, 0]], [[0, 0.5], [0.55, 0.5]]],
  F: [[[0.7, 1], [0, 1], [0, 0]], [[0, 0.5], [0.55, 0.5]]],
  K: [[[0, 0], [0, 1]], [[0.7, 1], [0, 0.42]], [[0.22, 0.6], [0.7, 0]]],
  G: [[[0.7, 0.85], [0.6, 1], [0.1, 1], [0, 0.85], [0, 0.15], [0.1, 0], [0.6, 0], [0.7, 0.15], [0.7, 0.48], [0.38, 0.48]]],
  M: [[[0, 0], [0, 1], [0.35, 0.45], [0.7, 1], [0.7, 0]]],
  D: [[[0, 0], [0, 1], [0.45, 1], [0.7, 0.75], [0.7, 0.25], [0.45, 0], [0, 0]]],
  R: [[[0, 0], [0, 1], [0.6, 1], [0.7, 0.88], [0.7, 0.62], [0.6, 0.5], [0, 0.5]], [[0.35, 0.5], [0.7, 0]]],
  S: [[[0.7, 1], [0, 1], [0, 0.5], [0.7, 0.5], [0.7, 0], [0, 0]]],
  T: [[[0, 1], [0.7, 1]], [[0.35, 1], [0.35, 0]]],
  A: [[[0, 0], [0.35, 1], [0.7, 0]], [[0.16, 0.42], [0.54, 0.42]]],
  B: [[[0, 0], [0, 1], [0.55, 1], [0.65, 0.86], [0.55, 0.5], [0, 0.5]], [[0.55, 0.5], [0.7, 0.32], [0.7, 0.14], [0.56, 0], [0, 0]]],
  W: [[[0, 1], [0.14, 0], [0.35, 0.62], [0.56, 0], [0.7, 1]]],
  J: [[[0.7, 1], [0.7, 0.16], [0.55, 0], [0.15, 0], [0, 0.2]]],
  Y: [[[0, 1], [0.35, 0.5], [0.7, 1]], [[0.35, 0.5], [0.35, 0]]],
  L: [[[0, 1], [0, 0], [0.7, 0]]],
  O: [[[0.1, 0], [0.6, 0], [0.7, 0.15], [0.7, 0.85], [0.6, 1], [0.1, 1], [0, 0.85], [0, 0.15], [0.1, 0]]]
}

/**
 * "UNIVERSITAS BRAWIJAYA" in big blue block letters on the lawn ring of the Bundaran, along its southern
 * edge and facing out, so it reads left to right from the south with FEB behind (the first letter at the west).
 */
function lettering(d: Drawing) {
  const { text, R, h, step, span } = letters
  for (let i = 0; i < text.length; i++) {
    const t = letters.at - span / 2 + (i * step) / R
    const nx = Math.cos(t), ny = Math.sin(t)
    letter(d, text[i]!, bundaran.x + nx * R, bundaran.y + ny * R, -ny, nx, 0.34, h, 0.19, 0.07, 0x2a4fc4, 0x1c3a96)
  }
}

/**
 * One block letter standing upright, centred on (x, y), its reading direction (tx, ty) and its face out
 * along (ty, -tx): a front and a back face `depth` apart, each stroke a quad.
 */
function letter(d: Drawing, ch: string, x: number, y: number, tx: number, ty: number, z0: number, h: number, stroke: number, depth: number, front: number, back: number) {
  const glyph = font[ch]
  if (!glyph) return
  const nx = ty, ny = -tx
  const at = (u: number, z: number, off: number) => P(x + tx * u + nx * off, y + ty * u + ny * off, z)
  for (const line of glyph)
    for (let k = 0; k + 1 < line.length; k++) {
      const [a, b] = [line[k]!, line[k + 1]!]
      const au = (a[0] - 0.35) * h, az = z0 + a[1] * h, bu = (b[0] - 0.35) * h, bz = z0 + b[1] * h
      const l = Math.hypot(bu - au, bz - az), du = (bu - au) / l, dz = (bz - az) / l
      const e = stroke / 2, pu = -dz * e, pz = du * e
      const quad = (off: number) => [
        at(au - du * e + pu, az - dz * e + pz, off), at(bu + du * e + pu, bz + dz * e + pz, off),
        at(bu + du * e - pu, bz + dz * e - pz, off), at(au - du * e - pu, az - dz * e - pz, off)
      ]
      both(d, quad(depth), front, 0)
      both(d, quad(-depth), back, 0)
    }
}

// ------------------------------------------------------------------ "I ♥ UB"

/**
 * Tanda "I ♥ UB" berhuruf logam perak setinggi orang, hatinya cakram biru berlambang emas UB, di atas alas
 * abu rendah di rumput (foto Wikipedia "Universitas Brawijaya"); letaknya di ujung barat Lapangan Rektorat,
 * di selatan tiang bendera, menghadap lapangan dan Bundaran.
 */
function loveUB(d: Drawing) {
  const { x, y } = love
  // read from the east, so left to right is south to north
  const tx = 0, ty = 1, h = 1.9, silver = 0xcfd3d6, shade = 0x9a9fa4
  box(d, x - 0.7, x + 0.7, y - 4.4, y + 4.4, 0, 0.35, 0x8e8c86, 0.8)
  letter(d, "I", x, y - 3.2, tx, ty, 0.35, h, 0.42, 0.18, silver, shade)
  // the emblem in place of the heart: a blue disc, a gold ring and the gold figure
  const disc = (r: number, off: number) => Array.from({ length: 20 }, (_, i) => {
    const a = (i / 20) * Math.PI * 2
    return P(x + off, y - 1.3 + Math.cos(a) * r, 0.35 + h / 2 + Math.sin(a) * r)
  })
  both(d, disc(1.05, 0.12), 0x1f3f95, 0.8)
  both(d, disc(1.05, -0.12), 0x1f3f95, 0.8)
  both(d, disc(0.78, 0.16), 0xd2a943, 0)
  both(d, disc(0.66, 0.18), 0x1f3f95, 0)
  box(d, x + 0.18, x + 0.2, y - 1.45, y - 1.15, 0.35 + h / 2 - 0.45, 0.35 + h / 2 + 0.4, 0xd2a943, 0)
  box(d, x - 0.15, x + 0.15, y - 1.5, y - 1.1, 0.35, 0.35 + h / 2 - 1.05, 0x8e8c86, 0.6)
  letter(d, "U", x, y + 0.75, tx, ty, 0.35, h, 0.42, 0.18, silver, shade)
  letter(d, "B", x, y + 2.85, tx, ty, 0.35, h, 0.42, 0.18, silver, shade)
}

// ------------------------------------------------------------------ Tugu UB

/**
 * Tugu UB, the "kubus UB" of the students (Wikimedia Commons "05 270925 Universitas Brawijaya.jpg"): an
 * openwork copper cube, its faces pierced in the shapes of the letters, balanced on one corner in a flared
 * copper cup, on three white hexagonal steps over a hexagonal brick pier with the UB emblem on its faces.
 */
function tugu(d: Drawing) {
  const { x, y } = kubus
  const copper = 0xb8714a, lit = 0xd0906a, dark = 0x8c5236, brick = 0xb4593b, stone = 0xeeebe3
  flat(d, ring(x, y, 2.6, 16), 0.15, 0xd2cdc0, 1)
  // the brick pier, its dark cap and the emblems: blue shields with a gold rim
  drum(d, x, y, 1.15, 0.15, 1.35, brick, brick, 6, 0.8)
  drum(d, x, y, 1.22, 1.35, 1.48, 0x2f3033, 0x3a3b3e, 6, 0.8)
  for (let k = 0; k < 6; k++) {
    const a = ((k + 0.5) / 6) * Math.PI * 2, r = 1.15 * Math.cos(Math.PI / 6) + 0.03
    const cx = x + Math.cos(a) * r, cy = y + Math.sin(a) * r, tx = -Math.sin(a) * 0.22, ty = Math.cos(a) * 0.22
    both(d, [P(cx - tx, cy - ty, 0.45), P(cx + tx, cy + ty, 0.45), P(cx + tx, cy + ty, 0.95), P(cx, cy, 1.05), P(cx - tx, cy - ty, 0.95)], 0x23407f, 0.6)
  }
  // three white hexagonal steps, then the copper cup
  drum(d, x, y, 0.95, 1.48, 1.66, stone, stone, 6, 0.8)
  drum(d, x, y, 0.72, 1.66, 1.84, stone, stone, 6, 0.8)
  drum(d, x, y, 0.5, 1.84, 2.04, stone, stone, 6, 0.8)
  drum(d, x, y, 0.12, 2.04, 2.32, dark, dark, 8, 0.6)
  drum(d, x, y, 0.24, 2.32, 2.42, copper, lit, 8, 0.6)
  // the cube on its corner: the long diagonal upright
  const a = 1.4, zc = 2.42 + (a * Math.sqrt(3)) / 2, yaw = 0.35
  const e1 = [1 / Math.SQRT2, -1 / Math.SQRT2, 0], e2 = [1 / Math.sqrt(6), 1 / Math.sqrt(6), -2 / Math.sqrt(6)], e3 = [1, 1, 1].map((v) => v / Math.sqrt(3))
  const at = (u: number, v: number, w: number) => {
    const p = [u * a / 2, v * a / 2, w * a / 2]
    const q1 = p[0]! * e1[0]! + p[1]! * e1[1]! + p[2]! * e1[2]!, q2 = p[0]! * e2[0]! + p[1]! * e2[1]! + p[2]! * e2[2]!
    const q3 = p[0]! * e3[0]! + p[1]! * e3[1]! + p[2]! * e3[2]!
    return P(x + q1 * Math.cos(yaw) - q2 * Math.sin(yaw), y + q1 * Math.sin(yaw) + q2 * Math.cos(yaw), zc + q3)
  }
  // each face a frame round the openings, with a bar across them like the strokes of U and B
  const t = 0.28
  for (const axis of [0, 1, 2]) {
    for (const side of [-1, 1]) {
      const pt = (s1: number, s2: number) => {
        const c = [0, 0, 0]; c[axis] = side; c[(axis + 1) % 3] = s1; c[(axis + 2) % 3] = s2
        return at(c[0]!, c[1]!, c[2]!)
      }
      const o = 1, i = 1 - t * 2
      const shade = side > 0 ? lit : copper
      const corners: ReadonlyArray<readonly [number, number]> = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
      for (let k = 0; k < 4; k++) {
        const [a1, b1] = corners[k]!, [a2, b2] = corners[(k + 1) % 4]!
        both(d, [pt(a1 * o, b1 * o), pt(a2 * o, b2 * o), pt(a2 * i, b2 * i), pt(a1 * i, b1 * i)], shade, 0.7)
      }
      const bar = axis === 1 ? 0.12 : -0.12
      both(d, [pt(-i, bar - 0.13), pt(i, bar - 0.13), pt(i, bar + 0.13), pt(-i, bar + 0.13)], dark, 0.6)
    }
  }
}

// ------------------------------------------------------------------ FEB, FH and the mosque

/**
 * The crown of Gedung Utama FEB: a dark glass cube on the roof's peak, a white steel lattice in three
 * narrowing tiers over it with the gold letters "FEB" on each side, and a lightning rod (photos gathered
 * for the map: Pinterest, kanal24.co.id).
 */
function febCrown(d: Drawing) {
  const { x, y, top } = feb
  block(d, x, y, 6.4, 6.4, top - 2.5, top + 3, 0x3a4048, 0.8)
  const white = 0xf2f2ee, gold = 0xe0b43c
  let z = top + 3
  for (let k = 0; k < 3; k++) {
    const h = 2.9 - k * 0.75, tall = 3.4 - k * 0.45
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]] as const) {
      d.line([P(x + sx * h, y + sy * h, z), P(x + sx * (h - 0.35), y + sy * (h - 0.35), z + tall)], 1.2, white)
    }
    const ring2 = (hh: number, zz: number) => [P(x - hh, y - hh, zz), P(x + hh, y - hh, zz), P(x + hh, y + hh, zz), P(x - hh, y + hh, zz), P(x - hh, y - hh, zz)]
    d.line(ring2(h, z), 1, white)
    d.line(ring2(h - 0.35, z + tall), 1, white)
    // the lattice's diagonals on each side
    for (const [ax, ay, bx, by] of [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]] as const) {
      d.line([P(x + ax * h, y + ay * h, z), P(x + bx * (h - 0.35), y + by * (h - 0.35), z + tall)], 0.6, white)
      d.line([P(x + bx * h, y + by * h, z), P(x + ax * (h - 0.35), y + ay * (h - 0.35), z + tall)], 0.6, white)
    }
    if (k === 0)
      for (const [nx, ny] of [[0, -1], [1, 0], [0, 1], [-1, 0]] as const) {
        const tx = -ny, ty = nx, off = h + 0.08
        "FEB".split("").forEach((ch, i) => letter(d, ch, x + nx * off + tx * (i - 1) * 1.55, y + ny * off + ty * (i - 1) * 1.55, tx, ty, z + 0.6, 1.8, 0.34, 0.06, gold, 0xb48a26))
      }
    z += tall
  }
  d.line([P(x, y, z), P(x, y, z + 5)], 0.9, 0x9a9da2)
}

/**
 * The podium at the entrance of Gedung Utama FEB: four black granite pillars before a lobby of glass, under a
 * fascia of terracotta brick between thick black belts, with the building's name in white letters.
 */
function febPodium(d: Drawing) {
  const { x, y } = feb.podium
  const x0 = x - 7, x1 = x + 7, y0 = y - 6.5, y1 = y + 1
  box(d, x0 + 0.6, x1 - 0.6, y0 + 1.6, y1, 0.3, 6, 0x34404a, 0.8)
  box(d, x0, x1, y0, y1, 0, 0.3, 0x55565a, 0.8)
  for (let k = 0; k < 4; k++) {
    const px = x0 + 1.4 + (k * (x1 - x0 - 2.8)) / 3
    box(d, px - 0.45, px + 0.45, y0 + 0.3, y0 + 1.2, 0.3, 6.2, 0x202124, 0.7)
  }
  box(d, x0, x1, y0, y1, 6.2, 6.7, 0x202124, 0.8)
  box(d, x0, x1, y0, y1, 6.7, 8.7, 0xc0623c, 0.8)
  box(d, x0, x1, y0, y1, 8.7, 9.1, 0x202124, 0.8)
  // "GEDUNG UTAMA" over the name of the faculty: white strokes on the fascia
  for (const [z, w] of [[8.15, 4.6], [7.65, 9.5], [7.25, 7.5]] as const)
    both(d, [P(x - w / 2, y0 - 0.04, z - 0.12), P(x + w / 2, y0 - 0.04, z - 0.12), P(x + w / 2, y0 - 0.04, z + 0.12), P(x - w / 2, y0 - 0.04, z + 0.12)], 0xf4f1ea, 0)
}

/**
 * The portico before Fakultas Hukum on its road side: four ochre columns, a white entablature and a triangular
 * pediment, its tympanum dusky red in a white stepped frame with the UB emblem in grey at its heart (photos of
 * 2022–2024; before that the pediment was plain cream).
 */
function fhPortico(d: Drawing) {
  const { x, y, tx, ty } = fh
  const nx = ty, ny = -tx
  const L = (u: number, v: number, z: number) => P(x + tx * u + nx * v, y + ty * u + ny * v, z)
  // out far enough that the columns stand beyond the loop road, the porch over it
  const half = 6.5, out = 8.4, zc = 8, ze = 9.3, apex = 12.6
  const ochre = 0xd6a752, white = 0xf3f0e8, red = 0xa63c46
  for (let k = 0; k < 4; k++) {
    const u = -half + 1 + (k * (2 * half - 2)) / 3
    const c = Array.from({ length: 8 }, (_, i) => [Math.cos((i / 8) * Math.PI * 2) * 0.38, Math.sin((i / 8) * Math.PI * 2) * 0.38] as const)
    for (let i = 0; i < 8; i++) {
      const [a, b] = [c[i]!, c[(i + 1) % 8]!]
      d.face([L(u + a[0], out - 0.8 + a[1], 0.4), L(u + b[0], out - 0.8 + b[1], 0.4), L(u + b[0], out - 0.8 + b[1], zc), L(u + a[0], out - 0.8 + a[1], zc)], i % 2 ? ochre : 0xc4954a, 0.5)
    }
  }
  // the floor, the entablature and the roof behind the pediment
  both(d, [L(-half, 0, 0.4), L(half, 0, 0.4), L(half, out, 0.4), L(-half, out, 0.4)], 0xb9b2a5, 0.6)
  for (const v of [0, out]) both(d, [L(-half - 0.3, v, zc), L(half + 0.3, v, zc), L(half + 0.3, v, ze), L(-half - 0.3, v, ze)], v ? white : 0xe9e4d8, 0.8)
  for (const s of [-1, 1]) both(d, [L(s * (half + 0.3), 0, zc), L(s * (half + 0.3), out, zc), L(s * (half + 0.3), out, ze), L(s * (half + 0.3), 0, ze)], 0xe9e4d8, 0.8)
  both(d, [L(-half - 0.3, 0, ze), L(-half - 0.3, out, ze), L(0, out, apex), L(0, 0, apex)], 0x8a5a4b, 0.8)
  both(d, [L(half + 0.3, 0, ze), L(half + 0.3, out, ze), L(0, out, apex), L(0, 0, apex)], 0x7a4f42, 0.8)
  // the pediment: a white frame, the red tympanum inset and the emblem
  both(d, [L(-half - 0.3, out + 0.02, ze), L(half + 0.3, out + 0.02, ze), L(0, out + 0.02, apex)], white, 0.9)
  both(d, [L(-half + 0.9, out + 0.08, ze + 0.35), L(half - 0.9, out + 0.08, ze + 0.35), L(0, out + 0.08, apex - 0.75)], red, 0)
  const disc = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2
    return L(Math.cos(a) * 0.55, out + 0.12, ze + 1.25 + Math.sin(a) * 0.6)
  })
  both(d, disc, 0x6d7075, 0)
}

/**
 * The stone frames of Masjid Raden Patah: on its orange brick walls the dark windows are set in grey-brown
 * stone frames stepped like the outline of a candi, up to a point above and down below.
 */
function masjidFrames(tile: (x: number, y: number) => Drawing) {
  const stone = 0x9b8f7f, glass = 0x2e3338
  let area = 0
  for (let i = 0; i < masjid.length; i++) {
    const [ax, ay] = masjid[i]!, [bx, by] = masjid[(i + 1) % masjid.length]!
    area += ax * by - bx * ay
  }
  const sign = area > 0 ? 1 : -1
  for (let i = 0; i < masjid.length; i++) {
    const [ax, ay] = masjid[i]!, [bx, by] = masjid[(i + 1) % masjid.length]!
    const len = Math.hypot(bx - ax, by - ay)
    if (len < 9) continue
    const tx = (bx - ax) / len, ty = (by - ay) / len, nx = ty * sign, ny = -tx * sign
    const n = Math.max(1, Math.floor(len / 10.5))
    for (let k = 0; k < n; k++) {
      const c = ((k + 0.5) / n) * len, cx = ax + tx * c, cy = ay + ty * c
      const d = tile(cx, cy)
      const L = (u: number, z: number, off: number) => P(cx + tx * u + nx * off, cy + ty * u + ny * off, z)
      const rect = (h: number, z0: number, z1: number, off: number, color: number) => both(d, [L(-h, z0, off), L(h, z0, off), L(h, z1, off), L(-h, z1, off)], color, 0.5)
      // the frame's body, its steps up to a point above and down below, then the window
      rect(2.3, 2, 8.4, 0.12, stone)
      for (const [h, z0, z1] of [[1.8, 8.4, 9.2], [1.3, 9.2, 10], [0.8, 10, 10.8], [0.35, 10.8, 11.5], [1.8, 1.4, 2], [1.2, 0.9, 1.4]] as const) rect(h, z0, z1, 0.12, stone)
      rect(1.5, 2.7, 7.8, 0.2, glass)
      for (const z of [4.4, 6.1]) rect(1.5, z - 0.06, z + 0.06, 0.24, stone)
      for (const u of [-0.5, 0.5]) both(d, [L(u - 0.06, 2.7, 0.24), L(u + 0.06, 2.7, 0.24), L(u + 0.06, 7.8, 0.24), L(u - 0.06, 7.8, 0.24)], stone, 0)
    }
  }
}

// ------------------------------------------------------------------ FKG and the way there

/** A frame on one face of a building: u along the face from `a` to `b`, v out from it, z up. */
function faceFrame(a: readonly [number, number], b: readonly [number, number]) {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]), tx = (b[0] - a[0]) / len, ty = (b[1] - a[1]) / len
  // footprints run anticlockwise, so out is to the right of a→b
  const nx = ty, ny = -tx
  const L = (u: number, v: number, z: number) => P(a[0] + tx * u + nx * v, a[1] + ty * u + ny * v, z)
  const at = (u: number, v: number) => [a[0] + tx * u + nx * v, a[1] + ty * u + ny * v] as const
  return { len, tx, ty, nx, ny, L, at }
}

type Face = readonly [readonly [number, number], readonly [number, number]]
const terra = 0xc8683f, frame = 0xf6f5f1, pane = 0x7f9cba

/** A painter for one face: quads `lift` clear of the building's own wall, so its bands do not show through. */
function facePainter(d: Drawing, f: ReturnType<typeof faceFrame>, lift = 0.2) {
  return (u0: number, u1: number, z0: number, z1: number, v: number, color: number, w = 0.5) =>
    both(d, [f.L(u0, v + lift, z0), f.L(u1, v + lift, z0), f.L(u1, v + lift, z1), f.L(u0, v + lift, z1)], color, w)
}

/**
 * One wing of FKG Gedung Kuliah's long faces, from u0 to u1: grey panels framed in terracotta, white-framed
 * windows floor by floor, light pilasters over the upper floors and a terracotta band of small windows at the top.
 */
function fkgWing(quad: ReturnType<typeof facePainter>, w0: number, w1: number, top: number) {
  const z0 = 0.45, st = 4
  for (let k = 0; k < 6; k++) {
    const sill = z0 + k * st + 1.1
    for (let u = w0 + 2.6; u < w1 - 2.2; u += 2.9) {
      quad(u - 0.85, u + 0.85, sill - 0.15, sill + 1.95, 0.1, frame, 0.4)
      quad(u - 0.68, u + 0.68, sill, sill + 1.8, 0.13, pane, 0)
    }
  }
  for (let u = w0 + 1.15; u < w1 - 1; u += 2.9) quad(u - 0.2, u + 0.2, z0 + 3 * st + 0.3, top - 6, 0.2, 0xeceae4, 0.4)
  quad(w0, w0 + 1.7, z0, top + 0.8, 0.24, terra, 0.7)
  quad(w1 - 1.7, w1, z0, top + 0.8, 0.24, terra, 0.7)
  quad(w0, w1, top - 6, top + 0.8, 0.24, terra, 0.7)
  for (let u = w0 + 2.4; u < w1 - 2; u += 1.9) quad(u - 0.32, u + 0.32, top - 4, top - 2.9, 0.28, frame, 0)
  for (const z of [z0 + st, z0 + 2 * st, z0 + 3 * st]) quad(w0, w1, z - 0.35, z + 0.3, 0.24, terra, 0.6)
  for (const k of [1, 2]) {
    const u = w0 + ((w1 - w0) * k) / 3
    quad(u - 0.6, u + 0.6, z0, z0 + 3 * st + 0.3, 0.24, terra, 0.6)
  }
}

/**
 * A long face of FKG Gedung Kuliah (photos 2023–2025, mokalmakiljaya.com): two terracotta wings and between them
 * a grey bay. On the west the bay holds a curtain of blue glass the full height, glass doors at its foot and a
 * terracotta canopy along the ground floor; on the east it is plain grey with small windows.
 */
function fkgFacade(tile: (x: number, y: number) => Drawing, face: Face, mid: "glass" | "grey") {
  const f = faceFrame(face[0], face[1]), c = f.len / 2
  const d = tile(...f.at(c, 0)), quad = facePainter(d, f)
  const z0 = 0.45, st = 4, top = fkg.eave
  quad(0.3, f.len - 0.3, z0, top, 0.05, 0xd2cfc7, 0.6)
  fkgWing(quad, 0.6, c - 5, top)
  fkgWing(quad, c + 5, f.len - 0.6, top)
  quad(c - 5, c + 5, z0, top + 0.4, 0.08, 0xbdbab3, 0.6)
  if (mid === "grey") {
    for (let k = 0; k < 7; k++) for (const u of [c - 3, c - 1, c + 1, c + 3]) quad(u - 0.4, u + 0.4, z0 + k * st + 1.6, z0 + k * st + 2.5, 0.12, pane, 0)
    return
  }
  quad(c - 2.9, c + 2.9, z0 + st, top - 0.8, 0.14, 0x4b6a92, 0.6)
  for (let u = c - 2.9; u <= c + 2.95; u += 1.45) d.line([f.L(u, 0.38, z0 + st), f.L(u, 0.38, top - 0.8)], 0.7, 0x2c3d55)
  for (let z = z0 + st; z <= top - 0.7; z += 2) d.line([f.L(c - 2.9, 0.38, z), f.L(c + 2.9, 0.38, z)], 0.6, 0x2c3d55)
  for (let k = 1; k < 7; k++) for (const s of [-1, 1]) quad(c + s * 4 - 0.4, c + s * 4 + 0.4, z0 + k * st + 1.2, z0 + k * st + 2.6, 0.12, pane, 0)
  quad(c - 2.6, c + 2.6, z0, z0 + 3.3, 0.14, 0x34404a, 0.6)
  const cz = z0 + st - 0.2, out = 3.2
  both(d, [f.L(5, 0, cz + 0.6), f.L(f.len - 5, 0, cz + 0.6), f.L(f.len - 5, out, cz + 0.6), f.L(5, out, cz + 0.6)], 0xd27a52, 0.7)
  both(d, [f.L(5, out, cz), f.L(f.len - 5, out, cz), f.L(f.len - 5, out, cz + 0.6), f.L(5, out, cz + 0.6)], terra, 0.7)
  both(d, [f.L(5, 0, cz), f.L(f.len - 5, 0, cz), f.L(f.len - 5, out, cz), f.L(5, out, cz)], 0xa8552f, 0.5)
}

/**
 * The south face of FKG Gedung Kuliah, to the road from Jl. Veteran (SurabayaPost, 2023): three floors of
 * terracotta piers round grey bays and white windows; above them a wide curtain of blue glass between two
 * screens of carved terracotta lattice, and "FAKULTAS KEDOKTERAN GIGI" in silver letters along the top.
 */
function fkgSouth(tile: (x: number, y: number) => Drawing) {
  const f = faceFrame(fkg.south[0], fkg.south[1]), len = f.len
  const d = tile(...f.at(len / 2, 0)), quad = facePainter(d, f)
  const z0 = 0.45, st = 4, top = fkg.eave, up = z0 + 3 * st
  quad(0.2, len - 0.2, z0, top + 0.8, 0.05, terra, 0.6)
  // the lower floors: piers and grey bays, two windows a floor in each
  const bays = 6, bw = (len - 1) / bays
  for (let b = 0; b < bays; b++) {
    const u0 = 0.5 + b * bw
    quad(u0 + 0.7, u0 + bw - 0.7, z0, up - 0.4, 0.1, 0xd2cfc7, 0.4)
    for (let k = 0; k < 3; k++) for (const s of [0.3, 0.7]) {
      const u = u0 + bw * s, sill = z0 + k * st + 1.1
      quad(u - 0.75, u + 0.75, sill - 0.15, sill + 1.95, 0.14, frame, 0.4)
      quad(u - 0.6, u + 0.6, sill, sill + 1.8, 0.17, pane, 0)
    }
  }
  for (const z of [z0 + st, z0 + 2 * st, up]) quad(0.2, len - 0.2, z - 0.3, z + 0.3, 0.2, 0xd97a4c, 0.5)
  // the glass, the full width between the screens
  const g0 = 10.5, g1 = len - 10.5
  quad(g0, g1, up + 0.3, top - 0.6, 0.12, 0x4b6a92, 0.6)
  for (let u = g0; u <= g1 + 0.05; u += (g1 - g0) / 9) d.line([f.L(u, 0.36, up + 0.3), f.L(u, 0.36, top - 0.6)], 0.6, 0x2c3d55)
  for (let z = up + 0.3; z <= top - 0.5; z += 1.6) d.line([f.L(g0, 0.36, z), f.L(g1, 0.36, z)], 0.5, 0x2c3d55)
  // the lattice screens: a field of lozenges in a frame
  for (const [s0, s1] of [[1.5, g0 - 0.6], [g1 + 0.6, len - 1.5]] as const) {
    quad(s0, s1, up + 0.3, top - 1.2, 0.3, 0xd98a5e, 0.7)
    const cell = 1.4, cols = Math.max(1, Math.round((s1 - s0) / cell)), cw = (s1 - s0) / cols
    for (let z = up + 0.3; z + cell <= top - 1.1; z += cell)
      for (let k = 0; k < cols; k++) {
        const u = s0 + k * cw + cw / 2, zm = z + cell / 2
        d.line([f.L(u, 0.55, z), f.L(u + cw / 2, 0.55, zm), f.L(u, 0.55, z + cell), f.L(u - cw / 2, 0.55, zm), f.L(u, 0.55, z)], 0.8, 0xa24a26)
      }
  }
  // the name along the top, over the glass
  const text = "FAKULTAS KEDOKTERAN GIGI", h = 0.85, step = 0.66
  for (let i = 0; i < text.length; i++) {
    const [lx, ly] = f.at(len / 2 + (i - (text.length - 1) / 2) * step, 0.5)
    letter(d, text[i]!, lx, ly, f.tx, f.ty, top - 0.35, h, 0.15, 0.04, 0xe4e6e8, 0xb8bcc0)
  }
}

/**
 * The faculty's name board on the corner of the road in from Jl. Veteran (lpmkavling10.com 2022,
 * SurabayaPost 2023): a broad panel of gold on one grey post, the UB emblem in blue at its head and the name in
 * steel letters, "FAKULTAS / KEDOKTERAN GIGI / UNIVERSITAS BRAWIJAYA", facing the road.
 */
function fkgSign(tile: (x: number, y: number) => Drawing) {
  const f = faceFrame(fkg.south[0], fkg.south[1]), [x, y] = f.at(f.len * 0.72, 5)
  const d = tile(x, y)
  const S = (u: number, v: number, z: number) => P(x + f.tx * u + f.nx * v, y + f.ty * u + f.ny * v, z)
  block(d, x, y, 0.5, 0.5, 0, 1.1, 0x8d8f91, 0.6)
  const gold = 0xb89c45, w = 1.9, z0 = 1.1, z1 = 4.4
  for (const v of [0.2, -0.2]) both(d, [S(-w, v, z0), S(w, v, z0), S(w, v, z1), S(-w, v, z1)], gold, 0.8)
  both(d, [S(-w, -0.2, z1), S(w, -0.2, z1), S(w, 0.2, z1), S(-w, 0.2, z1)], 0x9c843a, 0.8)
  for (const u of [-w, w]) both(d, [S(u, -0.2, z0), S(u, 0.2, z0), S(u, 0.2, z1), S(u, -0.2, z1)], 0x9c843a, 0.8)
  // the emblem: a blue shield rimmed in gold
  const shield = (r: number, v: number) => [S(0, v, 3.35 - r * 0.95), S(r * 0.7, v, 3.35 - r * 0.45), S(r * 0.72, v, 3.35 + r * 0.55), S(0, v, 3.35 + r * 0.75), S(-r * 0.72, v, 3.35 + r * 0.55), S(-r * 0.7, v, 3.35 - r * 0.45)]
  both(d, shield(0.8, 0.24), 0xd8b84a, 0.4)
  both(d, shield(0.66, 0.26), 0x1d3a8f, 0)
  d.line([S(0, 0.28, 2.95), S(0, 0.28, 3.75)], 1.6, 0xe0bd4a)
  // the name, three lines, read facing the board: the board's u runs as the face does
  const lines = [["FAKULTAS", 2.25, 0.36], ["KEDOKTERAN GIGI", 1.8, 0.3], ["UNIVERSITAS BRAWIJAYA", 1.4, 0.22]] as const
  for (const [t, z, h] of lines) {
    const step = h * 1.08
    for (let i = 0; i < t.length; i++) {
      const u = (i - (t.length - 1) / 2) * step
      letter(d, t[i]!, x + f.tx * u + f.nx * 0.24, y + f.ty * u + f.ny * 0.24, f.tx, f.ty, z, h, Math.max(0.05, h * 0.18), 0.02, 0xdfe1e3, 0xb0b3b6)
    }
  }
}

/**
 * The RSGM (Rumah Sakit Gigi dan Mulut) on Jl. Veteran (Kanal24, 2025): a white block. On its south face the
 * UB emblem and "RSGM" in blue at the top left, dark windows in pairs, a strip of blue glass up the east side,
 * black louvres over the lower two floors and a red IGD sign at the emergency door; down the west face's south
 * end a narrow strip of dark glass.
 */
function rsgmFront(tile: (x: number, y: number) => Drawing) {
  const f = faceFrame(rsgm.south[0], rsgm.south[1]), d = tile(...f.at(f.len / 2, 0))
  const quad = facePainter(d, f, 0.1), top = rsgm.eave, len = f.len, st = 3.9
  const disc = Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2
    return f.L(4 + Math.cos(a) * 0.9, 0.12, top - 2.4 + Math.sin(a) * 0.9)
  })
  both(d, disc, 0x1f3f95, 0)
  "RSGM".split("").forEach((ch, i) => {
    const [lx, ly] = f.at(6.2 + i * 1.45, 0.12)
    letter(d, ch, lx, ly, f.tx, f.ty, top - 3.3, 1.8, 0.3, 0.03, 0x1f3f95, 0x1f3f95)
  })
  // the windows in pairs, floor by floor above the louvres
  for (let k = 2; k < 8; k++)
    for (const u of [len * 0.32, len * 0.5]) for (const s of [-1, 1]) quad(u + s * 1.45 - 1.15, u + s * 1.45 + 1.15, 0.45 + k * st + 1, 0.45 + k * st + 2.7, 0.05, 0x2d3640, 0.4)
  // the blue glass up the east side
  quad(len - 8.5, len - 3.5, 0.45 + 2 * st, top - 0.5, 0.06, 0x4f7fc0, 0.6)
  for (let u = len - 8.5; u <= len - 3.45; u += 1.25) d.line([f.L(u, 0.2, 0.45 + 2 * st), f.L(u, 0.2, top - 0.5)], 0.6, 0x2a3c5a)
  for (let z = 0.45 + 2 * st; z <= top - 0.4; z += 1.95) d.line([f.L(len - 8.5, 0.2, z), f.L(len - 3.5, 0.2, z)], 0.5, 0x2a3c5a)
  // the louvres
  for (let u = len * 0.45; u < len - 1; u += 0.55) d.line([f.L(u, 0.4, 0.6), f.L(u, 0.4, 8.2)], 0.9, 0x1d1e20)
  d.line([f.L(len * 0.45, 0.4, 8.2), f.L(len - 1, 0.4, 8.2)], 1, 0x1d1e20)
  // IGD, at the east end, by the door
  both(d, [f.L(len - 6, 0.6, 3.2), f.L(len - 2.5, 0.6, 3.2), f.L(len - 2.5, 0.6, 4.2), f.L(len - 6, 0.6, 4.2)], 0xc8312e, 0.5)
  "IGD".split("").forEach((ch, i) => {
    const [lx, ly] = f.at(len - 5.1 + i * 0.85, 0.65)
    letter(d, ch, lx, ly, f.tx, f.ty, 3.35, 0.7, 0.13, 0.01, 0xffffff, 0xffffff)
  })
  // the other faces: dark windows in pairs, floor by floor, a little apart
  for (const face of [rsgm.east, rsgm.north, rsgm.west]) {
    const g = faceFrame(face[0], face[1]), gq = facePainter(tile(...g.at(g.len / 2, 0)), g, 0.1)
    for (let k = 1; k < 8; k++)
      for (let u = 5; u < g.len - 6; u += 7) for (const s of [0, 2.5]) gq(u + s, u + s + 2.1, 0.45 + k * st + 1, 0.45 + k * st + 2.6, 0.05, 0x2d3640, 0.4)
  }
  const w = faceFrame(rsgm.west[0], rsgm.west[1]), dw = tile(...w.at(w.len - 4, 0))
  both(dw, [w.L(w.len - 4.2, 0.12, 4.4), w.L(w.len - 3, 0.12, 4.4), w.L(w.len - 3, 0.12, top - 1), w.L(w.len - 4.2, 0.12, top - 1)], 0x27313c, 0.5)
}

/**
 * The FKG entrance from Jl. Veteran (KartaView 2714906/569, 2020): two dark stone pillars, each crowned with
 * three thin white slabs, and a boom across the way between them.
 */
function fkgGate(tile: (x: number, y: number) => Drawing) {
  // north of Jl. Veteran's kerb, either side of the road in
  const y = -443.2
  for (const x of [16.8, 26.6]) {
    const d = tile(x, y)
    block(d, x, y, 1.1, 1.1, 0, 4.4, 0x3b3d41, 0.7)
    for (const z of [3.2, 3.75, 4.3]) block(d, x, y, 1.7, 1.7, z, z + 0.14, 0xeeeeea, 0.5)
    block(d, x, y, 0.7, 0.7, 4.44, 5.1, 0x3b3d41, 0.6)
  }
  liftGate(tile(18.2, y), 18.2, y, 1, 7.6)
}

/**
 * Along Jl. Veteran on the campus side (KartaView 2020): the kerb painted black and white, a broad pavement of
 * red-brown blocks behind it, and solar street lamps on it.
 */
function veteranKerb(tile: (x: number, y: number) => Drawing) {
  for (let i = 0; i + 1 < veteranNorth.length; i++) {
    const [ax, ay] = veteranNorth[i]!, [bx, by] = veteranNorth[i + 1]!
    const len = Math.hypot(bx - ax, by - ay), tx = (bx - ax) / len, ty = (by - ay) / len
    // north of the carriageway: its left going east
    const nx = -ty, ny = tx
    for (let s = 0; s < len - 0.5; s += 1) {
      const x = ax + tx * s + nx * 6.15, y = ay + ty * s + ny * 6.15
      // the gap where the road to FKG leaves
      if (x > 14 && x < 30) continue
      const d = tile(x, y), e = 0.5
      flat(d, [[x, y], [x + tx * e * 2, y + ty * e * 2], [x + tx * e * 2 + nx * 0.3, y + ty * e * 2 + ny * 0.3], [x + nx * 0.3, y + ny * 0.3]], 0.3, Math.floor(s) % 2 ? 0xf2f1ec : 0x2b2c2e, 0.3)
    }
    for (let s = 0; s < len; s += 6) {
      const e = Math.min(len, s + 6)
      const p = (t: number, o: number): readonly [number, number] => [ax + tx * t + nx * o, ay + ty * t + ny * o]
      const m = p((s + e) / 2, 8)
      if (m[0] > 14 && m[0] < 30) continue
      flat(tile(m[0], m[1]), [p(s, 6.45), p(e, 6.45), p(e, 10), p(s, 10)], 0.11, 0xb98b74, 0)
    }
    for (let s = 10; s < len - 3; s += 26) {
      const x = ax + tx * s + nx * 7, y = ay + ty * s + ny * 7
      if (x > 10 && x < 34) continue
      solarLamp(tile, x, y, nx, ny)
    }
  }
}

/** A street lamp with its solar panel: a tall grey pole, the panel tilted at its top, the lamp out over the road. */
function solarLamp(tile: (x: number, y: number) => Drawing, x: number, y: number, nx: number, ny: number) {
  const d = tile(x, y)
  d.line([P(x, y, 0), P(x, y, 8)], 1.4, 0x7c8084)
  d.line([P(x, y, 7.6), P(x - nx * 1.8, y - ny * 1.8, 8.1)], 1.1, 0x7c8084)
  d.ellipsoid((x - nx * 1.9) / CELL_M, -(y - ny * 1.9) / CELL_M, 8.05 * PX, 0.3 / CELL_M, 0.3 / CELL_M, 0.1 * PX, 0xf4f1e2, 0.5, undefined, 8)
  const tx = ny, ty = -nx
  both(d, [P(x - tx * 0.7, y - ty * 0.7, 8.2), P(x + tx * 0.7, y + ty * 0.7, 8.2), P(x + tx * 0.7 + nx * 0.6, y + ty * 0.7 + ny * 0.6, 8.75), P(x - tx * 0.7 + nx * 0.6, y - ty * 0.7 + ny * 0.6, 8.75)], 0x223a66, 0.6)
}

/**
 * The way from the Veteran gate to FKG (KartaView 2443382, June 2020). North from the gate: grey paving with a
 * yellow line down the middle, short stone lanterns along its east kerb and a tall blue portal on the verge by
 * the blue-roofed hall. Then east to FKG: street lamps on its north side, and a blue sign at the turn.
 */
function wayToFkg(tile: (x: number, y: number) => Drawing) {
  for (let i = 0; i + 1 < toFkg.length; i++) {
    const [ax, ay] = toFkg[i]!, [bx, by] = toFkg[i + 1]!
    const len = Math.hypot(bx - ax, by - ay), tx = (bx - ax) / len, ty = (by - ay) / len
    if (i === 0) {
      // the yellow line, in pieces so each lies in its own tile
      for (let s = 0; s < len; s += 6) {
        const e = Math.min(len, s + 6), [sx, sy, ex, ey] = [ax + tx * s, ay + ty * s, ax + tx * e, ay + ty * e]
        const d = tile((sx + ex) / 2, (sy + ey) / 2), w = 0.08
        flat(d, [[sx - ty * w, sy + tx * w], [ex - ty * w, ey + tx * w], [ex + ty * w, ey - tx * w], [sx + ty * w, sy - tx * w]], 0.135, 0xe2b52c, 0)
      }
      // stone lanterns on the east kerb
      for (let s = 6; s < len - 2; s += 7.5) lantern(tile, ax + tx * s + ty * 4, ay + ty * s - tx * 4)
      continue
    }
    // north of the way going east: the side away from the buildings
    const ox = -ty * 4.2, oy = tx * 4.2
    for (let s = 8; s < len - 4; s += 16) lamp(tile, ax + tx * s + ox, ay + ty * s + oy)
  }
  portal(tile, -113, -401)
  directory(tile, -126.8, -421)
  signFkg(tile, -106, -345, 0, -1)
}

/** A garden lantern of dark stone, a pale globe on top: the kind that lines the campus kerbs. */
function lantern(tile: (x: number, y: number) => Drawing, x: number, y: number) {
  const d = tile(x, y)
  box(d, x - 0.22, x + 0.22, y - 0.22, y + 0.22, 0, 1.25, 0x55585c, 0.5)
  box(d, x - 0.3, x + 0.3, y - 0.3, y + 0.3, 1.25, 1.38, 0x3f4245, 0.5)
  d.ellipsoid(x / CELL_M, -y / CELL_M, 1.62 * PX, 0.2 / CELL_M, 0.2 / CELL_M, 0.22 * PX, 0xf1ead2, 0.5, undefined, 8)
}

/**
 * The grey board on the west verge of the way in, facing those leaving by the Veteran gate: a heading and the
 * faculties down it in white (KartaView 2443382/198, 2020).
 */
function directory(tile: (x: number, y: number) => Drawing, x: number, y: number) {
  const d = tile(x, y)
  for (const u of [-0.55, 0.55]) d.line([P(x + u, y, 0), P(x + u, y, 0.5)], 1.6, 0x6d7075)
  box(d, x - 0.7, x + 0.7, y - 0.08, y + 0.08, 0.5, 2.9, 0x8e9296, 0.6)
  d.line([P(x - 0.55, y + 0.1, 2.65), P(x + 0.4, y + 0.1, 2.65)], 1.6, 0xffffff)
  for (let k = 0; k < 6; k++) d.line([P(x - 0.55, y + 0.1, 2.3 - k * 0.27), P(x + 0.2 - (k % 3) * 0.12, y + 0.1, 2.3 - k * 0.27)], 0.8, 0xf2f2f2)
}

/** The tall blue portal frame on the verge, facing along the way. */
function portal(tile: (x: number, y: number) => Drawing, x: number, y: number) {
  const d = tile(x, y), blue = 0x2c5fd0
  for (const u of [-1.3, 1.3]) box(d, x + u - 0.18, x + u + 0.18, y - 0.18, y + 0.18, 0, 6.2, blue, 0.6)
  box(d, x - 1.48, x + 1.48, y - 0.18, y + 0.18, 6.2, 6.55, blue, 0.6)
}

function lamp(tile: (x: number, y: number) => Drawing, x: number, y: number) {
  const d = tile(x, y)
  drum(d, x, y, 0.16, 0, 0.5, 0x6a6c70, 0x6a6c70, 6, 0.5)
  d.line([P(x, y, 0.5), P(x, y, 6.2)], 1.3, 0x4a4d52)
  d.ellipsoid(x / CELL_M, -y / CELL_M, 6.45 * PX, 0.32 / CELL_M, 0.32 / CELL_M, 0.3 * PX, 0xf3eed8, 0.6, undefined, 8)
}

/** A blue campus signpost facing (nx, ny): "FKG" and an arrow to the reader's right. */
function signFkg(tile: (x: number, y: number) => Drawing, x: number, y: number, nx: number, ny: number) {
  const d = tile(x, y), tx = ny, ty = -nx
  const L = (u: number, v: number, z: number) => P(x + tx * u + nx * v, y + ty * u + ny * v, z)
  for (const u of [-1.1, 1.1]) d.line([L(u, 0, 0), L(u, 0, 2.6)], 1.2, 0x6d7075)
  both(d, [L(-1.4, 0.05, 1.7), L(1.4, 0.05, 1.7), L(1.4, 0.05, 2.7), L(-1.4, 0.05, 2.7)], 0x1f3f95, 0.6)
  // a reader facing the sign has -t on their right: the letters read that way, the arrow points to it
  "FKG".split("").forEach((ch, i) => {
    const u = 1.05 - i * 0.5
    letter(d, ch, x + tx * u + nx * 0.12, y + ty * u + ny * 0.12, -tx, -ty, 1.92, 0.55, 0.1, 0.01, 0xffffff, 0xffffff)
  })
  both(d, [L(-0.35, 0.13, 2.13), L(-0.95, 0.13, 2.13), L(-0.95, 0.13, 2.27), L(-0.35, 0.13, 2.27)], 0xffffff, 0)
  both(d, [L(-0.9, 0.13, 1.98), L(-1.25, 0.13, 2.2), L(-0.9, 0.13, 2.42)], 0xffffff, 0)
}

// ------------------------------------------------------------------ Raden Wijaya

/**
 * Arca Raden Wijaya sebagai Harihara, berwarna tembaga di atas alas batu gelap bertangga, diapit dua dewi
 * (Laksmi dan Parwati, seperti di lambang UB) dan lampu surya.
 */
function raja(d: Drawing) {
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

