/** Bentuk info dan sejarah gedung (isinya untuk UB di `data/ub/info.ts`). Hanya yang ada sumbernya yang ditulis. */
export interface Source {
  readonly title: string
  readonly url: string
}
export interface BuildingInfo {
  /** Nama resmi atau nama lain gedung. */
  readonly official?: string
  /** Ringkas: kapan dibangun/diresmikan. */
  readonly built?: string
  readonly architect?: string
  /** Fungsi sekarang. */
  readonly use: string
  /** Sejarah, satu paragraf tiap butir. */
  readonly history: ReadonlyArray<string>
  /** Fakta menarik dan cerita kampus. */
  readonly facts?: ReadonlyArray<string>
  readonly sources: ReadonlyArray<Source>
}
