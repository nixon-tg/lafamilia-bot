import { Bot, InlineKeyboard } from 'grammy';

const token = process.env.BOT_TOKEN;
if (!token) throw new Error('BOT_TOKEN is required');

export const bot = new Bot(token);
const MENU_IMAGE = 'https://raw.githubusercontent.com/nixon-tg/lafamilia-bot/main/assets/menu.jpg';

const mainKeyboard = () => new InlineKeyboard()
  .text('🛍️ Sklep', 'shop').row()
  .text('📦 Moje zamówienia', 'orders').row()
  .text('👤 Profil', 'profile').text('💬 Kontakt', 'contact');

async function sendHome(ctx) {
  await ctx.replyWithPhoto(MENU_IMAGE, {
    caption: '🖤 *LA FAMILIA*\n\nWitaj. Wybierz interesującą Cię opcję:',
    parse_mode: 'Markdown',
    reply_markup: mainKeyboard()
  });
}

bot.command('start', async (ctx) => {
  await sendHome(ctx);
});

bot.callbackQuery('home', async (ctx) => {
  await ctx.answerCallbackQuery();
  try { await ctx.deleteMessage(); } catch {}
  await sendHome(ctx);
});

bot.callbackQuery('shop', async (ctx) => {
  await ctx.answerCallbackQuery();
  await ctx.editMessageCaption({
    caption: '🛍️ *SKLEP*\n\nWybierz miasto:',
    parse_mode: 'Markdown',
    reply_markup: new InlineKeyboard()
      .text('📍 Wrocław', 'city:wroclaw').row()
      .text('⬅️ Powrót', 'home')
  });
});

bot.callbackQuery('orders', async (ctx) => {
  await ctx.answerCallbackQuery();
  await ctx.editMessageCaption({
    caption: '📦 *MOJE ZAMÓWIENIA*\n\nBrak zamówień.',
    parse_mode: 'Markdown',
    reply_markup: new InlineKeyboard().text('⬅️ Powrót', 'home')
  });
});

bot.callbackQuery('profile', async (ctx) => {
  await ctx.answerCallbackQuery();
  await ctx.editMessageCaption({
    caption: '👤 *PROFIL*\n\nTwój profil zostanie tutaj wyświetlony.',
    parse_mode: 'Markdown',
    reply_markup: new InlineKeyboard().text('⬅️ Powrót', 'home')
  });
});

bot.callbackQuery('contact', async (ctx) => {
  await ctx.answerCallbackQuery();
  await ctx.editMessageCaption({
    caption: '💬 *KONTAKT*\n\nSkontaktuj się z administracją.',
    parse_mode: 'Markdown',
    reply_markup: new InlineKeyboard().text('⬅️ Powrót', 'home')
  });
});

bot.catch((err) => console.error('La Familia bot error:', err.error || err));
