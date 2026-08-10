# Reels-реклама Unicorn School

Вертикальне відео 1080×1920, 60 секунд, 10 фото-слайдів із субтитрами українською.
Фото генеруються через xAI (Grok Imagine), відео збирається в Remotion.

## Структура

| Файл | Що всередині |
| --- | --- |
| `src/script.ts` | Сценарій: тайминги, озвучка, субтитри, промпти для фото, плашки |
| `src/Reel.tsx` | Композиція: послідовність слайдів, спалах на переломі «біль → рішення» |
| `src/Slide.tsx` | Кадр: Ken Burns, колірний грейд (холодний / теплий), градієнт під субтитри |
| `src/Captions.tsx` | Субтитри з пружинною появою |
| `src/generated-images.ts` | Мапа `id слайда → файл`; перезаписується генератором |
| `scripts/generate-images.mjs` | Генерація 10 фото через xAI Images API |
| `public/slides/` | Згенеровані фото |

## Генерація фото

```bash
export XAI_API_KEY=xai-...          # ключ у репозиторій не комітимо
npm run generate:images             # усі 10 слайдів
ONLY=1,4,10 npm run generate:images # перегенерувати окремі
```

Модель за замовчуванням — `grok-imagine-image-quality`, співвідношення 9:16.
Змінюється через `XAI_MODEL`. Промпт кожного слайда лежить у `src/script.ts`
у полі `prompt` — правити текст промпта треба саме там.

## Рендер

```bash
npm run studio                      # прев'ю в браузері
npm run render                      # out/unicorn-reel.mp4
```

У середовищах без завантаження Chromium додайте шлях до браузера:

```bash
npx remotion render UnicornReel out/unicorn-reel.mp4 \
  --browser-executable=/opt/pw-browsers/chromium_headless_shell-1194/chrome-linux/headless_shell \
  --crf=23
```

## Що ще не зроблено

- Озвучка: текст кожного слайда лежить у полі `voiceover`. Після генерації
  аудіо покласти файли в `public/audio/` і додати `<Audio>` у `Reel.tsx`.
- Музика: фонова доріжка з перемиканням теми на 30-й секунді.
