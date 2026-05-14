import { Telegraf, Markup, Context } from "telegraf";
import { crops, getCropById, getVarietyById } from "./data/crops";
import { getDiseasesByCrop } from "./data/diseases";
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

function getCropMenuKeyboard(lang: Lang) {
  const buttons = crops.map((crop) =>
    Markup.button.callback(
      lang === "uz" ? crop.nameUz : crop.nameCy,
      `crop:${crop.id}`
    )
  );
  return Markup.inlineKeyboard([
    [buttons[0], buttons[1]],
    [buttons[2], buttons[3]],
  ]);
}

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

  rows.push([
    Markup.button.callback(
      lang === "uz" ? "◀️ Orqaga" : "◀️ Орқага",
      "back_to_crops"
    ),
  ]);

  return Markup.inlineKeyboard(rows);
}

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
    "✅ Til tanlandi: O'zbek (Lotin)\n\n🌾 Ekinni tanlang:",
    getCropMenuKeyboard("uz")
  );
});

bot.action("lang:cy", async (ctx) => {
  const id = ctx.from?.id;
  if (id) userLang.set(id, "cy");
  await ctx.answerCbQuery();
  await ctx.editMessageText(
    "✅ Тил танланди: Ўзбек (Кирил)\n\n🌾 Экинни танланг:",
    getCropMenuKeyboard("cy")
  );
});

bot.action("back_to_crops", async (ctx) => {
  const lang = getLang(ctx);
  await ctx.answerCbQuery();
  await ctx.editMessageText(
    t(lang, "🌾 Ekinni tanlang:", "🌾 Экинни танланг:"),
    getCropMenuKeyboard(lang)
  );
});

bot.action(/^crop:(.+)$/, async (ctx) => {
  const cropId = ctx.match[1];
  const lang = getLang(ctx);
  const crop = getCropById(cropId);

  if (!crop) {
    await ctx.answerCbQuery("Topilmadi");
    return;
  }

  await ctx.answerCbQuery();

  const cropName = lang === "uz" ? crop.nameUz : crop.nameCy;
  const heading = t(
    lang,
    `${cropName} navlarini tanlang:`,
    `${cropName} навларини танланг:`
  );

  await ctx.editMessageText(heading, getVarietiesKeyboard(cropId, lang));
});

bot.action(/^variety:(.+)$/, async (ctx) => {
  const varietyId = ctx.match[1];
  const lang = getLang(ctx);
  const found = getVarietyById(varietyId);

  if (!found) {
    await ctx.answerCbQuery("Topilmadi");
    return;
  }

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
    `${crop.emoji} *${cropName}* — *${name}*\n\n` +
      `📝 *Tavsif:*\n${desc}\n\n` +
      `⚖️ *Og'irligi:* ${variety.weight}\n` +
      `📅 *Pishish muddati:* ${season}\n` +
      `🍬 *Ta'mi:* ${taste}\n` +
      `🗓 *Saqlash muddati:* ${shelf}`,
    `${crop.emoji} *${cropName}* — *${name}*\n\n` +
      `📝 *Тавсиф:*\n${desc}\n\n` +
      `⚖️ *Оғирлиги:* ${variety.weight}\n` +
      `📅 *Пишиш муддати:* ${season}\n` +
      `🍬 *Таъми:* ${taste}\n` +
      `🗓 *Сақлаш муддати:* ${shelf}`
  );

  await ctx.editMessageText(text, {
    parse_mode: "Markdown",
    ...Markup.inlineKeyboard([
      [
        Markup.button.callback(
          t(lang, "🦠 Kasalliklar va Davolash", "🦠 Касалликлар ва Даволаш"),
          `diseases:${crop.id}:${varietyId}`
        ),
      ],
      [
        Markup.button.callback(
          t(lang, "◀️ Navlar ro'yxati", "◀️ Навлар рўйхати"),
          `crop:${crop.id}`
        ),
      ],
      [
        Markup.button.callback(
          t(lang, "🏠 Bosh menyu", "🏠 Бош меню"),
          "back_to_crops"
        ),
      ],
    ]),
  });
});

bot.action(/^diseases:([^:]+):(.+)$/, async (ctx) => {
  const cropId = ctx.match[1];
  const varietyId = ctx.match[2];
  const lang = getLang(ctx);
  const crop = getCropById(cropId);
  const diseases = getDiseasesByCrop(cropId);

  if (!crop) {
    await ctx.answerCbQuery("Topilmadi");
    return;
  }

  await ctx.answerCbQuery();

  const cropName = lang === "uz" ? crop.nameUz : crop.nameCy;

  let text = t(
    lang,
    `🦠 *${cropName} kasalliklari va davolash usullari:*\n\n`,
    `🦠 *${cropName} касалликлари ва даволаш усуллари:*\n\n`
  );

  diseases.forEach((d, i) => {
    const name = lang === "uz" ? d.name : d.nameCy;
    const symptoms = lang === "uz" ? d.symptoms : d.symptomsCy;
    const treatment = lang === "uz" ? d.treatment : d.treatmentCy;

    text += `*${i + 1}. ${name}*\n`;
    text += t(lang, `🔴 *Belgilari:* ${symptoms}\n`, `🔴 *Белгилари:* ${symptoms}\n`);
    text += t(lang, `💊 *Davolash:* ${treatment}\n\n`, `💊 *Даволаш:* ${treatment}\n\n`);
  });

  await ctx.editMessageText(text, {
    parse_mode: "Markdown",
    ...Markup.inlineKeyboard([
      [
        Markup.button.callback(
          t(lang, "◀️ Navga qaytish", "◀️ Навга қайтиш"),
          `variety:${varietyId}`
        ),
      ],
      [
        Markup.button.callback(
          t(lang, "🏠 Bosh menyu", "🏠 Бош меню"),
          "back_to_crops"
        ),
      ],
    ]),
  });
});

bot.on("message", async (ctx) => {
  const lang = getLang(ctx);
  await ctx.reply(
    t(
      lang,
      "Botdan foydalanish uchun /start buyrug'ini yuboring.",
      "Botdan foydalanish учун /start buyrug'ini yuboring."
    )
  );
});

bot.catch((err, ctx) => {
  logger.error({ err, update: ctx.update }, "Bot xatosi");
});

export default bot;
