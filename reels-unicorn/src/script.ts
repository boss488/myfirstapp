export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export type Caption = {
  /** Текст субтитру */
  text: string;
  /** Початок відносно слайда, у секундах */
  from: number;
  /** Тривалість, у секундах */
  duration: number;
};

export type Slide = {
  id: number;
  /** Початок слайда від початку ролика, у секундах */
  start: number;
  /** Тривалість слайда, у секундах */
  duration: number;
  /** Повний текст озвучки для цього слайда */
  voiceover: string;
  /** Промпт для генерації фото (англійською, під xAI / Grok Image) */
  prompt: string;
  /** Субтитри, розбиті на короткі фрази */
  captions: Caption[];
  /** Плашка з ключовим фактом (нижня третина) */
  badge?: string;
  /** Емоційна температура кадру: біль (холодний грейд) чи рішення (теплий) */
  mood: 'cold' | 'warm';
  /** Напрямок панорами Ken Burns */
  pan: 'up' | 'down' | 'left' | 'right';
};

/** Етнічний і побутовий контекст — без нього модель малює американські інтер'єри. */
const CONTEXT =
  'Present-day Ukraine. Ukrainian Eastern European family, Slavic faces, light or ash-brown hair, ' +
  'pale skin. Interiors read as Ukrainian, never American: panel-house apartments with wallpapered ' +
  'walls, plastic double-glazed windows, a radiator under the window, tiled kitchen backsplash, ' +
  'budget flat-pack furniture mixed with older Soviet-era pieces; schools with high ceilings, oil-painted ' +
  'walls and wooden desks. Absolutely no English text, no Latin signage, no American props in the frame. ';

const LOOK =
  'Shot on iPhone, vertical 9:16, wide 26mm lens, natural available light only, ' +
  'no studio lighting, visible grain in the shadows, slight handheld motion blur, ' +
  'imperfect off-center framing, real skin texture with pores, everyday clutter, ' +
  'candid documentary photo, nobody posing, nobody looking at the camera, ' +
  'no logos, no text in frame, not a stock photo, photorealistic';

export const SLIDES: Slide[] = [
  {
    id: 1,
    start: 0,
    duration: 6,
    mood: 'cold',
    pan: 'down',
    voiceover: 'Знову тривога. Знову дитина в коридорі замість уроку.',
    captions: [
      { text: 'Знову тривога.', from: 0.2, duration: 2.4 },
      { text: 'Знову дитина в коридорі', from: 2.8, duration: 1.7 },
      { text: 'замість уроку.', from: 4.5, duration: 1.4 },
    ],
    prompt:
      'Dim underground parking shelter at night. An 11-year-old girl sits on a folded foam mat ' +
      'against a concrete wall, knees pulled up, looking sideways at a glowing phone. Her mother ' +
      'crouches beside her zipping up her jacket, both caught mid-motion. A blurred family with a ' +
      'dog in the background. Cold overhead emergency light mixed with the warm glow of the screen. ' +
      CONTEXT +
      LOOK,
  },
  {
    id: 2,
    start: 6,
    duration: 6,
    mood: 'cold',
    pan: 'left',
    voiceover: 'І ви ловите себе на думці: вона в безпеці — але вона втрачає рік.',
    captions: [
      { text: 'І ви ловите себе на думці:', from: 0.2, duration: 2.2 },
      { text: 'вона в безпеці —', from: 2.6, duration: 1.6 },
      { text: 'але вона втрачає рік.', from: 4.2, duration: 1.6 },
    ],
    prompt:
      "Extreme close-up of a mother's hand scrolling a school chat on her phone, thumb blurred in " +
      'motion, screen sharp. Behind the hand, out of focus, a child asleep on a backpack. Dark ' +
      'shelter interior, faces lit only by the screen, heavy shadow grain. ' +
      CONTEXT +
      LOOK,
  },
  {
    id: 3,
    start: 12,
    duration: 6,
    mood: 'cold',
    pan: 'right',
    voiceover: 'А ще переїзд. Нове місто, нова школа, знову все з нуля.',
    captions: [
      { text: 'А ще переїзд.', from: 0.2, duration: 1.8 },
      { text: 'Нове місто, нова школа,', from: 2.2, duration: 2.1 },
      { text: 'знову все з нуля.', from: 4.3, duration: 1.5 },
    ],
    prompt:
      'A half-empty rented apartment with bare floors, open suitcases, cardboard boxes and a ' +
      'mattress on the floor. A 13-year-old boy walks across the frame carrying a box of books, ' +
      'leaning from the weight, mid-step motion blur. His mother in the background holds a phone ' +
      'with her shoulder. Flat grey daylight from a large curtainless window, hard shadows. ' +
      CONTEXT +
      LOOK,
  },
  {
    id: 4,
    start: 18,
    duration: 6,
    mood: 'cold',
    pan: 'up',
    voiceover: 'У класі на тридцять дітей вашу дитину просто не чують.',
    captions: [
      { text: 'У класі на тридцять дітей', from: 0.2, duration: 2.4 },
      { text: 'вашу дитину', from: 2.8, duration: 1.3 },
      { text: 'просто не чують.', from: 4.1, duration: 1.7 },
    ],
    prompt:
      'Shot from the back row of a crowded real classroom: rows of heads, several raised hands, ' +
      "someone turning around. In the center, between two blurred heads, a girl holds her hand up, " +
      'supporting her tired elbow with the other hand, while the teacher looks the other way. ' +
      'Fluorescent ceiling light mixed with window light, slight green cast, foreground motion blur. ' +
      CONTEXT +
      LOOK,
  },
  {
    id: 5,
    start: 24,
    duration: 6,
    mood: 'cold',
    pan: 'down',
    voiceover: 'І ви вже не мама. Ви — вчителька, репетитор і завуч в одній особі.',
    captions: [
      { text: 'І ви вже не мама.', from: 0.2, duration: 1.9 },
      { text: 'Ви — вчителька, репетитор', from: 2.3, duration: 2.2 },
      { text: 'і завуч в одній особі.', from: 4.5, duration: 1.4 },
    ],
    prompt:
      "A kitchen table at 10 p.m. A tired mother in home clothes, hair tied up carelessly, leans " +
      "over her son's notebook and points at a line with a pencil while rubbing her temple with the " +
      'other hand. The boy rests his cheek on his hand and stares at the wall. Half-drunk tea, an ' +
      'open laptop with a work document, crumbs and scattered pens. One warm lamp above the table, ' +
      'dark kitchen corners, motion blur on the pencil. ' +
      CONTEXT +
      LOOK,
  },
  {
    id: 6,
    start: 30,
    duration: 6,
    mood: 'warm',
    pan: 'up',
    voiceover:
      'Unicorn School — ліцензована онлайн-школа з третього по одинадцятий клас від IT STEP Academy.',
    captions: [
      { text: 'Unicorn School —', from: 0.2, duration: 1.4 },
      { text: 'ліцензована онлайн-школа', from: 1.6, duration: 1.9 },
      { text: '3–11 клас', from: 3.5, duration: 1.2 },
      { text: 'від IT STEP Academy', from: 4.7, duration: 1.2 },
    ],
    prompt:
      'Bright morning at a home desk. A girl in headphones sits in front of a laptop showing a video ' +
      'call grid of classmates and a teacher explaining something. She is raising her hand mid-motion ' +
      'and smiling at the screen. A cat lies on her notebook. Soft side sunlight from the window with ' +
      'dust motes in the beam, warm natural colors. ' +
      CONTEXT +
      LOOK,
  },
  {
    id: 7,
    start: 36,
    duration: 6,
    mood: 'warm',
    pan: 'right',
    voiceover: 'Живі уроки з учителем. Не відео. Не «читай сам».',
    captions: [
      { text: 'Живі уроки з учителем.', from: 0.2, duration: 2.4 },
      { text: 'Не відео.', from: 2.8, duration: 1.3 },
      { text: 'Не «читай сам».', from: 4.1, duration: 1.7 },
    ],
    badge: 'Живі уроки, а не запис',
    prompt:
      'Over-the-shoulder shot of a laptop screen during a live online lesson: the teacher mid-sentence, ' +
      "gesturing at a whiteboard, a side grid of children's faces, one boy laughing. In the foreground, " +
      'a blurred ear and a strand of hair of the child watching. Screen glow on the face, faint screen ' +
      'moire and refresh banding, warm dim room behind. ' +
      CONTEXT +
      LOOK,
  },
  {
    id: 8,
    start: 42,
    duration: 5,
    mood: 'warm',
    pan: 'left',
    voiceover: 'Малі класи по десять–дванадцять учнів і персональний тьютор для вашої дитини.',
    captions: [
      { text: 'Малі класи по 10–12 учнів', from: 0.2, duration: 2.4 },
      { text: 'і персональний тьютор', from: 2.6, duration: 2.2 },
    ],
    badge: '10–12 учнів у класі · персональний тьютор',
    prompt:
      "A child lying on their stomach on a rug in a kid's room, a tablet in front showing a small grid " +
      'of about ten kids’ faces and a colorful game-like progress interface with coins and crystals on ' +
      'the side. The child is laughing, wearing mismatched socks, legs crossed up in the air mid-motion. ' +
      'Scattered building blocks and a hair tie nearby. Daylight from the window plus screen glow. ' +
      CONTEXT +
      LOOK,
  },
  {
    id: 9,
    start: 47,
    duration: 6,
    mood: 'warm',
    pan: 'up',
    voiceover:
      'Навчання не спиняється — ні під час тривоги, ні після переїзду. Атестат державного зразка. Середній бал НМТ — 149,68.',
    captions: [
      { text: 'Навчання не спиняється —', from: 0.1, duration: 1.7 },
      { text: 'ні під час тривоги,', from: 1.8, duration: 1.3 },
      { text: 'ні після переїзду.', from: 3.1, duration: 1.3 },
      { text: 'Атестат державного зразка', from: 4.4, duration: 1.5 },
    ],
    badge: 'Атестат державного зразка · середній бал НМТ 149,68',
    prompt:
      'A teenager sits on a windowsill in a new apartment, laptop on their knees showing an online ' +
      'lesson, an unfamiliar city skyline outside. They write in a notebook with one hand while holding ' +
      'an earbud with the other. An unpacked suitcase on the floor. Strong backlight from the window, ' +
      'face partly in shadow, HDR halo along the edges, motion blur on the pen. ' +
      CONTEXT +
      LOOK,
  },
  {
    id: 10,
    start: 53,
    duration: 7,
    mood: 'warm',
    pan: 'down',
    voiceover:
      'Приходьте на безкоштовну онлайн-зустріч. Покажемо живий урок, платформу — і дитина сама скаже вам «так». Реєстрація — за посиланням у профілі.',
    captions: [
      { text: 'Безкоштовна онлайн-зустріч', from: 0.2, duration: 2.0 },
      { text: 'Покажемо живий урок і платформу', from: 2.2, duration: 2.2 },
      { text: 'І дитина сама скаже «так»', from: 4.4, duration: 1.8 },
    ],
    badge: 'Реєстрація — за посиланням у профілі',
    prompt:
      'A mother and child together in front of one laptop at a kitchen table. The mother leans toward ' +
      "the child's shoulder, both looking at the screen showing a simple sign-up page. Her hand is " +
      'mid-click on the trackpad, the child points at the screen and talks. Natural, unforced smiles. ' +
      'Warm evening kitchen light plus screen glow. The lower third of the frame is intentionally empty ' +
      'and uncluttered, leaving room for a text overlay. ' +
      CONTEXT +
      LOOK,
  },
];

/**
 * Друга половина ролика — це вже рішення, а не біль. Аудиторія платить 11–15 тис. грн/міс,
 * тож кадри мають виглядати доглянутою середньокласовою квартирою, а не бідністю.
 */
const WARM_HOME =
  'The home is tidy, recently renovated and cared for: fresh plain walls, good light, ' +
  'modern but modest furniture, house plants, a comfortable middle-class Ukrainian family. ' +
  'Lived-in and slightly messy, never shabby or poor. ';

for (const slide of SLIDES) {
  if (slide.mood === 'warm') {
    slide.prompt += WARM_HOME;
  }
}

export const TOTAL_SECONDS = SLIDES.reduce((sum, s) => sum + s.duration, 0);
export const TOTAL_FRAMES = Math.round(TOTAL_SECONDS * FPS);
