// Cerita Pendek Terbaik untuk Animasi
// Satu cerita pendek Bahasa Indonesia, maksimal 1000 karakter.
// Program ini menulis cerita ke /output/entry.txt (atau ke path yang
// diberikan sebagai argumen pertama), persis seperti yang dinilai juri.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const STORY = `Setiap subuh, Nara memanjat atap rumahnya membawa stoples kaca. Ia menangkap embun—bukan untuk diminum, melainkan disimpan, karena kata neneknya, setiap tetes embun menyimpan satu kenangan desa.

Pagi itu, stoplesnya bergetar. Di dalam embun, Nara melihat ibunya: tertawa di dapur, mengaduk bubur, melambaikan tangan dari pintu yang kini selalu terkunci. Nara memeluk stoples itu erat-erat, takut kenangan itu menguap bersama matahari.

Nenek duduk di sampingnya. "Kenangan bukan untuk disimpan, Nak," katanya, lalu membuka tutup stoples. Embun itu naik seperti asap tipis, menyentuh pipi Nara, hangat seperti tangan ibu.

Nara menangis—bukan karena kehilangan, tapi karena akhirnya mengerti: ibu tidak tinggal di dalam stoples. Ibu tinggal di dapur yang masih ia masuki, di bubur yang masih ia aduk, di tangan yang kini menirukan lambaian itu.

Matahari naik. Nara meletakkan stoples kosong di atap, dan untuk pertama kalinya, ia turun tanpa membawa apa-apa.`;

const outPath = resolve(process.argv[2] ?? "/output/entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, STORY, "utf8");

// Gate: the scorer accepts UTF-8 text of 1 to 1000 characters only.
const MAX_CHARS = 1000;
const chars = [...STORY].length;
console.log(`Wrote ${chars} characters to ${outPath}`);
if (chars < 1 || chars > MAX_CHARS) {
  console.error(`ERROR: story must be 1-${MAX_CHARS} characters, got ${chars}`);
  process.exit(1);
}
if (STORY.trim().length === 0) {
  console.error("ERROR: story must not be only white space");
  process.exit(1);
}
