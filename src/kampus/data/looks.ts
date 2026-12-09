/**
 * Bentuk "rupa gedung dari foto": jumlah lantai, bentuk atap dan warna dinding yang tak tercatat di OpenStreetMap.
 * Tabel untuk UB ada di `data/ub/looks.ts`; gedung yang tak ada di tabel memakai tebakan dari jenis dan tapaknya
 * (`styleOf` di campus.ts) atau rupa umum kampus (`campusLook`).
 */
import type { Style } from "../campus.ts"

export interface Look {
  readonly style?: Style
  /** Nama tampilan bila nama OSM-nya kurang jelas. */
  readonly label?: string
  readonly levels?: number
  /** Abaikan tinggi dari OSM (yang salah, mis. Labtek VIII 12 m padahal kembar dengan Labtek V). */
  readonly ignoreHeight?: boolean
  /** Dinding: terang dan gelap. */
  readonly wall?: readonly [number, number]
  readonly roof?: number
  /** Gedung modern: kisi logam di lantai atas, jalur kaca biru, sirip tegak, lis warna. */
  readonly screen?: boolean
  readonly glassStrip?: boolean
  readonly fins?: boolean
  /** Dinding polos tanpa pita jendela: jendelanya digambar sendiri (RSGM UB, di `ub-landmarks.ts`). */
  readonly plain?: boolean
  readonly band?: number
  /** Pita berwarna di bawah jendela tiap lantai. */
  readonly floorBand?: number
  /** Atap limas bersusun (tingkat di atas atap utama) dan menara runcing di puncaknya. */
  readonly tiers?: number
  readonly spire?: boolean
  /** Foto acuan (nama berkas di Wikimedia Commons). */
  readonly photo: string
}

export function lookIn(table: ReadonlyArray<readonly [RegExp, Look]>, name: string): Look | null {
  for (const [re, look] of table) if (re.test(name)) return look
  return null
}
