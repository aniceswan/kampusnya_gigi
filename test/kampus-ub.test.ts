import assert from "node:assert/strict"
import { test } from "node:test"
import { loadCampus } from "../src/kampus/campus.ts"
import { site } from "../src/kampus/sites/ub.ts"
import { infoIn } from "../src/kampus/site.ts"
import { WalkGraph } from "../src/kampus/walk.ts"
import { drawBuilding } from "../src/kampus/models.ts"
import { drawGround, drawSurroundings, plantTrees } from "../src/kampus/ground.ts"
import { inside } from "../src/kampus/geo.ts"
import { Drawing } from "../src/render/pixi3d/assets/primitives.ts"
import { vertex3 } from "../src/render/pixi3d/assets/space.ts"
import { makePerson } from "../src/render/pixi3d/assets/people.ts"
import { CELL_M, PX } from "../src/kampus/ink.ts"
import { P } from "../src/kampus/ink.ts"

const campus = loadCampus(site)
const graph = new WalkGraph(campus)
const named = (re: RegExp) => campus.buildings.find((b) => re.test(b.name))

test("Universitas Brawijaya: the landmarks are on campus, the Rektorat a tower of 9 floors under three tiers", () => {
  for (const re of [/^Gedung Rektorat$/, /^Samantha Krida/, /^Masjid Raden Patah/, /^Perpustakaan Brawijaya$/, /^FILKOM F$/]) {
    const b = named(re)
    assert.ok(b, `${re} is on the map`)
    assert.ok(b.campus, `${re} is on campus`)
  }
  const rektorat = named(/^Gedung Rektorat$/)!
  assert.equal(rektorat.levels, 9)
  assert.equal(rektorat.look?.tiers, 3)
  assert.ok(rektorat.top > 30 && rektorat.top < 45, `${rektorat.top} m`)
  // the multipolygon buildings come through, and the campus's own look replaces the ITB roofs
  assert.ok(campus.buildings.filter((b) => b.campus).length > 200)
  assert.ok(!campus.buildings.some((b) => b.campus && (b.style === "tumpang" || b.style === "labtek" || b.style === "aula")))
})

test("Universitas Brawijaya: every building draws finite, every story finds its building", () => {
  for (const b of campus.buildings) {
    const d = new Drawing(`g${b.id}`, b.label, "")
    drawBuilding(d, b, graph.doors.get(b.id))
    assert.ok(d.asset.faces.length > 4, `${b.label} has faces`)
    for (const f of d.asset.faces) for (const p of f.points) assert.ok(p.every(Number.isFinite), `${b.label} ${b.id} has a finite drawing`)
  }
  for (const [re, info] of site.info) {
    const b = campus.buildings.find((x) => re.test(x.name))
    assert.ok(b, `${re} finds a building`)
    assert.equal(infoIn(site, b), info)
    for (const s of info.sources) assert.match(s.url, /^https:\/\//)
  }
  const trees = plantTrees(campus)
  assert.ok(trees.length > 800)
  assert.ok(drawGround(campus, trees).length > 10)
  const { mountains } = drawSurroundings(campus)
  assert.ok(mountains.asset.faces.length > 50)
})

test("Universitas Brawijaya: the walk starts before the Veteran gate, clear of buildings, and reaches the Rektorat", () => {
  const { x, y } = site.gate
  assert.ok(inside(x, y, campus.data.campus) || Math.hypot(x + 128, y + 436) < 70, "at the gate")
  assert.ok(!campus.buildings.some((b) => inside(x, y, b.footprint)))
  const rektorat = graph.doors.get(named(/^Gedung Rektorat$/)!.id)!
  assert.ok(graph.sources.length >= 2)
  assert.ok(graph.path(graph.sources[0]!.node, rektorat.node).length > 0)
})

test("one scale everywhere: a person is 1.7 m, a metre is as long across as up", () => {
  const across = vertex3(P(1, 0, 0)), up = vertex3(P(0, 0, 1)), north = vertex3(P(0, 1, 0))
  assert.ok(Math.abs(across[0] - up[1]) < 1e-9 && Math.abs(-north[2] - up[1]) < 1e-9, "x, y and z metres are equal in the world")
  const figure = makePerson("t", "t", { coat: 0x888888, trim: 0x444444, skin: 0xd6a47c, hat: "none", long: false })
  const top = Math.max(...figure.faces.flatMap((f) => f.points.map((p) => p[2])))
  assert.ok(top / 10 > 1.5 && top / 10 < 1.8, `a person stands ${(top / 10).toFixed(2)} m`)
  for (const b of campus.buildings) {
    assert.ok(b.top > b.eave && b.eave > 2, `${b.label} ${b.id} has walls and a roof`)
    assert.ok(b.top < 80, `${b.label} ${b.id} is not a tower of ${b.top} m`)
  }
})

test("Universitas Brawijaya: the clock tower in the Bundaran, the goddess before the Veteran gate, no tree in them", async () => {
  const { ubLandmarks } = await import("../src/kampus/sites/ub-landmarks.ts")
  // the clock (OSM amenity=clock) and the monument on the Jl. Veteran island are kept clear
  assert.ok(ubLandmarks.clear(-5, -77) && ubLandmarks.clear(-123, -490) && ubLandmarks.clear(-128, -450))
  // the "I ♥ UB" sign on the edge of Lapangan Rektorat
  assert.ok(ubLandmarks.clear(-105, -70))
  assert.ok(ubLandmarks.clear(-103, -51))
  assert.ok(!ubLandmarks.clear(-34, -66))
  // the forecourt of FKG Gedung Kuliah stays open
  assert.ok(ubLandmarks.clear(-20, -370))
  // the split brick gate either side of the road in, before the canopy
  assert.ok(ubLandmarks.clear(-143, -465.5) && ubLandmarks.clear(-113, -465.5))
  const trees = plantTrees(campus)
  assert.ok(!trees.some((t) => ubLandmarks.clear(t.x, t.y)))
  const tiles = drawGround(campus, trees, { sides: 8, variety: true })
  for (const t of tiles) for (const f of t.drawing.asset.faces) {
    assert.ok(Number.isInteger(f.color) && f.color >= 0, `a face of ${t.key} without a colour`)
    assert.ok(f.points.every((p) => p.every(Number.isFinite)))
  }
  // the open lawn of Lapangan Rektorat
  const lawn = campus.data.areas.find((a) => a.n === "Lapangan Rektorat UB")!
  assert.equal(lawn.k, "lapangan")
})

test("Universitas Brawijaya: FILKOM under orange tiles, the new FIA white and twelve floors, the Faculty of Law in red bands", () => {
  assert.equal(named(/^FILKOM G$/)!.look?.roof, 0xc0643c)
  const fia = named(/^FIA E$/)!
  assert.equal(fia.levels, 12)
  assert.equal(fia.style, "modern")
  assert.equal(named(/^Fakultas Hukum Gedung C$/)!.levels, 10)
  assert.equal(named(/^Fakultas Hukum Gedung A$/)!.look?.floorBand, 0xb3525b)
})

test("Universitas Brawijaya: the faculties after the Google Maps photos, the mushollas keep their roofs", () => {
  const feb = named(/^FEB Gedung Utama$/)!
  assert.equal(feb.levels, 12)
  assert.ok(feb.top > 45 && feb.top < 70, `FEB ${feb.top} m`)
  assert.equal(named(/^FK GPB$/)!.levels, 12)
  assert.equal(named(/^FPIK Gedung B$/)!.levels, 10)
  assert.equal(named(/^FT Dekanat$/)!.look?.tiers, 2)
  for (const re of [/^FT Mushola$/, /^FBiPK Mushola$/]) assert.equal(named(re)!.style, "tajug", `${re}`)
})

test("UB: the unnamed hall by the way in takes its look from the street photos, FKG A its two floors", () => {
  const c = loadCampus(site)
  const hall = c.buildings.find((b) => b.id === 395819953)
  assert.equal(hall?.look?.roof, 0x2d58b0)
  assert.equal(c.buildings.find((b) => b.name === "FKG A")?.levels, 2)
})

test("UB: no landmark stands inside a building, and the trees keep out of the porch of Fakultas Hukum", async () => {
  const { ubLandmarks } = await import("../src/kampus/sites/ub-landmarks.ts")
  const c = loadCampus(site)
  const ins = (x: number, y: number, r: ReadonlyArray<readonly [number, number]>) => {
    let o = false
    for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
      const [xi, yi] = r[i]!, [xj, yj] = r[j]!
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) o = !o
    }
    return o
  }
  const edge = (x: number, y: number, r: ReadonlyArray<readonly [number, number]>) => {
    let m = Infinity
    for (let i = 0; i < r.length; i++) {
      const [ax, ay] = r[i]!, [bx, by] = r[(i + 1) % r.length]!, dx = bx - ax, dy = by - ay
      const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)))
      m = Math.min(m, Math.hypot(x - ax - t * dx, y - ay - t * dy))
    }
    return m
  }
  const record = new Drawing("landmarks", "landmarks", "")
  site.landmarks!.draw(() => record)
  const points = [...record.asset.faces.flatMap((f) => f.points), ...record.asset.strokes.flatMap((st) => st.points)].map((v) => [v[0] * CELL_M, -v[1] * CELL_M, v[2] / PX] as const)
  assert.ok(points.length > 1000)
  const inside = points.filter(([x, y, z]) => c.buildings.some((b) => z < b.eave - 0.5 && ins(x, y, b.footprint) && edge(x, y, b.footprint) > 0.8))
  assert.deepEqual(inside.slice(0, 3), [])
  assert.ok(ubLandmarks.clear(-94, 139))
})
