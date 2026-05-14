import TelegramBot from "node-telegram-bot-api";
import { logger } from "./lib/logger";

const token = process.env.TELEGRAM_BOT_TOKEN;

if (!token) {
  logger.error("TELEGRAM_BOT_TOKEN muhit o'zgaruvchisi topilmadi!");
  process.exit(1);
}

const bot = new TelegramBot(token, { polling: true });

logger.info("Telegram bot ishga tushdi...");

bot.on("message", (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text || "";
  const userName = msg.from?.first_name || "Foydalanuvchi";

  logger.info({ chatId, text }, "Yangi xabar keldi");

  if (text === "/start") {
    bot.sendMessage(
      chatId,
      `Assalomu alaykum, ${userName}! 👋\n\nMen sizning Telegram botingizman. Quyidagi buyruqlardan foydalanishingiz mumkin:\n\n/start — Botni boshlash\n/help — Yordam\n/about — Bot haqida ma'lumot`
    );
  } else if (text === "/help") {
    bot.sendMessage(
      chatId,
      `📚 Yordam:\n\n/start — Botni qayta boshlash\n/help — Ushbu yordam xabarini ko'rish\n/about — Bot haqida ma'lumot\n\nHar qanday savol yuboring, javob beraman!`
    );
  } else if (text === "/about") {
    bot.sendMessage(
      chatId,
      `ℹ️ Bu bot Replit AI yordamida yaratilgan.\n\nVersiya: 1.0.0\nYaratuvchi: Replit AI`
    );
  } else if (text.startsWith("/")) {
    bot.sendMessage(chatId, `❓ Noma'lum buyruq: ${text}\n\nYordam uchun /help yuboring.`);
  } else {
    bot.sendMessage(
      chatId,
      `Siz yozdingiz: "${text}"\n\nBuyruqlar ro'yxatini ko'rish uchun /help yuboring.`
    );
  }
});

bot.on("polling_error", (error) => {
  logger.error({ error: error.message }, "Bot polling xatosi");
});

export default bot;
