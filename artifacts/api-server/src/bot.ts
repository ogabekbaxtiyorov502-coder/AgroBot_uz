import { Telegraf, Markup, Context } from "telegraf";
import { crops, getCropById, getVarietyById } from "./data/crops";
import { getDiseasesByCrop, WARNING_UZ, WARNING_CY } from "./data/diseases";
import { calendarData } from "./data/calendar";
import { fertilizerData } from "./data/fertilizer";
import { irrigationData } from "./data/irrigation";
import { priceData, pricesTips } from "./data/prices";
import { logger } from "./lib/logger";

const token = process.env.TELEGRAM_BOT_TOKEN;
if (!token) {
  logger.error("TELEGRAM_BOT_TOKEN topilmadi!");
  process.exit(1);
}

const bot = new Telegraf(token);

type Lang = "uz" | "cy";
const userLang = new Map<number, Lang>();

function getLang(ctx: Context): Lang {
  const id = ctx.from?.id;
  if (!id) return "uz";
  return userLang.get(id) ?? "uz";
}

function t(lang: Lang, uz: string, cy: string): string {
  return lang === "uz" ? uz : cy;
}

function escMd(text: string): string {
  return text.replace(/[_*[\]()~`>#+\-=|{}.!\\]/g, "\\$&");
}

function backToMainBtn(lang: Lang) {
  return Markup.button.callback(
    t(lang, "🏠 Bosh menyu", "🏠 Бош меню"),
    "back_to_crops"
  );
}

// ─── Main menu keyboard ────────────────────────────────────────────────────────
function getMainMenuKeyboard(lang: Lang) {
  const cropBtns = crops.map((crop) =>
    Markup.button.callback(
      lang === "uz" ? crop.nameUz : crop.nameCy,
      `crop:${crop.id}`
    )
  );
  return Markup.inlineKeyboard([
    [cropBtns[0], cropBtns[1]],
    [cropBtns[2], cropBtns[3]],
    [cropBtns[4], cropBtns[5]],
    [Markup.button.callback(t(lang, "📅 Ekish taqvimi", "📅 Экиш тақвими"), "menu:calendar")],
    [
      Markup.button.callback(t(lang, "🧪 O'g'itlantirish", "🧪 Ўғитлантириш"), "menu:fertilizer"),
      Markup.button.callback(t(lang, "💧 Sug'orish tartibi", "💧 Суғориш тартиби"), "menu:irrigation"),
    ],
    [
      Markup.button.callback(t(lang, "💰 Bozor narxlari", "💰 Бозор нархлари"), "menu:prices"),
      Markup.button.callback("📞 Admin bilan aloqa", "menu:admin"),
    ],
  ]);
}

function getMainMenuText(lang: Lang): string {
  return t(
    lang,
    "🌾 *Bosh menyu* — Bo'limni tanlang:",
    "🌾 *Бош меню* — Бўлимни танланг:"
  );
}

// ─── Varieties keyboard ────────────────────────────────────────────────────────
function getVarietiesKeyboard(cropId: string, lang: Lang) {
  const crop = getCropById(cropId);
  if (!crop) return Markup.inlineKeyboard([]);

  const buttons = crop.varieties.map((v) =>
    Markup.button.callback(
      lang === "uz" ? v.nameUz : v.nameCy,
      `variety:${v.id}`
    )
  );

  const rows: ReturnType<typeof Markup.button.callback>[][] = [];
  for (let i = 0; i < buttons.length; i += 2) {
    rows.push(buttons.slice(i, i + 2));
  }
  rows.push([backToMainBtn(lang)]);
  return Markup.inlineKeyboard(rows);
}

// ─── /start ───────────────────────────────────────────────────────────────────
bot.start(async (ctx) => {
  await ctx.reply(
    "🌱 Tilni tanlang / Тилни танланг:",
    Markup.inlineKeyboard([
      [Markup.button.callback("🇺🇿 O'zbek (Lotin)", "lang:uz")],
      [Markup.button.callback("🇺🇿 Ўзбек (Кирил)", "lang:cy")],
    ])
  );
});

bot.action("lang:uz", async (ctx) => {
  const id = ctx.from?.id;
  if (id) userLang.set(id, "uz");
  await ctx.answerCbQuery();
  await ctx.editMessageText(
    "✅ Til tanlandi: O'zbek (Lotin)\n\n" + getMainMenuText("uz"),
    { parse_mode: "Markdown", ...getMainMenuKeyboard("uz") }
  );
});

bot.action("lang:cy", async (ctx) => {
  const id = ctx.from?.id;
  if (id) userLang.set(id, "cy");
  await ctx.answerCbQuery();
  await ctx.editMessageText(
    "✅ Тил танланди: Ўзбек (Кирил)\n\n" + getMainMenuText("cy"),
    { parse_mode: "Markdown", ...getMainMenuKeyboard("cy") }
  );
});

bot.action("back_to_crops", async (ctx) => {
  const lang = getLang(ctx);
  await ctx.answerCbQuery();
  await ctx.editMessageText(getMainMenuText(lang), {
    parse_mode: "Markdown",
    ...getMainMenuKeyboard(lang),
  });
});

// ─── Crop → varieties ─────────────────────────────────────────────────────────
bot.action(/^crop:(.+)$/, async (ctx) => {
  const cropId = ctx.match[1];
  const lang = getLang(ctx);
  const crop = getCropById(cropId);
  if (!crop) { await ctx.answerCbQuery("Topilmadi"); return; }

  await ctx.answerCbQuery();
  const cropName = lang === "uz" ? crop.nameUz : crop.nameCy;
  await ctx.editMessageText(
    t(lang, `${cropName} navlarini tanlang:`, `${cropName} навларини танланг:`),
    getVarietiesKeyboard(cropId, lang)
  );
});

// ─── Variety detail ───────────────────────────────────────────────────────────
bot.action(/^variety:(.+)$/, async (ctx) => {
  const varietyId = ctx.match[1];
  const lang = getLang(ctx);
  const found = getVarietyById(varietyId);
  if (!found) { await ctx.answerCbQuery("Topilmadi"); return; }

  await ctx.answerCbQuery();
  const { crop, variety } = found;
  const cropName = lang === "uz" ? crop.nameUz : crop.nameCy;
  const name = lang === "uz" ? variety.nameUz : variety.nameCy;
  const desc = lang === "uz" ? variety.description : variety.descriptionCy;
  const season = lang === "uz" ? variety.season : variety.seasonCy;
  const taste = lang === "uz" ? variety.taste : variety.tasteCy;
  const shelf = lang === "uz" ? variety.shelfLife : variety.shelfLifeCy;

  const text = t(
    lang,
    `${crop.emoji} *${cropName}* — *${name}*\n\n📝 *Tavsif:*\n${desc}\n\n⚖️ *Og'irligi:* ${variety.weight}\n📅 *Pishish muddati:* ${season}\n🍬 *Ta'mi:* ${taste}\n🗓 *Saqlash muddati:* ${shelf}`,
    `${crop.emoji} *${cropName}* — *${name}*\n\n📝 *Тавсиф:*\n${desc}\n\n⚖️ *Оғирлиги:* ${variety.weight}\n📅 *Пишиш муддати:* ${season}\n🍬 *Таъми:* ${taste}\n🗓 *Сақлаш муддати:* ${shelf}`
  );

  await ctx.editMessageText(text, {
    parse_mode: "Markdown",
    ...Markup.inlineKeyboard([
      [Markup.button.callback(
        t(lang, "🦠 Kasalliklar va Davolash", "🦠 Касалликлар ва Даволаш"),
        `diseases:${crop.id}:${varietyId}`
      )],
      [Markup.button.callback(
        t(lang, "◀️ Navlar ro'yxati", "◀️ Навлар рўйхати"),
        `crop:${crop.id}`
      )],
      [backToMainBtn(lang)],
    ]),
  });
});

// ─── Diseases ─────────────────────────────────────────────────────────────────
const DISEASES_PAGE_SIZE = 3;

function escHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

bot.action(/^diseases:([^:]+):([^:]+):(\d+)$/, async (ctx) => {
  await ctx.answerCbQuery();
  await sendDiseasesPage(ctx, ctx.match[1], ctx.match[2], parseInt(ctx.match[3], 10));
});

bot.action(/^diseases:([^:]+):([^:]+)$/, async (ctx) => {
  await ctx.answerCbQuery();
  await sendDiseasesPage(ctx, ctx.match[1], ctx.match[2], 0);
});

async function sendDiseasesPage(ctx: Context, cropId: string, varietyId: string, page: number) {
  const lang = getLang(ctx);
  const crop = getCropById(cropId);
  const diseases = getDiseasesByCrop(cropId);
  if (!crop) return;

  const totalPages = Math.ceil(diseases.length / DISEASES_PAGE_SIZE);
  const start = page * DISEASES_PAGE_SIZE;
  const slice = diseases.slice(start, start + DISEASES_PAGE_SIZE);
  const cropName = escHtml(lang === "uz" ? crop.nameUz : crop.nameCy);
  const warning = escHtml(lang === "uz" ? WARNING_UZ : WARNING_CY);
  const total = diseases.length;
  const end = Math.min(start + DISEASES_PAGE_SIZE, total);

  const header = t(
    lang,
    `🦠 <b>${cropName} — Kasallik va Hasharotlar</b>\n<i>(${start + 1}–${end} / ${total} ta)</i>\n\n`,
    `🦠 <b>${cropName} — Касаллик ва Ҳашаротлар</b>\n<i>(${start + 1}–${end} / ${total} та)</i>\n\n`
  );

  let text = header;

  slice.forEach((d, i) => {
    const num = start + i + 1;
    const name = escHtml(lang === "uz" ? d.name : d.nameCy);
    const symptoms = escHtml(lang === "uz" ? d.symptoms : d.symptomsCy);
    const dosage = escHtml(lang === "uz" ? d.dosage : d.dosageCy);
    const time = escHtml(lang === "uz" ? d.time : d.timeCy);
    const medicine = escHtml(d.medicine);
    const appType = d.applicationType;

    text += `<b>${num}. ${name}</b>\n`;
    text += t(lang,
      `🔴 <b>Belgi:</b> ${symptoms}\n`,
      `🔴 <b>Белги:</b> ${symptoms}\n`
    );
    text += `💊 <b>${medicine}</b>\n`;
    text += `🧪 <b>[${appType}]</b> — ${dosage}\n`;
    text += t(lang,
      `⏰ <b>Vaqt:</b> ${time}\n`,
      `⏰ <b>Вақт:</b> ${time}\n`
    );
    text += `\n`;
  });

  text += `<i>${warning}</i>`;

  const navBtns: ReturnType<typeof Markup.button.callback>[] = [];
  if (page > 0) {
    navBtns.push(Markup.button.callback(
      t(lang, "◀️ Oldingi", "◀️ Олдинги"),
      `diseases:${cropId}:${varietyId}:${page - 1}`
    ));
  }
  if (page < totalPages - 1) {
    navBtns.push(Markup.button.callback(
      t(lang, "Keyingi ▶️", "Кейинги ▶️"),
      `diseases:${cropId}:${varietyId}:${page + 1}`
    ));
  }

  await ctx.editMessageText(text, {
    parse_mode: "HTML",
    ...Markup.inlineKeyboard([
      ...(navBtns.length ? [navBtns] : []),
      [Markup.button.callback(
        t(lang, "◀️ Navga qaytish", "◀️ Навга қайтиш"),
        `variety:${varietyId}`
      )],
      [backToMainBtn(lang)],
    ]),
  });
}

// ─── 1. Ekish taqvimi ─────────────────────────────────────────────────────────
bot.action("menu:calendar", async (ctx) => {
  const lang = getLang(ctx);
  await ctx.answerCbQuery();

  const monthBtns = calendarData.map((m) =>
    Markup.button.callback(
      lang === "uz" ? m.month : m.monthCy,
      `cal:${calendarData.indexOf(m)}`
    )
  );
  const rows: ReturnType<typeof Markup.button.callback>[][] = [];
  for (let i = 0; i < monthBtns.length; i += 3) rows.push(monthBtns.slice(i, i + 3));
  rows.push([backToMainBtn(lang)]);

  await ctx.editMessageText(
    t(lang,
      "📅 *Ekish taqvimi*\nOyni tanlang — barcha ekinlar bo'yicha tavsiyalar beriladi:",
      "📅 *Экиш тақвими*\nОйни танланг — барча экинлар бўйича тавсиялар берилади:"
    ),
    { parse_mode: "Markdown", ...Markup.inlineKeyboard(rows) }
  );
});

bot.action(/^cal:(\d+)$/, async (ctx) => {
  const idx = parseInt(ctx.match[1], 10);
  const lang = getLang(ctx);
  const m = calendarData[idx];
  if (!m) { await ctx.answerCbQuery(); return; }
  await ctx.answerCbQuery();

  const month = lang === "uz" ? m.month : m.monthCy;
  const text = t(lang,
    `📅 *${month} — Ekish taqvimi*\n\n` +
    `🍉 *Tarvuz:*\n${m.tarvuz}\n\n` +
    `🍈 *Qovun:*\n${m.qovun}\n\n` +
    `🍅 *Pomidor:*\n${m.pomidor}\n\n` +
    `🥒 *Bodring:*\n${m.bodring}`,
    `📅 *${month} — Экиш тақвими*\n\n` +
    `🍉 *Тарвуз:*\n${m.tarvuzCy}\n\n` +
    `🍈 *Қовун:*\n${m.qovunCy}\n\n` +
    `🍅 *Помидор:*\n${m.pomidorCy}\n\n` +
    `🥒 *Бодринг:*\n${m.bodringCy}`
  );

  const navBtns: ReturnType<typeof Markup.button.callback>[] = [];
  if (idx > 0) navBtns.push(Markup.button.callback(t(lang, "◀️ Oldingi oy", "◀️ Олдинги ой"), `cal:${idx - 1}`));
  if (idx < calendarData.length - 1) navBtns.push(Markup.button.callback(t(lang, "Keyingi oy ▶️", "Кейинги ой ▶️"), `cal:${idx + 1}`));

  await ctx.editMessageText(text, {
    parse_mode: "Markdown",
    ...Markup.inlineKeyboard([
      ...(navBtns.length ? [navBtns] : []),
      [Markup.button.callback(t(lang, "📅 Oylar ro'yxati", "📅 Oylar ro'yxati"), "menu:calendar")],
      [backToMainBtn(lang)],
    ]),
  });
});

// ─── 2. O'g'itlantirish ───────────────────────────────────────────────────────
bot.action("menu:fertilizer", async (ctx) => {
  const lang = getLang(ctx);
  await ctx.answerCbQuery();

  const cropBtns = fertilizerData.map((c) =>
    Markup.button.callback(
      `${c.emoji} ${lang === "uz" ? c.cropName : c.cropNameCy}`,
      `fert:${c.cropId}:0`
    )
  );

  await ctx.editMessageText(
    t(lang,
      "🧪 *O'g'itlantirish bo'limi*\nEkinni tanlang — bosqichma-bosqich professional tavsiyalar:",
      "🧪 *Ўғитлантириш бўлими*\nЭкинни танланг — босқичма-босқич профессионал тавсиялар:"
    ),
    {
      parse_mode: "Markdown",
      ...Markup.inlineKeyboard([
        [cropBtns[0], cropBtns[1]],
        [cropBtns[2], cropBtns[3]],
        [backToMainBtn(lang)],
      ]),
    }
  );
});

bot.action(/^fert:([^:]+):(\d+)$/, async (ctx) => {
  const cropId = ctx.match[1];
  const stageIdx = parseInt(ctx.match[2], 10);
  const lang = getLang(ctx);
  await ctx.answerCbQuery();

  const cropFert = fertilizerData.find((c) => c.cropId === cropId);
  if (!cropFert) return;

  const stage = cropFert.stages[stageIdx];
  if (!stage) return;

  const cropName = lang === "uz" ? cropFert.cropName : cropFert.cropNameCy;
  const stageName = lang === "uz" ? stage.stage : stage.stageCy;
  const timing = lang === "uz" ? stage.timing : stage.timingCy;
  const recipe = lang === "uz" ? stage.recipe : stage.recipeCy;
  const tip = lang === "uz" ? stage.tip : stage.tipCy;

  const text = t(lang,
    `🧪 *${cropFert.emoji} ${cropName} — O'g'itlantirish*\n\n` +
    `*${stageName}*\n` +
    `⏰ *Vaqti:* ${timing}\n\n` +
    `📋 *Retsept:*\n${recipe}\n\n` +
    `${tip}\n\n` +
    `_(${stageIdx + 1} / ${cropFert.stages.length} bosqich)_`,
    `🧪 *${cropFert.emoji} ${cropName} — Ўғитлантириш*\n\n` +
    `*${stageName}*\n` +
    `⏰ *Вақти:* ${timing}\n\n` +
    `📋 *Рецепт:*\n${recipe}\n\n` +
    `${tip}\n\n` +
    `_(${stageIdx + 1} / ${cropFert.stages.length} босқич)_`
  );

  const navBtns: ReturnType<typeof Markup.button.callback>[] = [];
  if (stageIdx > 0) navBtns.push(Markup.button.callback(t(lang, "◀️ Oldingi", "◀️ Олдинги"), `fert:${cropId}:${stageIdx - 1}`));
  if (stageIdx < cropFert.stages.length - 1) navBtns.push(Markup.button.callback(t(lang, "Keyingi ▶️", "Кейинги ▶️"), `fert:${cropId}:${stageIdx + 1}`));

  await ctx.editMessageText(text, {
    parse_mode: "Markdown",
    ...Markup.inlineKeyboard([
      ...(navBtns.length ? [navBtns] : []),
      [Markup.button.callback(t(lang, "🧪 Ekin tanlash", "🧪 Экин танлаш"), "menu:fertilizer")],
      [backToMainBtn(lang)],
    ]),
  });
});

// ─── 3. Sug'orish tartibi ─────────────────────────────────────────────────────
bot.action("menu:irrigation", async (ctx) => {
  const lang = getLang(ctx);
  await ctx.answerCbQuery();

  const cropBtns = irrigationData.map((c) =>
    Markup.button.callback(
      `${c.emoji} ${lang === "uz" ? c.cropName : c.cropNameCy}`,
      `irr:${c.cropId}:0`
    )
  );

  await ctx.editMessageText(
    t(lang,
      "💧 *Sug'orish tartibi*\nEkinni tanlang — bosqichma-bosqich sug'orish tavsiyalari:",
      "💧 *Суғориш тартиби*\nЭкинни танланг — босқичма-босқич суғориш тавсиялари:"
    ),
    {
      parse_mode: "Markdown",
      ...Markup.inlineKeyboard([
        [cropBtns[0], cropBtns[1]],
        [cropBtns[2], cropBtns[3]],
        [backToMainBtn(lang)],
      ]),
    }
  );
});

bot.action(/^irr:([^:]+):(\d+)$/, async (ctx) => {
  const cropId = ctx.match[1];
  const stageIdx = parseInt(ctx.match[2], 10);
  const lang = getLang(ctx);
  await ctx.answerCbQuery();

  const cropIrr = irrigationData.find((c) => c.cropId === cropId);
  if (!cropIrr) return;

  const stage = cropIrr.stages[stageIdx];
  if (!stage) return;

  const cropName = lang === "uz" ? cropIrr.cropName : cropIrr.cropNameCy;
  const generalTip = lang === "uz" ? cropIrr.generalTip : cropIrr.generalTipCy;
  const stageName = lang === "uz" ? stage.stage : stage.stageCy;
  const freq = lang === "uz" ? stage.frequency : stage.frequencyCy;
  const vol = lang === "uz" ? stage.volume : stage.volumeCy;
  const tip = lang === "uz" ? stage.tip : stage.tipCy;

  const text = t(lang,
    `💧 *${cropIrr.emoji} ${cropName} — Sug'orish tartibi*\n\n` +
    (stageIdx === 0 ? `ℹ️ _${generalTip}_\n\n` : "") +
    `*${stageName}*\n\n` +
    `🔄 *Chastota:* ${freq}\n` +
    `💦 *Miqdori:* ${vol}\n\n` +
    `${tip}\n\n` +
    `_(${stageIdx + 1} / ${cropIrr.stages.length} bosqich)_`,
    `💧 *${cropIrr.emoji} ${cropName} — Суғориш тартиби*\n\n` +
    (stageIdx === 0 ? `ℹ️ _${generalTip}_\n\n` : "") +
    `*${stageName}*\n\n` +
    `🔄 *Частота:* ${freq}\n` +
    `💦 *Миqdori:* ${vol}\n\n` +
    `${tip}\n\n` +
    `_(${stageIdx + 1} / ${cropIrr.stages.length} босқич)_`
  );

  const navBtns: ReturnType<typeof Markup.button.callback>[] = [];
  if (stageIdx > 0) navBtns.push(Markup.button.callback(t(lang, "◀️ Oldingi", "◀️ Олдинги"), `irr:${cropId}:${stageIdx - 1}`));
  if (stageIdx < cropIrr.stages.length - 1) navBtns.push(Markup.button.callback(t(lang, "Keyingi ▶️", "Кейинги ▶️"), `irr:${cropId}:${stageIdx + 1}`));

  await ctx.editMessageText(text, {
    parse_mode: "Markdown",
    ...Markup.inlineKeyboard([
      ...(navBtns.length ? [navBtns] : []),
      [Markup.button.callback(t(lang, "💧 Ekin tanlash", "💧 Экин танлаш"), "menu:irrigation")],
      [backToMainBtn(lang)],
    ]),
  });
});

// ─── 4. Bozor narxlari ────────────────────────────────────────────────────────
bot.action("menu:prices", async (ctx) => {
  const lang = getLang(ctx);
  await ctx.answerCbQuery();

  const monthBtns = priceData.map((m, i) =>
    Markup.button.callback(lang === "uz" ? m.month : m.monthCy, `price:${i}`)
  );
  const rows: ReturnType<typeof Markup.button.callback>[][] = [];
  for (let i = 0; i < monthBtns.length; i += 3) rows.push(monthBtns.slice(i, i + 3));

  const tips = lang === "uz" ? pricesTips.uz : pricesTips.cy;
  const tipsText = tips.join("\n");

  rows.push([backToMainBtn(lang)]);

  await ctx.editMessageText(
    t(lang,
      `💰 *Bozor narxlari* — O'rtacha narxlar (2025–2026)\n\n${tipsText}\n\nOyni tanlang:`,
      `💰 *Бозор нархлари* — Ўртача нархлар (2025–2026)\n\n${tipsText}\n\nОйни танланг:`
    ),
    { parse_mode: "Markdown", ...Markup.inlineKeyboard(rows) }
  );
});

bot.action(/^price:(\d+)$/, async (ctx) => {
  const idx = parseInt(ctx.match[1], 10);
  const lang = getLang(ctx);
  await ctx.answerCbQuery();

  const m = priceData[idx];
  if (!m) return;

  const month = lang === "uz" ? m.month : m.monthCy;

  const text = t(lang,
    `💰 *${month} — Bozor narxlari*\n\n` +
    `🍉 *Tarvuz:*\n  Ulgurji: ${m.tarvuzWholesale}\n  Chakana: ${m.tarvuzRetail}\n\n` +
    `🍈 *Qovun:*\n  Ulgurji: ${m.qovunWholesale}\n  Chakana: ${m.qovunRetail}\n\n` +
    `🍅 *Pomidor:*\n  Ulgurji: ${m.pomidorWholesale}\n  Chakana: ${m.pomidorRetail}\n\n` +
    `🥒 *Bodring:*\n  Ulgurji: ${m.bodringWholesale}\n  Chakana: ${m.bodringRetail}\n\n` +
    `_⚠️ Narxlar o'zgaruvchan. Aniq narx uchun mahalliy bozorni tekshiring._`,
    `💰 *${month} — Бозор нархлари*\n\n` +
    `🍉 *Тарвуз:*\n  Улгуржи: ${m.tarvuzWholesale}\n  Чакана: ${m.tarvuzRetail}\n\n` +
    `🍈 *Қовун:*\n  Улгуржи: ${m.qovunWholesale}\n  Чакана: ${m.qovunRetail}\n\n` +
    `🍅 *Помидор:*\n  Улгуржи: ${m.pomidorWholesale}\n  Чакана: ${m.pomidorRetail}\n\n` +
    `🥒 *Бодринг:*\n  Улгуржи: ${m.bodringWholesale}\n  Чакана: ${m.bodringRetail}\n\n` +
    `_⚠️ Нархлар ўзгарувчан. Аниқ нарх учун маҳаллий бозорни текширинг._`
  );

  const navBtns: ReturnType<typeof Markup.button.callback>[] = [];
  if (idx > 0) navBtns.push(Markup.button.callback(t(lang, "◀️ Oldingi oy", "◀️ Олдинги ой"), `price:${idx - 1}`));
  if (idx < priceData.length - 1) navBtns.push(Markup.button.callback(t(lang, "Keyingi oy ▶️", "Кейинги ой ▶️"), `price:${idx + 1}`));

  await ctx.editMessageText(text, {
    parse_mode: "Markdown",
    ...Markup.inlineKeyboard([
      ...(navBtns.length ? [navBtns] : []),
      [Markup.button.callback(t(lang, "💰 Oylar ro'yxati", "💰 Oylar ro'yxati"), "menu:prices")],
      [backToMainBtn(lang)],
    ]),
  });
});

// ─── 5. Admin bilan aloqa ─────────────────────────────────────────────────────
bot.action("menu:admin", async (ctx) => {
  const lang = getLang(ctx);
  await ctx.answerCbQuery();

  const text = t(lang,
    `📞 *Admin bilan aloqa*\n\n` +
    `👨‍🌾 *Agronom-maslahatchi:* @bakhtiyorov\\_esmer\n\n` +
    `📱 Quyidagi savollar bo'yicha murojaat qilishingiz mumkin:\n` +
    `• Ekin kasalliklari va davolash\n` +
    `• O'g'itlantirish va sug'orish\n` +
    `• Nav tanlash bo'yicha maslahat\n` +
    `• Bozor va sotish bo'yicha tavsiyalar\n` +
    `• Dori-darmonlar va ularni qo'llash\n\n` +
    `⏰ *Ish vaqti:* Dushanba–Shanba, 08:00–18:00\n\n` +
    `📌 *Murojaat qilishda:*\n` +
    `Ekin turi, muammo tavsifi va rasmni yuboring — tezroq javob beriladi!`,
    `📞 *Админ билан алоқа*\n\n` +
    `👨‍🌾 *Агроном-маслаҳатчи:* @bakhtiyorov\\_esmer\n\n` +
    `📱 Қуйидаги саволлар бўйича мурожаат қилишингиз мумкин:\n` +
    `• Экин касалликлари ва даволаш\n` +
    `• Ўғитлантириш ва суғориш\n` +
    `• Нав танлаш бўйича маслаҳат\n` +
    `• Бозор ва сотиш бўйича тавсиялар\n` +
    `• Дори-дармонлар ва уларни қўллаш\n\n` +
    `⏰ *Иш вақти:* Душанба–Шанба, 08:00–18:00\n\n` +
    `📌 *Мурожаат қилишда:*\n` +
    `Экин тури, муаммо тавсифи ва расмни юборинг — тезроқ жавоб берилади!`
  );

  await ctx.editMessageText(text, {
    parse_mode: "Markdown",
    ...Markup.inlineKeyboard([
      [Markup.button.url("💬 @bakhtiyorov_esmer ga yozish", "https://t.me/bakhtiyorov_esmer")],
      [backToMainBtn(lang)],
    ]),
  });
});

// ─── Fallback ─────────────────────────────────────────────────────────────────
bot.on("message", async (ctx) => {
  const lang = getLang(ctx);
  await ctx.reply(
    t(lang,
      "Botdan foydalanish uchun /start buyrug'ini yuboring.",
      "Botdan foydalanish учун /start buyrug'ini yuboring."
    )
  );
});

bot.catch((err, ctx) => {
  logger.error({ err, update: ctx.update }, "Bot xatosi");
});

export default bot;
