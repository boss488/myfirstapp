/**
 * Генерація 10 фото-слайдів через xAI (Grok Image) і запис мапи в src/generated-images.ts.
 *
 * Запуск:
 *   export XAI_API_KEY=...        # ключ НЕ зберігати в репозиторії
 *   npm run generate:images
 *
 * Опції через env:
 *   XAI_MODEL   — модель зображень (типово grok-2-image-1212)
 *   XAI_BASE    — базовий URL API (типово https://api.x.ai/v1)
 *   ONLY        — згенерувати лише окремі слайди, напр. ONLY=1,4,10
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(root, 'public', 'slides');
const MANIFEST = path.join(root, 'src', 'generated-images.ts');

const API_KEY = process.env.XAI_API_KEY;
const BASE = process.env.XAI_BASE ?? 'https://api.x.ai/v1';
const MODEL = process.env.XAI_MODEL ?? 'grok-imagine-image-quality';

if (!API_KEY) {
  console.error('XAI_API_KEY не заданий. Приклад: export XAI_API_KEY=xai-...');
  process.exit(1);
}

// script.ts — TypeScript, тому читаємо промпти через легкий парсер замість збірки.
const { SLIDES } = await loadSlides();

const only = process.env.ONLY
  ? new Set(process.env.ONLY.split(',').map((s) => Number(s.trim())))
  : null;

await mkdir(OUT_DIR, { recursive: true });

// Стартуємо з уже згенерованих слайдів, щоб ONLY=... не витирав решту мапи.
const map = await readExistingManifest();
for (const slide of SLIDES) {
  if (only && !only.has(slide.id)) continue;

  const name = `slide-${String(slide.id).padStart(2, '0')}.jpg`;
  process.stdout.write(`Слайд ${slide.id}: генерую... `);

  try {
    const res = await fetch(`${BASE}/images/generations`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: MODEL,
        prompt: slide.prompt,
        n: 1,
        response_format: 'b64_json',
        aspect_ratio: '9:16',
      }),
    });

    if (!res.ok) {
      console.log(`помилка ${res.status}: ${(await res.text()).slice(0, 300)}`);
      continue;
    }

    const json = await res.json();
    const item = json?.data?.[0];
    const bytes = item?.b64_json
      ? Buffer.from(item.b64_json, 'base64')
      : Buffer.from(await (await fetch(item.url)).arrayBuffer());

    await writeFile(path.join(OUT_DIR, name), bytes);
    map[slide.id] = name;
    console.log(`ok → public/slides/${name}`);
  } catch (err) {
    console.log(`збій: ${err.message}`);
  }
}

await writeFile(
  MANIFEST,
  `/**\n * Мапа: id слайда → ім'я файлу в public/slides.\n *\n * Згенеровано скриптом \`npm run generate:images\` — правити вручну немає сенсу.\n */\nexport const GENERATED_IMAGES: Record<number, string> = ${JSON.stringify(map, null, 2)};\n`,
);

console.log(`\nГотово: ${Object.keys(map).length}/${SLIDES.length} слайдів. Далі — npm run render`);

/** Читає поточну мапу зображень; порожня, якщо файлу ще немає або він порожній. */
async function readExistingManifest() {
  const { readFile } = await import('node:fs/promises');
  try {
    const src = await readFile(MANIFEST, 'utf8');
    const json = src.slice(src.indexOf('{'), src.lastIndexOf('}') + 1);
    return JSON.parse(json);
  } catch {
    return {};
  }
}

/** Витягує SLIDES зі script.ts, знявши типи через голий eval модуля. */
async function loadSlides() {
  const { readFile } = await import('node:fs/promises');
  const src = await readFile(path.join(root, 'src', 'script.ts'), 'utf8');
  const js = src
    .replace(/^export type [\s\S]*?^};$/gm, '')
    .replace(/^export type .*$/gm, '')
    .replace(/: Slide\[\]/g, '')
    .replace(/: Record<[^>]+>/g, '')
    .replace(/^import .*$/gm, '')
    .replace(/\(sum: [^,]+, s: [^)]+\)/g, '(sum, s)');
  const mod = await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`);
  return mod;
}
