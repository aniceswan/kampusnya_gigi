/**
 * Rupa gedung Universitas Brawijaya dari foto (Wikimedia Commons: "Universitas-Brawijaya-tampak-dari-atas.jpg",
 * "Rektorat Universitas Brawijaya.jpg", "MonumenTuguUB.jpg", seri "… 270925 Universitas Brawijaya", "Gedung A/B/C FISIP UB").
 * Gedung UB umumnya berdinding krem di bawah atap limas abu-abu gelap (`campusLook`); gedung-gedung baru
 * berdinding bata merah ekspos, konsep "Majapahit" kampus ini. Jumlah lantai dari OpenStreetMap kecuali disebut.
 */
import type { Look } from "../looks.ts"

const cream: readonly [number, number] = [0xf0e9d6, 0xc7bea6]
const brick: readonly [number, number] = [0xc96c4d, 0x9d4f36]
const slate = 0x4f5357

/** Gedung kampus UB yang tak punya entri sendiri: dinding krem, atap limas abu-abu gelap. */
export const campusLook: Look = { style: "limas", wall: cream, roof: slate, photo: "Universitas-Brawijaya-tampak-dari-atas.jpg" }

export const looks: ReadonlyArray<readonly [RegExp, Look]> = [
  // the tower facing Lapangan Rektorat: seven office floors, a meeting floor and a utility floor, about 40 m
  // (skripsi "Studi Implementasi Konsep Green Building pada Gedung Rektorat UB"), a roof in tiers and a spire
  [/^Gedung Rektorat$/i, { style: "limas", levels: 9, wall: cream, roof: slate, tiers: 3, spire: true, photo: "BundaranrektoratUB.jpg (id.wikipedia)" }],
  [/^Gedung Rektorat (Lama|Junction)/i, { style: "limas", wall: cream, roof: slate, photo: "Universitas-Brawijaya-tampak-dari-atas.jpg" }],
  [/^Masjid Raden Patah/i, { style: "tajug", wall: brick, roof: 0x45484b, photo: "03 270925 Masjid Raden patah Universitas Brawijaya.jpg" }],
  // the newer buildings in exposed red brick with white bands (the "Majapahit" concept, Medcom 2022–2023)
  [/^Gedung Layanan Bersama$/i, { style: "limas", wall: brick, roof: slate, band: 0xefe9dc, photo: "Universitas-Brawijaya-tampak-dari-atas.jpg" }],
  // the Auditorium Brawijaya and the Gedung Entrepreneurship Terpadu (2021–2023): dark red exposed brick in a
  // deep grid of windows over a white base, "modern architecture from the local wisdom of Majapahit"
  // (medcom.id 2024; industry.co.id: opened by the Minister of Public Works); six floors and a semi-basement
  [/^(Gedung Tekno Enterpreneurship|Gedung Pandhita Majapahit)$/i,
    { style: "modern", levels: 6, wall: [0xa8443a, 0x7e2f28], band: 0xeeeae0, photo: "medcom.id: Padukan Arsitektur Modern dan Majapahit" }],
  // Gedung Widyaloka, the convention hall: tan walls under a tall hipped roof with flared eaves (behind the
  // clock tower in "MonumenTuguUB.jpg")
  [/Widyaloka/i, { style: "limas", levels: 4, wall: [0xdcc196, 0xad946d], roof: 0x77736e, photo: "MonumenTuguUB.jpg" }],
  [/^FT Dekanat$/i, { style: "modern", wall: [0xece9e2, 0xc2beb4], band: 0xb23a32, photo: "01 270925 universitas brawijaya.jpg" }],
  [/^FISIP Gedung/i, { style: "modern", wall: [0xeeeae0, 0xc4bfb2], photo: "Gedung C FISIP Universitas Brawijaya 1.jpg" }],
  [/^(Fakultas Ekonomi & Bisnis|FEB Gedung)/i, { style: "limas", wall: [0xf5f3ec, 0xcfcbbf], roof: slate, photo: "07 270925 Universitas Brawijaya.jpg" }],
  [/^Samantha Krida/i, { style: "limas", levels: 3, wall: cream, roof: slate, photo: "Universitas-Brawijaya-tampak-dari-atas.jpg" }]
]
