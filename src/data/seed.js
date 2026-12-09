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
export const DRINK_CATEGORIES = ['coffee', 'bubble']
export const ALL_CATEGORIES = [...CATEGORIES, ...DRINK_CATEGORIES]
export const isDrink = (cake) => DRINK_CATEGORIES.includes(cake?.category)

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
    ['12 даана түрдүү макарон.', '12 макарон разных вкусов.', '12 macarons in assorted flavors.']),
  c('c11', 'birthday', 2300, 2, '❤️', ['Кызыл бархат мөмөлөр менен', 'Красный бархат с ягодами', 'Red Velvet with Berries'], ['Сыр крем жана жаңы мөмөлөр.', 'Сырный крем и свежие ягоды.', 'Cream cheese frosting with fresh berries.']),
  c('c12', 'birthday', 2400, 2.2, '🫐', ['Кызыл бархат черника менен', 'Красный бархат с голубикой', 'Red Velvet Blueberry'], ['Черника жана жумшак крем.', 'Голубика и нежный крем.', 'Blueberries and soft cream.']),
  c('c13', 'fruit', 1900, 1.4, '🍰', ['Классикалык чизкейк', 'Классический чизкейк', 'Classic Cheesecake'], ['Мөмө соусу менен жумшак чизкейк.', 'Нежный чизкейк с ягодным соусом.', 'Creamy cheesecake with berry sauce.']),
  c('c14', 'fruit', 2100, 1.4, '🧀', ['Баск чизкейги', 'Баскский чизкейк', 'Basque Cheesecake'], ['Күйгөн кабыгы бар кремдүү чизкейк.', 'Кремовый чизкейк с карамельной корочкой.', 'Creamy cheesecake with a caramelized crust.']),
  c('c15', 'fruit', 2000, 1.4, '🍓', ['Кулпунай-черника чизкейк', 'Чизкейк клубника-черника', 'Strawberry Blueberry Cheesecake'], ['Кулпунай жана черника менен.', 'С клубникой и голубикой.', 'Topped with strawberries and blueberries.']),
  c('c16', 'fruit', 2200, 1.3, '🍵', ['Матча чизкейк', 'Чизкейк матча', 'Matcha Cheesecake'], ['Жапон матча чайы менен.', 'С японским чаем матча.', 'Made with Japanese matcha tea.']),
  c('c17', 'chocolate', 1700, 1.2, '☕', ['Тирамису', 'Тирамису', 'Tiramisu'], ['Кофе жана маскарпоне крем.', 'Кофе и крем маскарпоне.', 'Coffee and mascarpone cream.']),
  c('c18', 'chocolate', 1800, 1.2, '🍫', ['Какао тирамису', 'Тирамису с какао', 'Cocoa Tiramisu'], ['Какао менен себилген тирамису.', 'Тирамису с какао-присыпкой.', 'Tiramisu dusted with cocoa.']),
  c('c19', 'chocolate', 1900, 1.3, '🌿', ['Тирамису жалбыз менен', 'Тирамису с мятой', 'Tiramisu with Mint'], ['Жалбыз жана какао менен.', 'С мятой и какао.', 'Garnished with mint and cocoa.']),
  c('c20', 'birthday', 1700, 1.6, '🥕', ['Сабиз торту', 'Морковный торт', 'Carrot Cake'], ['Жаңгак жана сыр крем менен.', 'С орехами и сырным кремом.', 'With walnuts and cream cheese frosting.']),
  c('c21', 'birthday', 1800, 1.6, '🥕', ['Сабиз торту крем менен', 'Морковный торт с кремом', 'Creamy Carrot Cake'], ['Дарчын жана жумшак крем.', 'Корица и нежный крем.', 'Cinnamon and soft cream.']),
  c('c22', 'birthday', 1900, 1.7, '🥛', ['Үй сабиз торту', 'Домашний морковный торт', 'Homemade Carrot Cake'], ['Үйдөгүдөй даам, сүт менен жакшы.', 'Домашний вкус, хорош с молоком.', 'Homestyle, great with a glass of milk.']),
  c('c23', 'fruit', 1500, 1.2, '🍋', ['Лимон торту', 'Лимонный торт', 'Lemon Cake'], ['Лимон жана ширелүү бисквит.', 'Лимон и сочный бисквит.', 'Zesty lemon with moist sponge.']),
  c('c24', 'fruit', 1600, 1.3, '🍋', ['Лимон глазурь менен', 'Лимонный торт с глазурью', 'Lemon Drizzle Cake'], ['Лимон глазурь жана кесимдер.', 'Лимонная глазурь и дольки.', 'Lemon icing with fresh slices.']),
  c('c25', 'fruit', 1500, 1.2, '🍵', ['Лимон кекси чай менен', 'Лимонный кекс к чаю', 'Lemon Tea Cake'], ['Порошок кант менен, чайга ылайык.', 'С сахарной пудрой, к чаю.', 'Powdered sugar, perfect with tea.']),
  c('c26', 'chocolate', 2000, 1.8, '🍓', ['Шоколад торту мөмө менен', 'Шоколадный торт с ягодами', 'Chocolate Berry Cake'], ['Кулпунай жана черника менен.', 'С клубникой и голубикой.', 'Topped with strawberries and blueberries.']),
  c('c27', 'chocolate', 1900, 1.6, '🌰', ['Шоколад-жаңгак торту', 'Шоколадно-ореховый торт', 'Chocolate Nut Cake'], ['Жаңгак жана физалис менен.', 'С орехами и физалисом.', 'With nuts and physalis.']),
  c('c28', 'chocolate', 2100, 1.8, '🍫', ['Шоколад жемиш менен', 'Шоколадный с фруктами', 'Chocolate Fruit Cake'], ['Жемиш жана жумшак крем.', 'Фрукты и нежный крем.', 'Fresh fruit and soft cream.']),
  c('c29', 'chocolate', 2300, 2, '🍒', ['Малина шоколад торту', 'Малиновый шоколадный', 'Raspberry Chocolate Cake'], ['Малина жана тыгыз шоколад.', 'Малина и плотный шоколад.', 'Raspberries on rich chocolate.']),
  c('c30', 'chocolate', 800, 0.3, '🌋', ['Шоколад лава', 'Шоколадная лава', 'Chocolate Lava'], ['Ичи жумшак эриген шоколад.', 'С жидкой шоколадной серединой.', 'With a molten chocolate center.']),
  c('c31', 'wedding', 2500, 2, '🤍', ['Ванил торту', 'Ванильный торт', 'Vanilla Cake'], ['Ванил бисквит жана крем.', 'Ванильный бисквит и крем.', 'Vanilla sponge with silky cream.']),
  c('c32', 'birthday', 2000, 1.8, '🎉', ['Конфетти торту', 'Торт с конфетти', 'Sprinkle Cake'], ['Түстүү шоколад чачкан торт.', 'С разноцветной посыпкой.', 'Colorful sprinkles on top.']),
  c('c33', 'cupcake', 1000, 0.6, '🧁', ['Ванил капкейк', 'Ванильные капкейки', 'Vanilla Cupcakes'], ['Ванил крем менен 6 даана.', '6 шт. с ванильным кремом.', '6 pcs with vanilla frosting.']),
  c('c34', 'cupcake', 1100, 0.6, '🧁', ['Шоколад капкейк', 'Шоколадные капкейки', 'Chocolate Cupcakes'], ['Шоколад жана ванил крем.', 'Шоколад и ванильный крем.', 'Chocolate with vanilla frosting.']),
  c('c35', 'cupcake', 1200, 0.5, '🍬', ['Макарон куту', 'Коробка макарон', 'Macaron Gift Box'], ['Белекке даяр куту.', 'Подарочная коробка.', 'A ready-to-gift box.']),
  c('c36', 'cupcake', 1300, 0.5, '🎁', ['Макарон жыйнагы Люкс', 'Макарон Люкс', 'Macaron Deluxe'], ['Түрдүү даам, гүл менен.', 'Ассорти вкусов.', 'Assorted flavors, floral box.']),
  c('c37', 'cupcake', 1100, 0.4, '🍬', ['Түстүү макарон', 'Цветные макарон', 'Colorful Macarons'], ['Жарык түстөгү макарон.', 'Яркие макарон.', 'Bright pastel macarons.']),
  c('c38', 'cupcake', 700, 0.4, '🍩', ['Глазурдуу пончик', 'Глазированные пончики', 'Glazed Donuts'], ['3 даана жумшак пончик.', '3 мягких пончика.', '3 soft glazed donuts.']),
  c('c39', 'cupcake', 800, 0.4, '🍩', ['Түстүү пончик', 'Цветные пончики', 'Sprinkle Donuts'], ['Түстүү чачкы менен.', 'С цветной посыпкой.', 'With colorful sprinkles.']),
  c('c40', 'cupcake', 1500, 0.8, '📦', ['Пончик куту (6)', 'Коробка пончиков (6)', 'Donut Box (6)'], ['6 даана ассорти.', 'Ассорти из 6 штук.', 'Assorted box of 6.'])
]


// Суусундуктар (кофе жана bubble tea). Сүрөтү жок болсо, эмодзи көрүнөт: сүрөттү админ панелден кошо аласыз.
const d = (id, category, price, emoji, n, ds) => c(id, category, price, 0.3, emoji, n, ds)
export const SEED_DRINKS = [
  d('d1', 'coffee', 90, '☕', ['Эспрессо', 'Эспрессо', 'Espresso'], ['Күчтүү жана жыпар жыттуу кофе.', 'Крепкий ароматный кофе.', 'Strong and aromatic shot of coffee.']),
  d('d2', 'coffee', 110, '☕', ['Американо', 'Американо', 'Americano'], ['Эспрессо ысык суу менен.', 'Эспрессо с горячей водой.', 'Espresso with hot water.']),
  d('d3', 'coffee', 140, '☕', ['Капучино', 'Капучино', 'Cappuccino'], ['Эспрессо жана сүт көбүгү.', 'Эспрессо и молочная пенка.', 'Espresso with milk foam.']),
  d('d4', 'coffee', 150, '🥛', ['Латте', 'Латте', 'Latte'], ['Жумшак кофе, сүт менен.', 'Мягкий кофе с молоком.', 'Smooth coffee with steamed milk.']),
  d('d5', 'coffee', 160, '🍫', ['Мокко', 'Мокко', 'Mocha'], ['Кофе, шоколад жана сүт.', 'Кофе, шоколад и молоко.', 'Coffee with chocolate and milk.']),
  d('d6', 'bubble', 180, '🧋', ['Классикалык сүт чай', 'Классический молочный чай', 'Classic Milk Tea'], ['Сүт чай жана тапиока шарлары.', 'Молочный чай с шариками тапиоки.', 'Milk tea with tapioca pearls.']),
  d('d7', 'bubble', 200, '🧋', ['Таро bubble tea', 'Таро bubble tea', 'Taro Bubble Tea'], ['Таро даамы жана тапиока.', 'Вкус таро и тапиока.', 'Creamy taro with tapioca pearls.']),
  d('d8', 'bubble', 210, '🍵', ['Матча bubble tea', 'Матча bubble tea', 'Matcha Bubble Tea'], ['Жапон матча жана сүт.', 'Японская матча с молоком.', 'Japanese matcha with milk.']),
  d('d9', 'bubble', 200, '🥭', ['Манго bubble tea', 'Манго bubble tea', 'Mango Bubble Tea'], ['Манго жана тапиока.', 'Манго и тапиока.', 'Fresh mango with tapioca pearls.']),
  d('d10', 'bubble', 200, '🍓', ['Кулпунай bubble tea', 'Клубничный bubble tea', 'Strawberry Bubble Tea'], ['Кулпунай жана тапиока.', 'Клубника и тапиока.', 'Strawberry with tapioca pearls.'])
]
SEED_CAKES.push(...SEED_DRINKS)

// Pexels (акысыз лицензия)
const P = (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800`
const PEXELS = [6133313, 6363069, 1126359, 6205868, 4722018, 1860209, 31813658, 27305272, 14766327, 2612373,
  5742606, 34952091, 40915800, 40987129, 33898989, 4252560, 14945388, 3913295, 10311447, 36183207,
  4110001, 10891157, 306070, 1546892, 239325, 1346345, 239581, 37220991, 22679361, 34491951]
PEXELS.forEach((pid, i) => { DEMO_IMAGES['c' + (i + 11)] = P(pid) })

// Суусундуктар: Pexels (акысыз лицензия). Калгандарына сүрөттү админ панелден кошосуз.
DEMO_IMAGES.d3 = P(4376213) // капучино
DEMO_IMAGES.d4 = P(4376210) // латте
DEMO_IMAGES.d6 = P(9090072) // bubble tea

SEED_CAKES.forEach((x) => { x.image = DEMO_IMAGES[x.id] || '' })

export const SEED_REVIEWS = [
  { id: 'r1', cakeId: 'c1', userName: 'Айгерим', rating: 5, text: 'Абдан даамдуу!', createdAt: Date.now() - 5 * 86400000 },
  { id: 'r2', cakeId: 'c1', userName: 'Бакыт', rating: 4, text: 'Очень вкусно, но хотелось бы побольше крема.', createdAt: Date.now() - 3 * 86400000 },
  { id: 'r3', cakeId: 'c2', userName: 'Nurzat', rating: 5, text: 'Perfect for my birthday!', createdAt: Date.now() - 2 * 86400000 },
  { id: 'r4', cakeId: 'c3', userName: 'Эльмира', rating: 5, text: 'Үлпөтүбүзгө сонун болду.', createdAt: Date.now() - 9 * 86400000 },
  { id: 'r5', cakeId: 'c9', userName: 'Дастан', rating: 5, text: 'Лучший красный бархат в городе.', createdAt: Date.now() - 1 * 86400000 }
]
