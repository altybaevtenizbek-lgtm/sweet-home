// Баштапкы маалымат. Админ панелден өзгөртүүгө болот.
const c = (id, category, price, weight, emoji, n, d) => ({
  id,
  category,
  price,
  weight,
  emoji,
  image: '',
  name: { kg: n[0], ru: n[1], en: n[2] },
  desc: { kg: d[0], ru: d[1], en: d[2] },
  createdAt: Date.now() - id.length * 1000 - Number(id.replace(/\D/g, '')) * 86400000
})

// Акысыз сүрөттөр (Unsplash License)
const U = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=70`
export const DEMO_IMAGES = {
  c1: U('1540337706094-da10342c93d8'),
  c2: U('1654605218844-4b250fd445a7'),
  c3: U('1486506063901-2b3966ca11d2'),
  c4: U('1679654596640-c13b7b3c7216'),
  c5: U('1730587216688-81d00a608165'),
  c6: U('1571115177098-24ec42ed204d'),
  c7: U('1490632917182-b76ef7fa8d07'),
  c8: U('1559553156-2e97137af16f'),
  c9: U('1635117492718-695a17a5977a'),
  c10: U('1464652149449-f3b8538144aa')
}

export const CATEGORIES = ['birthday', 'wedding', 'chocolate', 'fruit', 'cupcake']

export const SEED_CAKES = [
  c('c1', 'chocolate', 1800, 1.5, '🍫',
    ['Шоколаддуу трюфель', 'Шоколадный трюфель', 'Chocolate Truffle'],
    ['Бельгиялык шоколад жана жумшак крем.', 'Бельгийский шоколад и нежный крем.', 'Belgian chocolate with a silky cream.']),
  c('c2', 'birthday', 2200, 2, '🎂',
    ['Майрамдык торт', 'Праздничный торт', 'Celebration Cake'],
    ['Ванилдүү бисквит, сметана крем жана декор.', 'Ванильный бисквит, сметанный крем и декор.', 'Vanilla sponge, sour-cream frosting and decor.']),
  c('c3', 'wedding', 6500, 4, '🤍',
    ['Үлпөт торту', 'Свадебный торт', 'Wedding Cake'],
    ['Эки кабаттуу, табигый гүлдөр менен.', 'Двухъярусный, с живыми цветами.', 'Two tiers decorated with fresh flowers.']),
  c('c4', 'fruit', 2000, 1.8, '🍓',
    ['Мөмө-жемиш торту', 'Фруктовый торт', 'Fruit Cake'],
    ['Жаңы мөмө-жемиш жана йогурт крем.', 'Свежие фрукты и йогуртовый крем.', 'Fresh fruit with yogurt cream.']),
  c('c5', 'cupcake', 900, 0.6, '🧁',
    ['Капкейктер (6 даана)', 'Капкейки (6 шт.)', 'Cupcakes (6 pcs)'],
    ['Ар түрдүү даамдагы 6 капкейк.', 'Набор из 6 капкейков с разными вкусами.', 'A set of 6 cupcakes in assorted flavors.']),
  c('c6', 'birthday', 1600, 1.6, '🍯',
    ['Медовик', 'Медовик', 'Honey Cake'],
    ['Бал кабаттары жана сметана крем.', 'Медовые коржи и сметанный крем.', 'Honey layers with sour-cream frosting.']),
  c('c7', 'chocolate', 1400, 1.2, '🍰',
    ['Брауни торту', 'Торт Брауни', 'Brownie Cake'],
    ['Тыгыз шоколаддуу, жаңгак менен.', 'Плотный шоколадный вкус с орехами.', 'Dense chocolate cake with walnuts.']),
  c('c8', 'fruit', 1900, 1.4, '🍓',
    ['Кулпунай чизкейк', 'Клубничный чизкейк', 'Strawberry Cheesecake'],
    ['Жумшак чизкейк жана кулпунай соусу.', 'Нежный чизкейк с клубничным соусом.', 'Creamy cheesecake with strawberry sauce.']),
  c('c9', 'birthday', 2100, 2, '❤️',
    ['Кызыл бархат', 'Красный бархат', 'Red Velvet'],
    ['Классикалык кызыл бархат, сыр крем менен.', 'Классический красный бархат с сырным кремом.', 'Classic red velvet with cream cheese frosting.']),
  c('c10', 'cupcake', 1100, 0.5, '🍬',
    ['Макарон жыйнагы', 'Набор макарон', 'Macaron Box'],
    ['12 даана түрдүү макарон.', '12 макарон разных вкусов.', '12 macarons in assorted flavors.'])
]

SEED_CAKES.forEach((x) => { x.image = DEMO_IMAGES[x.id] || '' })

export const SEED_REVIEWS = [
  { id: 'r1', cakeId: 'c1', userName: 'Айгерим', rating: 5, text: 'Абдан даамдуу!', createdAt: Date.now() - 5 * 86400000 },
  { id: 'r2', cakeId: 'c1', userName: 'Бакыт', rating: 4, text: 'Очень вкусно, но хотелось бы побольше крема.', createdAt: Date.now() - 3 * 86400000 },
  { id: 'r3', cakeId: 'c2', userName: 'Nurzat', rating: 5, text: 'Perfect for my birthday!', createdAt: Date.now() - 2 * 86400000 },
  { id: 'r4', cakeId: 'c3', userName: 'Эльмира', rating: 5, text: 'Үлпөтүбүзгө сонун болду.', createdAt: Date.now() - 9 * 86400000 },
  { id: 'r5', cakeId: 'c9', userName: 'Дастан', rating: 5, text: 'Лучший красный бархат в городе.', createdAt: Date.now() - 1 * 86400000 }
]
