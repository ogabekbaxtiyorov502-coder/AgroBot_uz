# Ekin Bot

O'zbekistonda qishloq xo'jaligi ekinlari (tarvuz, qovun, pomidor, bodring) bo'yicha ma'lumot beruvchi Telegram bot.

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
- `artifacts/api-server/src/data/crops.ts` — Ekinlar va navlar ma'lumotlari (4 ekin × 20 nav)
- `artifacts/api-server/src/data/diseases.ts` — Kasalliklar va davolash usullari
- `artifacts/api-server/src/index.ts` — Server entry point (PORT default: 3000)

## Bot xususiyatlari

1. `/start` — Til tanlash (O'zbek Lotin / Ўзбек Кирил)
2. 4 ta ekin: TARVUZ 🍉, QOVUN 🍈, POMIDOR 🍅, BODRING 🥒
3. Har bir ekin uchun 20 ta nav (Inline tugmalar)
4. Nav tanlaganda: tavsif, og'irlik, pishish muddati, ta'm, saqlash muddati
5. "Kasalliklar va Davolash" tugmasi — 5 ta asosiy kasallik va davolash usullari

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
- Navlar soni: har bir ekin uchun 20 ta

## Gotchas

- `TELEGRAM_BOT_TOKEN` muhit o'zgaruvchisi bo'lmasa server to'xtaydi
- Bir vaqtda bir polling instance ishlashi kerak (ikki instance bo'lsa xato beradi)
