import { Bot, InlineKeyboard } from 'grammy';

const token = process.env.BOT_TOKEN;
if (!token) throw new Error('BOT_TOKEN is required');

export const bot = new Bot(token);

const mainKeyboard = () => new InlineKeyboard()
  .text('🛍️ Sklep', 'shop').row()
  .text('📦 Moje zamówienia', 'orders').row()
  .text('👤 Profil', 'profile').text('💬 Kontakt', 'contact');

bot.command('start', async (ctx) => {
  await ctx.reply(
    '🖤 *LA FAMILIA*\n\nWitaj. Wybierz interesującą Cię opcję:',
    { parse_mode: 'Markdown', reply_markup: mainKeyboard() }
  );
});

bot.callbackQuery('home', async (ctx) => {
  await ctx.answerCallbackQuery();
  await ctx.editMessageText(
    '🖤 *LA FAMILIA*\n\nWitaj. Wybierz interesującą Cię opcję:',
    { parse_mode: 'Markdown', reply_markup: mainKeyboard() }
  );
});

bot.callbackQuery('shop', async (ctx) => {
  await ctx.answerCallbackQuery();
  await ctx.editMessageText('🛍️ *SKLEP*\n\nWybierz miasto:', {
    parse_mode: 'Markdown',
    reply_markup: new InlineKeyboard()
      .text('📍 Wrocław', 'city:wroclaw').row()
      .text('⬅️ Powrót', 'home')
  });
});

bot.callbackQuery('orders', async (ctx) => {
  await ctx.answerCallbackQuery();
  await ctx.editMessageText('📦 *MOJE ZAMÓWIENIA*\n\nBrak zamówień.', {
    parse_mode: 'Markdown',
    reply_markup: new InlineKeyboard().text('⬅️ Powrót', 'home')
  });
});

bot.callbackQuery('profile', async (ctx) => {
  await ctx.answerCallbackQuery();
  await ctx.editMessageText('👤 *PROFIL*\n\nTwój profil zostanie tutaj wyświetlony.', {
    parse_mode: 'Markdown',
    reply_markup: new InlineKeyboard().text('⬅️ Powrót', 'home')
  });
});

bot.callbackQuery('contact', async (ctx) => {
  await ctx.answerCallbackQuery();
  await ctx.editMessageText('💬 *KONTAKT*\n\nSkontaktuj się z administracją.', {
    parse_mode: 'Markdown',
    reply_markup: new InlineKeyboard().text('⬅️ Powrót', 'home')
  });
});

bot.catch((err) => console.error('La Familia bot error:', err.error || err));
