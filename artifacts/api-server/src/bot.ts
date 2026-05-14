import { Telegraf, Markup, Context } from "telegraf";
import { crops, getCropById, getVarietyById } from "./data/crops";
import { getDiseasesByCrop, WARNING_UZ, WARNING_CY } from "./data/diseases";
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

const DISEASES_PAGE_SIZE = 3;

bot.action(/^diseases:([^:]+):([^:]+):(\d+)$/, async (ctx) => {
  const cropId = ctx.match[1];
  const varietyId = ctx.match[2];
  const page = parseInt(ctx.match[3], 10);
  await ctx.answerCbQuery();
  await sendDiseasesPage(ctx, cropId, varietyId, page);
});

bot.action(/^diseases:([^:]+):([^:]+)$/, async (ctx) => {
  const cropId = ctx.match[1];
  const varietyId = ctx.match[2];
  await ctx.answerCbQuery();
  await sendDiseasesPage(ctx, cropId, varietyId, 0);
});

async function sendDiseasesPage(
  ctx: Context,
  cropId: string,
  varietyId: string,
  page: number
) {
  const lang = getLang(ctx);
  const crop = getCropById(cropId);
  const diseases = getDiseasesByCrop(cropId);

  if (!crop) return;

  const totalPages = Math.ceil(diseases.length / DISEASES_PAGE_SIZE);
  const start = page * DISEASES_PAGE_SIZE;
  const slice = diseases.slice(start, start + DISEASES_PAGE_SIZE);
  const cropName = lang === "uz" ? crop.nameUz : crop.nameCy;
  const warning = lang === "uz" ? WARNING_UZ : WARNING_CY;

  let text = t(
    lang,
    `🦠 *${cropName} — Kasallik va Hasharotlar*\n_(${start + 1}–${Math.min(start + DISEASES_PAGE_SIZE, diseases.length)} / ${diseases.length} ta)_\n\n`,
    `🦠 *${cropName} — Касаллик ва Ҳашаротлар*\n_(${start + 1}–${Math.min(start + DISEASES_PAGE_SIZE, diseases.length)} / ${diseases.length} та)_\n\n`
  );

  slice.forEach((d, i) => {
    const num = start + i + 1;
    const name = lang === "uz" ? d.name : d.nameCy;
    const symptoms = lang === "uz" ? d.symptoms : d.symptomsCy;
    const dosage = lang === "uz" ? d.dosage : d.dosageCy;
    const time = lang === "uz" ? d.time : d.timeCy;
    const appType = `[${d.applicationType}]`;

    text += `*${num}\\. ${escMd(name)}*\n`;
    text += t(lang,
      `🔴 *Belgi:* ${escMd(symptoms)}\n`,
      `🔴 *Белги:* ${escMd(symptoms)}\n`
    );
    text += `💊 *${escMd(d.medicine)}*\n`;
    text += `🧪 *${appType}* — ${escMd(dosage)}\n`;
    text += t(lang,
      `⏰ *Vaqt:* ${escMd(time)}\n`,
      `⏰ *Вақт:* ${escMd(time)}\n`
    );
    text += `\n`;
  });

  text += escMd(warning);

  const navButtons: ReturnType<typeof Markup.button.callback>[] = [];
  if (page > 0) {
    navButtons.push(
      Markup.button.callback(
        t(lang, "◀️ Oldingi", "◀️ Олдинги"),
        `diseases:${cropId}:${varietyId}:${page - 1}`
      )
    );
  }
  if (page < totalPages - 1) {
    navButtons.push(
      Markup.button.callback(
        t(lang, "Keyingi ▶️", "Кейинги ▶️"),
        `diseases:${cropId}:${varietyId}:${page + 1}`
      )
    );
  }

  const keyboard = Markup.inlineKeyboard([
    ...(navButtons.length ? [navButtons] : []),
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
  ]);

  await ctx.editMessageText(text, {
    parse_mode: "MarkdownV2",
    ...keyboard,
  });
}

function escMd(text: string): string {
  return text.replace(/[_*[\]()~`>#+\-=|{}.!\\]/g, "\\$&");
}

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
