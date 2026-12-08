// Жаңы заказ келгенде Telegram'га билдирме жөнөтөт (бот токени .env'де)
const TOKEN = import.meta.env.VITE_TG_BOT_TOKEN
const CHAT = import.meta.env.VITE_TG_CHAT_ID

export const telegramEnabled = Boolean(TOKEN && CHAT)

export async function notifyOrder(order) {
  if (!telegramEnabled) return
  const lines = order.items.map((i) => `• ${i.name.en || i.name.ru || i.name.kg} × ${i.qty}`).join('\n')
  const text =
    `🎂 Жаңы заказ!\n` +
    `👤 ${order.name}\n📞 ${order.phone}\n` +
    `📦 ${order.type} · ${order.date}\n` +
    (order.address ? `📍 ${order.address}\n` : '') +
    (order.comment ? `💬 ${order.comment}\n` : '') +
    `\n${lines}\n\n💰 ${order.total} сом`
  try {
    await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: CHAT, text })
    })
  } catch (e) {
    console.warn('Telegram notify failed', e)
  }
}
