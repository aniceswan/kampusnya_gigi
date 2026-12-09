/**
 * Satu kampus yang bisa dibuka peta ini: datanya dari OpenStreetMap, rupa gedung dari foto, sejarahnya,
 * dan kata-kata serta pandangan yang khas kampus itu. Lihat `sites/ub.ts`.
 */
import type { Building } from "./campus.ts"
import type { BuildingInfo } from "./data/info.ts"
import type { Look } from "./data/looks.ts"
import type { Drawing } from "../render/pixi3d/assets/primitives.ts"
import type { OsmCampus } from "./types.ts"

export type SiteId = "ub"

export interface Site {
  readonly id: SiteId
  /** Nama aplikasi untuk kampus ini, dan keterangan di bawahnya. */
  readonly brand: string
  readonly tagline: string
  /** Sebutan singkat kampusnya ("Kampus ITB"), dan kota/daerah di sekelilingnya. */
  readonly short: string
  readonly city: string
  /** Kalimat pembuka di menu, dan keterangan pilihan "Jalan kaki" dan "Tentang kampus". */
  readonly lede: string
  readonly walkNote: string
  readonly aboutNote: string
  readonly osm: OsmCampus
  readonly looks: ReadonlyArray<readonly [RegExp, Look]>
  /** Rupa gedung kampus yang tak ada di `looks` (bila kampus itu punya gaya umum); tanpa ini dipakai gaya ITB. */
  readonly campusLook?: Look
  /** Rupa gedung tanpa nama di OSM, menurut id-nya (dari foto jalanan). */
  readonly lookById?: ReadonlyMap<number, Look>
  readonly story: BuildingInfo
  readonly info: ReadonlyArray<readonly [RegExp, BuildingInfo]>
  /** Pandangan awal peta. */
  readonly home: { readonly x: number; readonly y: number; readonly heading: number; readonly elevation: number; readonly zoom: number }
  /** Tempat mulai jalan kaki (gerbang utama) dan arahnya dari utara (derajat). */
  readonly gate: { readonly x: number; readonly y: number; readonly heading: number }
  /** Jalan-jalan raya di sekitar kampus: lebih banyak pohon di tepinya, lebih banyak orang datang darinya. */
  readonly avenues: RegExp
  /** Gunung di cakrawala: [arah dari utara (°), jarak (km), tinggi di atas kampus (m), setengah lebar (km)]. */
  readonly peaks: ReadonlyArray<readonly [number, number, number, number]>
  /**
   * Gerbang, tugu dan penanda khas kampus yang tak tercatat sebagai gedung: `draw` menggambarnya ke petak
   * peta (`tile` memberi petak untuk suatu titik, dalam meter), `clear` menandai tempat yang dibiarkan tanpa pohon.
   */
  readonly landmarks?: {
    readonly draw: (tile: (x: number, y: number) => Drawing) => void
    readonly clear: (x: number, y: number) => boolean
  }
  /** Lambang di menu (SVG). */
  readonly emblem: string
}

export const sites: Record<SiteId, { readonly name: string; readonly load: () => Promise<Site> }> = {
  ub: { name: "Universitas Brawijaya · Malang", load: async () => (await import("./sites/ub.ts")).site }
}

export function siteIdOf(_value: string | null | undefined): SiteId {
  return "ub"
}

export function infoIn(site: Site, b: Building): BuildingInfo | null {
  for (const [re, info] of site.info) if (re.test(b.name)) return info
  return null
}
