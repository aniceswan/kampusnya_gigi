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
  // white walls under dark brown tiles in tiers and an antenna mast (Google Maps photo from the roof of FIB
  // Gedung A, Nov 2019; "BundaranrektoratUB.jpg")
  [/^Gedung Rektorat$/i, { style: "limas", levels: 9, wall: [0xe3e5de, 0xb9bcb4], roof: 0x4f4a48, tiers: 3, spire: true, photo: "Wikimedia Commons: 06 and 08 270925 Universitas Brawijaya.jpg; Google Maps: from FIB Gedung A (2019)" }],
  [/^Gedung Rektorat (Lama|Junction)/i, { style: "limas", wall: cream, roof: slate, photo: "Universitas-Brawijaya-tampak-dari-atas.jpg" }],
  // orange brick in grey stone frames stepped like a candi, a dark tajug roof; its minaret is the brick tower
  // with the golden dome ("menara" style, Google Maps photo)
  [/^Masjid Raden Patah/i, { style: "tajug", wall: [0xd0693f, 0xa14f2f], roof: 0x45484b, photo: "03 270925 Masjid Raden patah Universitas Brawijaya.jpg" }],
  // Gedung Layanan Bersama: a white office tower of ten floors, close white pilasters between deep windows,
  // a dark stone podium and a flat dark overhanging roof (Flickr photo, via SkyscraperCity)
  [/^Gedung Layanan Bersama$/i, { style: "modern", levels: 10, wall: [0xf3f3f0, 0xc9c9c4], fins: true, photo: "Flickr: Gedung Layanan Bersama UB" }],
  // the Auditorium Brawijaya and the Gedung Entrepreneurship Terpadu (2021–2023): dark red exposed brick in a
  // deep grid of windows over a white base, "modern architecture from the local wisdom of Majapahit"
  // (medcom.id 2024; industry.co.id: opened by the Minister of Public Works); six floors and a semi-basement
  [/^(Gedung Tekno Enterpreneurship|Gedung Pandhita Majapahit)$/i,
    { style: "modern", levels: 6, wall: [0xa8443a, 0x7e2f28], band: 0xeeeae0, photo: "medcom.id: Padukan Arsitektur Modern dan Majapahit" }],
  // Gedung Widyaloka, the convention hall: white walls on tall round columns, long dark window bands, a high
  // gabled canopy over the great stair (Flickr UB 2010; "MonumenTuguUB.jpg")
  [/Widyaloka/i, { style: "limas", levels: 4, wall: [0xf4f4f1, 0xcacac5], roof: 0x77736e, photo: "Flickr ub_pictures: Widyaloka; MonumenTuguUB.jpg" }],
  // Gedung Dekanat FT: a cream tower under a tall roof in tiers of brown tiles, its spire, between low halls
  // under great steep hipped roofs of the same tiles (drone photos on Google Maps, Nov 2023)
  [/^FT Dekanat$/i, { style: "limas", wall: [0xf4eee2, 0xcbc3b2], roof: 0x8f5f4c, tiers: 2, spire: true, photo: "Google Maps: Fakultas Teknik UB (Nov 2023)" }],
  // FISIP A and B: cream walls, bright orange panels and grey piers over a grey stone base, deep eaves and a
  // dark brown pyramid roof (Google Maps; FISIP UB); C, the newest: pale walls in mauve frames and glass under
  // a dark brown hipped roof, nine floors (fisip.ub.ac.id); the junction between them grey-blue
  [/^FISIP Gedung (A|B)$/i, { style: "limas", wall: [0xf2e9c9, 0xc9c0a0], floorBand: 0xee7a2e, band: 0x7d8087, roof: 0x5a4a44, photo: "Google Maps: FISIP UB Gedung A, B" }],
  [/^FISIP Gedung C$/i, { style: "limas", levels: 9, wall: [0xf0e5e1, 0xc7b9b4], floorBand: 0x8e6b72, roof: 0x5a3e36, photo: "fisip.ub.ac.id; Google Maps: FISIP Gedung C (2022)" }],
  [/^FISIP Gedung/i, { style: "modern", wall: [0x9ea7b6, 0x747c8b], photo: "Google Maps: FISIP UB" }],
  // FIB: Gedung A a wide base of two floors with a tower stepping up under brown tile eaves; Gedung B round a
  // courtyard, beige-pink concrete, three floors (Google Maps 2016, 2020)
  [/^Fakultas Ilmu Budaya - Gedung A$/i, { style: "limas", levels: 6, wall: [0xeeeee9, 0xc3c3bd], roof: 0x6b5a52, tiers: 2, photo: "Google Maps: FIB Gedung A (2020)" }],
  [/^Fakultas Ilmu Budaya - Gedung B$/i, { style: "limas", levels: 3, wall: [0xe9cdb9, 0xc0a593], roof: 0x6b5a52, photo: "Google Maps: FIB Gedung B (2016)" }],
  // Fakultas Vokasi on Jl. Veteran: grey-beige concrete in deep dark grey frames (Google Maps 2022)
  [/^(Vokasi UB|FV UB)/i, { style: "modern", wall: [0xd9d3c3, 0xaea897], floorBand: 0x5e6062, photo: "Google Maps: Fakultas Vokasi UB (2022)" }],
  // Pascasarjana: cream walls with brick-red panels, a portico on stone columns, brown tiles (photo 2023)
  [/^Sekolah Pascasarjana A$/i, { style: "limas", levels: 4, wall: [0xf2e7c9, 0xc8bd9f], floorBand: 0xc2593c, roof: 0x6e4e44, photo: "Pascasarjana UB (photo)" }],
  [/^Sekolah Pascasarjana B$/i, { style: "limas", wall: [0xf2e7c9, 0xc8bd9f], floorBand: 0xc2593c, roof: 0x6e4e44, photo: "Pascasarjana UB (photo)" }],
  // Gedung Utama FEB: a tower of red brick panels in a white frame, floor by floor, its corners in dark blue
  // glass, a dark crown with a lattice mast; it stands behind the clock tower seen from the south (Google Maps
  // photos 2017, 2018, 2020); twelve floors ("10 Gedung Tertinggi di Kota Malang", 2017)
  [/^FEB Gedung Utama$/i, { style: "limas", levels: 12, wall: [0xc4623e, 0x97482e], roof: 0x5b4237, floorBand: 0xf2efe8, tiers: 1, photo: "Google Maps: Gedung Utama FEB UB; its crown and podium in ub-landmarks.ts" }],
  [/^(Fakultas Ekonomi & Bisnis|FEB Gedung)/i, { style: "limas", wall: [0xf5f3ec, 0xcfcbbf], roof: slate, photo: "07 270925 Universitas Brawijaya.jpg" }],
  // FILKOM after the Sketchfab models of its buildings (Tom Gustin 2021, Mohamad Faisal Amir): Gedung F a cream
  // tower of 12 floors under an orange tile hip roof edged in navy; A, G and the extension under orange tiles;
  // Gedung H and the CC under navy blue roofs. Thirteen floors with the roof floor ("10 Gedung Tertinggi di Kota
  // Malang", 2017)
  // Gedung F now under a dark navy roof over cream-yellow walls (drone video 2025; orange in the 2021 model)
  [/^FILKOM F$/i, { style: "limas", wall: [0xefe2b6, 0xc6b88e], roof: 0x3a4258, band: 0x34406a, photo: "drone video 2025; Sketchfab: Gedung F - FILKOM" }],
  [/^FILKOM (A|G|Ext\.)$/i, { style: "limas", wall: cream, roof: 0xc0643c, photo: "Sketchfab: Gedung A, G - FILKOM (Tom Gustin)" }],
  [/^FILKOM H$/i, { style: "limas", wall: cream, roof: 0x36426c, photo: "Sketchfab: Gedung H - FILKOM (Tom Gustin)" }],
  // the new FIA building (2015–2017): twelve floors, white, square dark windows, a strip of blue glass up the
  // front, a dark grey base (DIANNS 2017 photo; FIA UB "Peletakan Batu Pertama Gedung Baru FIA UB 12 Lantai")
  [/^FIA E$/i, { style: "modern", levels: 12, wall: [0xf4f3ef, 0xcdcbc4], glassStrip: true, photo: "dianns.org: Gedung Baru FIA UB (2017)" }],
  // Fakultas Hukum: cream walls, dusky red piers on the upper floors and ochre columns below, a pediment over
  // the door, brown tile roofs (Google Maps 2021; "gedung merah", Radar Malang); Gedung C has its hall on the
  // 10th floor (Hukumonline)
  [/^Fakultas Hukum Gedung C$/i, { style: "limas", levels: 10, wall: [0xf0dfb6, 0xc6b48c], floorBand: 0xb3525b, band: 0xb3525b, roof: 0x7d5a4b, photo: "Google Maps: Fakultas Hukum UB (2021)" }],
  [/^Fakultas Hukum Gedung (A|B)$/i, { style: "limas", wall: [0xf0dfb6, 0xc6b48c], floorBand: 0xb3525b, band: 0xb3525b, roof: 0x7d5a4b, photo: "Google Maps: Fakultas Hukum UB (2021)" }],
  // Samantha Krida: white walls and brick panels under a great dark grey hipped roof with a raised lantern of
  // its own (Google Maps, 2024)
  // FTAB (formerly FTP), Gedung A: red brick upper floors in grey frames, a grey middle bay of glass
  [/^FTAB Gedung A$/i, { style: "limas", wall: [0xc4613f, 0x98492f], band: 0x8e9091, roof: 0x55585b, photo: "Google Maps: Fakultas Teknologi Agroindustri (2021)" }],
  // FBiPK (formerly FP), Gedung GS: pale grey concrete, its taller block under a steep red-brown pyramid, the
  // other wing flat-roofed, a porch under a pyramid ("pertanian" in letters on the lawn), Google Maps 2023–2025
  [/^FBiPK Gedung GS$/i, { style: "limas", levels: 7, wall: [0xe1dfd9, 0xb5b3ac], roof: 0x8b3b2d, photo: "Google Maps: Fakultas Bio-Industri Pertanian (2025)" }],
  // FPIK Gedung B: ten floors, white between grey-blue piers, a steep dark pyramid roof (Google Maps 2025–2026)
  [/^FPIK Gedung B$/i, { style: "limas", levels: 10, wall: [0xe3e7ee, 0xaeb9c8], floorBand: 0x9aa9bd, roof: 0x3e3542, photo: "Google Maps: FPIK UB (2026)" }],
  // FAST (formerly FAPET), Gedung 3: eight white floors under a grey hipped roof, behind a wide two-floor
  // front under its own grey roof (Google Maps 2018)
  [/^FAST Gedung 3$/i, { style: "limas", levels: 8, wall: [0xf2f2ef, 0xc8c8c3], roof: 0x5d5e68, photo: "Google Maps: Fakultas Peternakan UB (2018)" }],
  // FK, Gedung GPB: a white tower of twelve floors with grey-blue piers under a dark brown hipped roof
  // (Google Maps 2020)
  [/^FK GPB$/i, { style: "limas", levels: 12, wall: [0xeef1f4, 0xbcc5cf], band: 0x7f93a8, roof: 0x4a3d36, photo: "Google Maps: Fakultas Kedokteran UB (2020)" }],
  // Perpustakaan: the old library two floors of pale grey and white under a long dark hipped roof, a portico
  // on dark stone columns over a pool; the new wing (2009) five floors, its upper three in yellow-orange
  // brick over two of dark stone (lpmkavling10.com, Flickr ub_pictures)
  [/^Perpustakaan Brawijaya$/i, { style: "limas", levels: 2, wall: [0xe6e7e4, 0xb9bab6], roof: 0x4d4a48, photo: "lpmperspektif.com; lpmkavling10.com: Perpustakaan UB" }],
  [/^Perpustakaan Gedung Baru$/i, { style: "limas", levels: 5, wall: [0xe2ad6a, 0xb8884f], floorBand: 0xf1efe9, roof: 0x4d4a48, photo: "Flickr ub_pictures: Perpustakaan UB" }],
  // FKG: the lecture building seven floors of terracotta frames round grey panels, a strip of blue glass up
  // the middle; the dental hospital (RSGM) a white box with a column of glass, flat-roofed
  [/^FKG Kuliah$/i, { style: "limas", levels: 7, wall: [0xc8683f, 0x9c4f30], floorBand: 0xd4d1ca, roof: 0x3f4144, photo: "mokalmakiljaya.com: Gedung FKG UB (2023)" }],
  // FKG A on Jl. Veteran: two floors of white under a long dark-brown hipped roof (KartaView, June 2020)
  [/^FKG A$/i, { style: "limas", levels: 2, wall: [0xf0eee8, 0xc6c3bb], roof: 0x4a3d35, floorBand: 0xc9c5bc, photo: "KartaView 2714906/569 (2020)" }],
  [/^FKG RSGM$/i, { style: "modern", levels: 8, wall: [0xeee8db, 0xc5bdac], glassStrip: true, photo: "kanal24.co.id: RSGM UB" }],
  // FIA: Gedung A four floors of cream with terracotta columns and a dark glass stair drum; Gedung B six
  // floors of pale grey over a dark granite base; the Gelanggang Prestasi (2021) a wall of blue-grey glass
  [/^FIA A$/i, { style: "limas", wall: [0xf2ead6, 0xc8bfa9], band: 0xb8583a, roof: 0x7a5a4c, photo: "Flickr ub_pictures: FIA" }],
  [/^FIA B$/i, { style: "limas", levels: 6, wall: [0xe8e8e5, 0xbdbdb9], roof: 0x5a5c60, photo: "evatuljanah.blogspot.com (2012)" }],
  [/^FIA Gelanggang Olahraga$/i, { style: "modern", wall: [0x9aaabb, 0x76879a], glassStrip: true, photo: "YouTube: UB Campus Tour FIA (2021)" }],
  // FT: Industri six floors of cream and peach under a dark blue-grey pyramid; Pengairan A five floors of
  // taupe with white bands under a purple-brown roof; Arsitektur white with terracotta panels and a wall of
  // rough stone; Kimia A grey-white; Elektro 2 and the GBE cream with light blue bands, all under brown tiles
  [/^FT Industri$/i, { style: "limas", levels: 6, wall: [0xf1e3cc, 0xc8b9a1], floorBand: 0xe5bf9b, roof: 0x48506a, tiers: 1, photo: "suryamalang.tribunnews.com; industri.ub.ac.id" }],
  [/^FT Pengairan A$/i, { style: "limas", wall: [0xb9b2ab, 0x8f8982], floorBand: 0xeeeeea, roof: 0x5a4650, photo: "anakteknik.co.id: Teknik Pengairan" }],
  [/^FT Arsitektur$/i, { style: "limas", wall: [0xf2efe8, 0xc9c5bc], band: 0xb5533a, roof: 0x8a4f3c, photo: "Flickr ub_pictures: Arsitektur (2010)" }],
  [/^FT Kimia A$/i, { style: "limas", wall: [0xe4e7e8, 0xb8bcbe], roof: 0x7d5a48, photo: "YouTube: Teknik Kimia UB" }],
  [/^FT (Elektro 2|C \(GBE\))$/i, { style: "limas", wall: [0xf3eee3, 0xc9c2b2], floorBand: 0x6fa8d6, roof: 0x8a5a48, photo: "Flickr ub_pictures: FT_Elektro_2" }],
  // FTAB Gedung B: three long white floors with open galleries, brown tiles
  [/^FTAB Gedung B$/i, { style: "limas", wall: [0xf2f1ec, 0xc8c7c1], roof: 0x7a5a4c, photo: "malangposcomedia.id: FTAB UB" }],
  // FBiPK: BP cream-pink; Sosek cream with orange panels; Pasca white with orange panels, four floors
  [/^FBiPK Gedung BP$/i, { style: "limas", wall: [0xf1e2d8, 0xc8b9b0], roof: 0x8a5e4d, photo: "ilhamnugrohosp.blogspot.com (2011)" }],
  [/^FBiPK Gedung Sosek$/i, { style: "limas", wall: [0xf1e6c8, 0xc8bda1], floorBand: 0xd9773e, roof: 0x8a5e4d, photo: "YouTube: Sosek FP UB" }],
  [/^FBiPK Gedung Pasca$/i, { style: "limas", levels: 4, wall: [0xf4f1ea, 0xcbc8c0], floorBand: 0xd9773e, roof: 0x5d5554, photo: "ayojakarta.com; YouTube: Pascasarjana FP UB" }],
  // FAST: Gedung 2 two white floors under a dark grey hipped roof; the Pascasarjana (2023) five floors of white
  // with navy lattice panels either side of a glass bay
  [/^FAST Gedung 2$/i, { style: "limas", levels: 2, wall: [0xf2f2ef, 0xc8c8c3], roof: 0x55575c, photo: "timesindonesia.co.id: Fapet UB" }],
  [/^FAST Gedung Pascasarjana$/i, { style: "modern", levels: 5, wall: [0xf4f4f2, 0xcacac6], band: 0x27407e, glassStrip: true, photo: "YouTube: Profil Fakultas Peternakan UB (2021)" }],
  // Asrama (Griya Brawijaya): four white floors in a slate-blue grid, flat roofs
  [/^Asrama UB [A-D]$/i, { style: "modern", levels: 4, wall: [0xeeeeea, 0xc4c4bf], floorBand: 0x8296ad, photo: "radarmalang.jawapos.com: Asrama UB" }],
  // GOR Pertamina: white and grey under a low grey metal roof, a deep porch with a maroon fascia
  [/^Gedung Olahraga Pertamina/i, { style: "limas", wall: [0xeeece6, 0xc5c2ba], band: 0x8e2f2f, roof: 0x9a9da0, photo: "Flickr ub_pictures: GOR Pertamina" }],
  // the rest of FT, FK and FBiPK under brown tiles, as in the drone photos
  [/^(?!.*Mushola)(FT |FK |Kedokteran|Fakultas Kedokteran|FBiPK)/i, { style: "limas", wall: [0xf3eee3, 0xc9c2b2], roof: 0x8a5e4d, photo: "Google Maps: Fakultas Teknik UB (Nov 2023)" }],
  // guard posts at the gates: one storey, not the campus default of three
  [/^Pos /i, { style: "limas", levels: 1, photo: "satellite imagery (Esri)" }],
  // UB Sport Center (Sport Club House Pertamina–UB): a grey hall some 12 m high under a grey metal roof
  [/^UB Sport Center$/i, { style: "datar", levels: 3, wall: [0xd8d9da, 0xaeafb0], roof: 0x8d9094, photo: "malang.disway.id: UB Sport Center; satellite imagery" }],
  [/^Samantha Krida/i, { style: "limas", levels: 3, wall: [0xeeece6, 0xc6c3ba], roof: 0x4b4d52, tiers: 1, photo: "Universitas-Brawijaya-tampak-dari-atas.jpg" }]
]

/**
 * Buildings without a name in OSM, by id, from the street photos: the hall on the east of the way in from the
 * Veteran gate, white under a blue metal roof (KartaView 2443382/194–197, June 2020).
 */
export const lookById: ReadonlyMap<number, Look> = new Map([
  [395819953, { style: "limas", levels: 1, wall: [0xeef0f0, 0xc8ccd2], roof: 0x2d58b0, photo: "KartaView 2443382/196 (2020)" }]
])
