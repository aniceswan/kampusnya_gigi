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
  // FILKOM after the Sketchfab models of its buildings (Tom Gustin 2021, Mohamad Faisal Amir): Gedung F a cream
  // tower of 12 floors under an orange tile hip roof edged in navy; A, G and the extension under orange tiles;
  // Gedung H and the CC under navy blue roofs. Thirteen floors with the roof floor ("10 Gedung Tertinggi di Kota
  // Malang", 2017)
  [/^FILKOM F$/i, { style: "limas", wall: cream, roof: 0xc0643c, band: 0x34406a, photo: "Sketchfab: Gedung F - FILKOM (Tom Gustin)" }],
  [/^FILKOM (A|G|Ext\.)$/i, { style: "limas", wall: cream, roof: 0xc0643c, photo: "Sketchfab: Gedung A, G - FILKOM (Tom Gustin)" }],
  [/^FILKOM H$/i, { style: "limas", wall: cream, roof: 0x36426c, photo: "Sketchfab: Gedung H - FILKOM (Tom Gustin)" }],
  // the new FIA building (2015–2017): twelve floors, white, square dark windows, a strip of blue glass up the
  // front, a dark grey base (DIANNS 2017 photo; FIA UB "Peletakan Batu Pertama Gedung Baru FIA UB 12 Lantai")
  [/^FIA E$/i, { style: "modern", levels: 12, wall: [0xf4f3ef, 0xcdcbc4], glassStrip: true, photo: "dianns.org: Gedung Baru FIA UB (2017)" }],
  // "the red building of the Faculty of Law" (Radar Malang, "Kenali Fasilitas dan Denah dari Kampus UB Malang");
  // Gedung C has its hall on the 10th floor (Hukumonline)
  [/^Fakultas Hukum Gedung C$/i, { style: "limas", levels: 10, wall: [0xb9483b, 0x8d3329], roof: slate, band: 0xefe9dc, photo: "Hukumonline: Gedung C Lantai 10" }],
  [/^Fakultas Hukum Gedung A$/i, { style: "limas", wall: [0xb9483b, 0x8d3329], roof: slate, band: 0xefe9dc, photo: "Radar Malang: gedung merah milik Fakultas Hukum" }],
  [/^Samantha Krida/i, { style: "limas", levels: 3, wall: cream, roof: slate, photo: "Universitas-Brawijaya-tampak-dari-atas.jpg" }]
]
