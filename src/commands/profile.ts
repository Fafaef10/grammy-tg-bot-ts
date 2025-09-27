import { MyContext } from '../types.js';
import { CallbackQueryContext, InlineKeyboard } from "grammy";
import { User } from "../models/User.js";

export const profile = async (ctx: CallbackQueryContext<MyContext>) => {
const user = await User.findOne({
  telegramId:ctx.from.id,
})
if (!user) {
  return  ctx.callbackQuery.message?.editText('Для получения личного профиля необходимо зарегистрироваться используя команду /start')
}

const regisrationDate = user.createdAt.toLocaleDateString('ru-RU', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit'
})

  ctx.answerCallbackQuery();

  ctx.callbackQuery.message?.editText(`Здравствуйте ${ctx.from.first_name}\nДата регистрации: ${regisrationDate}\nУ вас еще нет заказов, для совершения заказа перейдите во вкладку товара`,)
    {
     reply_markup:new InlineKeyboard()
      .text('Назад','backToMenu')
    }
}
