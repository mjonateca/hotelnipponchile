import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const outDir = path.join(process.cwd(), "public", "images", "hotel-nippon");

const assets = [
  ["fachada-hotel-nippon", "https://cdn.bitrix24.es/b12516739/landing/03e/03e8fa658cbddf805da7504b535dcd43/fachada1_hotelnippon_1x.jpg"],
  ["lobby-hotel-nippon", "https://cdn.bitrix24.es/b12516739/landing/f6a/f6a5439b0210af3e989bd5a50d3db321/Foto_General_1x.jpg"],
  ["jardin-hotel-nippon", "https://cdn.bitrix24.es/b12516739/landing/353/3532152db8522bbeacf2fe7af3a52a06/jardin2_1x.jpg"],
  ["habitacion-doble", "https://cdn.bitrix24.es/b12516739/landing/12c/12caf90d86aa4ae8b103eb6719acf017/habitaciondoble_1x.jpg"],
  ["habitacion-individual", "https://cdn.bitrix24.es/b12516739/landing/95b/95bc5851abfd4e8bb1e04651e7f7afe6/INDIVIDUAL_1x.jpg"],
  ["habitacion-triple", "https://cdn.bitrix24.es/b12516739/landing/718/71826c7e3c6892979de924a9bd6f84f0/habitacion_triple_1x_1x.jpg"],
  ["habitacion-doble-dos-camas", "https://cdn.bitrix24.es/b12516739/landing/022/0220227bd63cadc4b65087415f056d1c/DOBLE_DOS_CAMAS_1x.jpg"],
  ["restaurant-japon", "https://cdn.bitrix24.es/b12516739/landing/e8a/e8a5ebd0a23877bcb03299db4c2820e4/RESTAURANT_JAPON_1_1x.jpg"],
  ["restaurant-japon-sala", "https://cdn.bitrix24.es/b12516739/landing/153/153fbc039efa61e0191a10b01f61dddf/RESTAURANT_JAPON_3_1x.jpg"],
  ["restaurant-japon-mesa", "https://cdn.bitrix24.es/b12516739/landing/768/7685845f0e7f13b2079ef9b02dd2a36c/FOTO_REST._JAPON_2x_1x.jpg"],
  ["restaurant-vinas-de-chile", "https://cdn.bitrix24.es/b12516739/landing/afd/afd90690b4bf0eb9295bea4157fe5e6e/restaurant1_hotelnippon_1x.jpg"],
  ["desayuno-hotel-nippon", "https://cdn.bitrix24.es/b12516739/landing/250/25037a0612ea274ec6b6bb6ce524d7fe/desayuno2_hotelnippon_1x.jpg"],
  ["coffee-break", "https://cdn.bitrix24.es/b12516739/landing/4d4/4d4b737e2d9dbe1480e262bc82a72fdc/coffee1_hotelnippon_1x.jpg"],
  ["salon-emperador", "https://cdn.bitrix24.es/b12516739/landing/201/201520e0bc9dd257d7ae63806f5115e8/SALON_EMPERADOR_2_1x.jpg"],
  ["salon-fujiyama", "https://cdn.bitrix24.es/b12516739/landing/746/7466246e51526955d2f72bec98ae86b4/SALON_FUJIYAMA_1_2x_1x.jpg"],
  ["salon-osaka", "https://cdn.bitrix24.es/b12516739/landing/8ce/8cea9d1cd3c4965207c7beb524e74bf8/SALON_OZAKA_1x.jpg"],
  ["salon-otome", "https://cdn.bitrix24.es/b12516739/landing/fcc/fccc340fa338df3eb116d5bd94d704c2/SALON_OTOME_1_1x.jpg"],
  ["salon-tokyo", "https://cdn.bitrix24.es/b12516739/landing/d13/d131c966929d3874b76975dcdb5331b6/SALON_TOKYO_2x_1x.jpg"],
  ["salon-gran-emperador", "https://cdn.bitrix24.es/b12516739/landing/546/546a37f6f637623a06eba8c6c2caf081/SALON_GRAN_EMPERADOR_1_2x_1x.jpg"],
  ["salon-azami", "https://cdn.bitrix24.es/b12516739/landing/64c/64cef24cabfc3df73c0be2a2c7faa24f/SALON_AZAMI_1x.jpg"],
];

await fs.mkdir(outDir, { recursive: true });

for (const [name, url] of assets) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.status}`);
  const buffer = Buffer.from(await res.arrayBuffer());
  await fs.writeFile(path.join(outDir, `${name}.jpg`), buffer);
  await sharp(buffer)
    .rotate()
    .resize({ width: 1800, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(path.join(outDir, `${name}.webp`));
  await sharp(buffer)
    .rotate()
    .resize({ width: 1800, withoutEnlargement: true })
    .avif({ quality: 55 })
    .toFile(path.join(outDir, `${name}.avif`));
}

console.log(`Optimized ${assets.length} real Hotel Nippon assets into ${outDir}`);
