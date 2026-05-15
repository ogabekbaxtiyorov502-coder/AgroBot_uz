# Ekin Bot

O'zbekistonda qishloq xo'jaligi ekinlari bo'yicha ma'lumot beruvchi Telegram bot.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — API server va Telegram botni ishga tushirish (port 3000)
- `pnpm run typecheck` — to'liq typecheck
- `pnpm run build` — typecheck + build

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- Telegram Bot: Telegraf 4
- Build: esbuild (ESM bundle)

## Where things live

- `artifacts/api-server/src/bot.ts` — Telegraf bot asosiy mantig'i
- `artifacts/api-server/src/data/crops.ts` — Ekinlar va navlar ma'lumotlari (6 ekin)
- `artifacts/api-server/src/data/diseases.ts` — Kasalliklar va davolash usullari (15 kasallik × 6 ekin)
- `artifacts/api-server/src/index.ts` — Server entry point (PORT default: 3000)

## Bot xususiyatlari

1. `/start` — Til tanlash (O'zbek Lotin / Ўзбек Кирил)
2. 6 ta ekin: TARVUZ 🍉, QOVUN 🍈, POMIDOR 🍅, BODRING 🥒, KARTOSHKA 🥔, PIYOZ 🧅
3. Har bir ekin uchun 20–24 ta real O'zbekiston navi (Inline tugmalar)
4. Nav tanlaganda: tavsif, og'irlik, pishish muddati, ta'm, saqlash muddati
5. "Kasalliklar va Davolash" tugmasi — 15 ta kasallik va davolash usullari har ekin uchun
6. Ekish taqvimi, o'g'itlantirish, sug'orish tartibi, bozor narxlari, admin aloqa

## Ekinlar va navlar soni

| Ekin     | Navlar soni | Kasalliklar |
|----------|-------------|-------------|
| Tarvuz   | 22          | 15          |
| Qovun    | 22          | 15          |
| Pomidor  | 20          | 15          |
| Bodring  | 20          | 15          |
| Kartoshka| 20          | 15          |
| Piyoz    | 20          | 15          |

## Render.com deployment

- Build command: `pnpm --filter @workspace/api-server run build`
- Start command: `node --enable-source-maps ./artifacts/api-server/dist/index.mjs`
- Environment variable: `TELEGRAM_BOT_TOKEN` — Telegram bot tokeni (@BotFather dan)
- Port: Render.com avtomatik `PORT` o'rnatadi (default: 3000)

## Architecture decisions

- Telegraf polling rejimida ishlaydi (webhook o'rniga) — sodda deployment uchun
- Foydalanuvchi tili `Map<userId, lang>` da saqlanadi — in-memory, tez va sodda
- Ma'lumotlar statik TypeScript fayllarda — DB shart emas
- Express server va Telegraf bir jarayonda parallel ishlaydi

## User preferences

- Til: O'zbek (Lotin) va Ўзбек (Кирил) ikki tilli interfeys
- Navlar soni: har bir ekin uchun 20+ ta real O'zbekiston navi
- 6 ta asosiy ekin: Tarvuz, Qovun, Pomidor, Bodring, Kartoshka, Piyoz

## Gotchas

- `TELEGRAM_BOT_TOKEN` muhit o'zgaruvchisi bo'lmasa server to'xtaydi
- Bir vaqtda bir polling instance ishlashi kerak (ikki instance bo'lsa xato beradi)
