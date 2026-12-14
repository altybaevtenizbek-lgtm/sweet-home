import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import PAGES from './i18n.pages.js'

export const LANGS = ['kg', 'ru', 'en']

const dict = {
  kg: {
    nav_home: 'Башкы бет', nav_catalog: 'Торттор', nav_favorites: 'Тандалмалар',
    nav_login: 'Кирүү', nav_register: 'Катталуу', nav_logout: 'Чыгуу',
    nav_profile: 'Профиль', nav_admin: 'Админ', search_ph: 'Торт издөө...',
    hero_title: 'Ар бир майрамга даамдуу торт',
    hero_text: 'Жаңы бышырылган торттор, табигый ингредиенттер жана сиздин даамыңызга жараша дизайн.',
    hero_btn: 'Торт тандоо',
    promo: 'Бишкек боюнча күн сайын жеткирүү', hero_tag: 'Бишкек · 2026', badge_top: 'Көп сатылган', footer_nav: 'Навигация', footer_hours: 'Күн сайын 9:00–00:00',
    why_title: 'Эмне үчүн биз',
    why1_t: 'Жаңы бышырылган', why1_d: 'Ар бир торт заказ боюнча даярдалат.',
    why2_t: 'Табигый курамы', why2_d: 'Сапаттуу май, шоколад жана мөмө-жемиш.',
    why3_t: 'Жеткирүү', why3_d: 'Шаар боюнча убагында жеткиребиз.',
    popular: 'Популярдуу торттор', view_all: 'Баарын көрүү',
    catalog: 'Торттор каталогу', all: 'Баары',
    cat_birthday: 'Туулган күн', cat_wedding: 'Үлпөт', cat_chocolate: 'Шоколаддуу',
    cat_fruit: 'Мөмө-жемиштүү', cat_cupcake: 'Капкейк жана таттуу',
    cat_coffee: 'Кофе', seed_drinks: 'Кофе кошуу (10 түр)', volume: 'Көлөмү', ml_unit: 'мл',
    sort: 'Иргөө', sort_new: 'Жаңылары', sort_price_asc: 'Арзандан кымбатка',
    sort_price_desc: 'Кымбаттан арзанга', sort_rating: 'Рейтинг боюнча',
    max_price: 'Максималдуу баа', found: 'Табылды', nothing: 'Эч нерсе табылган жок',
    prev: 'Мурунку', next: 'Кийинки', add_cart: 'Корзинага', in_cart: 'Корзинада',
    som: 'сом', weight: 'Салмагы', rating: 'Рейтинг', reviews: 'Пикирлер',
    no_reviews: 'Азырынча пикир жок', write_review: 'Пикир жазуу',
    your_rating: 'Сиздин баа', your_comment: 'Пикириңиз', send: 'Жөнөтүү',
    login_to_review: 'Пикир жазуу үчүн аккаунтка кириңиз',
    cart: 'Корзина', cart_empty: 'Корзина бош', total: 'Жыйынтык',
    checkout_btn: 'Заказ берүү', qty: 'Саны', remove: 'Өчүрүү',
    order_title: 'Заказды расмийлештирүү', name: 'Аты-жөнү', phone: 'Телефон',
    type: 'Алуу ыкмасы', type_delivery: 'Жеткирүү', type_pickup: 'Өзүм алып кетем',
    type_booking: 'Алдын ала брондоо', date: 'Дата', address: 'Дарек',
    comment: 'Комментарий', place_order: 'Заказды жөнөтүү',
    order_ok: 'Заказ кабыл алынды!', order_ok_text: 'Жакында сиз менен байланышабыз.',
    email: 'Email', password: 'Сырсөз', login_title: 'Аккаунтка кирүү',
    register_title: 'Катталуу', no_account: 'Аккаунт жокпу?', have_account: 'Аккаунт барбы?',
    wrong_creds: 'Email же сырсөз туура эмес', email_taken: 'Бул email мурун катталган',
    password_short: 'Сырсөз кеминде 6 символ болушу керек',
    required: 'Бардык талааларды толтуруңуз',
    my_orders: 'Менин заказдарым', no_orders: 'Заказ жок',
    status_new: 'Жаңы', status_progress: 'Даярдалууда', status_done: 'Аткарылды', status_cancel: 'Жокко чыгарылды',
    admin_title: 'Админ панель', tab_cakes: 'Торттор', tab_orders: 'Заказдар',
    add_cake: 'Торт кошуу', edit: 'Өзгөртүү', delete: 'Өчүрүү', save: 'Сактоо', cancel: 'Жабуу',
    confirm_delete: 'Чын эле өчүрөсүзбү?', image_url: 'Сүрөттүн шилтемеси (милдеттүү эмес)',
    price: 'Баасы', category: 'Категория', title_field: 'Аталышы', desc_field: 'Сүрөттөмө',
    fav_empty: 'Тандалмалар бош', footer_text: 'Даамдуу тортторду сүйүү менен бышырабыз.',
    contact: 'Байланыш', back: 'Артка', not_found: 'Бет табылган жок',
    go_home: 'Башкы бетке', loading: 'Жүктөлүүдө...', added: 'Корзинага кошулду',
    google_login: 'Google менен кирүү', seed_demo: 'Демо тортторду жүктөө',
    refresh_photos: '🖼 Демо сүрөттөрдү коюу', tab_stats: 'Статистика', st_orders: 'Заказдар', st_revenue: 'Киреше', st_avg: 'Орточо чек', st_by_status: 'Статус боюнча', st_top: 'Эң көп сатылган', st_by_day: 'Күн боюнча киреше', upload_photo: '📷 Сүрөт жүктөө', uploading: 'Жүктөлүүдө...', upload_error: 'Сүрөт жүктөлгөн жок',
    theme: 'Тема', kg_unit: 'кг'
  },
  ru: {
    nav_home: 'Главная', nav_catalog: 'Торты', nav_favorites: 'Избранное',
    nav_login: 'Войти', nav_register: 'Регистрация', nav_logout: 'Выйти',
    nav_profile: 'Профиль', nav_admin: 'Админ', search_ph: 'Поиск торта...',
    hero_title: 'Вкусный торт на каждый праздник',
    hero_text: 'Свежая выпечка, натуральные ингредиенты и дизайн под ваш вкус.',
    hero_btn: 'Выбрать торт',
    promo: 'Доставка по Бишкеку каждый день', hero_tag: 'Бишкек · 2026', badge_top: 'Хит продаж', footer_nav: 'Навигация', footer_hours: 'Ежедневно 9:00–00:00',
    why_title: 'Почему мы',
    why1_t: 'Свежая выпечка', why1_d: 'Каждый торт готовится под заказ.',
    why2_t: 'Натуральный состав', why2_d: 'Качественное масло, шоколад и фрукты.',
    why3_t: 'Доставка', why3_d: 'Доставим по городу вовремя.',
    popular: 'Популярные торты', view_all: 'Смотреть все',
    catalog: 'Каталог тортов', all: 'Все',
    cat_birthday: 'День рождения', cat_wedding: 'Свадебные', cat_chocolate: 'Шоколадные',
    cat_fruit: 'Фруктовые', cat_cupcake: 'Капкейки и сладости',
    cat_coffee: 'Кофе', seed_drinks: 'Добавить кофе (10 видов)', volume: 'Объём', ml_unit: 'мл',
    sort: 'Сортировка', sort_new: 'Новинки', sort_price_asc: 'Сначала дешёвые',
    sort_price_desc: 'Сначала дорогие', sort_rating: 'По рейтингу',
    max_price: 'Максимальная цена', found: 'Найдено', nothing: 'Ничего не найдено',
    prev: 'Назад', next: 'Вперёд', add_cart: 'В корзину', in_cart: 'В корзине',
    som: 'сом', weight: 'Вес', rating: 'Рейтинг', reviews: 'Отзывы',
    no_reviews: 'Пока нет отзывов', write_review: 'Написать отзыв',
    your_rating: 'Ваша оценка', your_comment: 'Ваш отзыв', send: 'Отправить',
    login_to_review: 'Войдите, чтобы оставить отзыв',
    cart: 'Корзина', cart_empty: 'Корзина пуста', total: 'Итого',
    checkout_btn: 'Оформить заказ', qty: 'Кол-во', remove: 'Удалить',
    order_title: 'Оформление заказа', name: 'Имя', phone: 'Телефон',
    type: 'Способ получения', type_delivery: 'Доставка', type_pickup: 'Самовывоз',
    type_booking: 'Предзаказ (бронь)', date: 'Дата', address: 'Адрес',
    comment: 'Комментарий', place_order: 'Отправить заказ',
    order_ok: 'Заказ принят!', order_ok_text: 'Мы скоро свяжемся с вами.',
    email: 'Email', password: 'Пароль', login_title: 'Вход в аккаунт',
    register_title: 'Регистрация', no_account: 'Нет аккаунта?', have_account: 'Уже есть аккаунт?',
    wrong_creds: 'Неверный email или пароль', email_taken: 'Этот email уже зарегистрирован',
    password_short: 'Пароль — минимум 6 символов',
    required: 'Заполните все поля',
    my_orders: 'Мои заказы', no_orders: 'Заказов нет',
    status_new: 'Новый', status_progress: 'Готовится', status_done: 'Выполнен', status_cancel: 'Отменён',
    admin_title: 'Админ-панель', tab_cakes: 'Торты', tab_orders: 'Заказы',
    add_cake: 'Добавить торт', edit: 'Изменить', delete: 'Удалить', save: 'Сохранить', cancel: 'Закрыть',
    confirm_delete: 'Точно удалить?', image_url: 'Ссылка на фото (необязательно)',
    price: 'Цена', category: 'Категория', title_field: 'Название', desc_field: 'Описание',
    fav_empty: 'В избранном пусто', footer_text: 'Печём вкусные торты с любовью.',
    contact: 'Контакты', back: 'Назад', not_found: 'Страница не найдена',
    go_home: 'На главную', loading: 'Загрузка...', added: 'Добавлено в корзину',
    google_login: 'Войти через Google', seed_demo: 'Загрузить демо-торты',
    refresh_photos: '🖼 Поставить демо-фото', tab_stats: 'Статистика', st_orders: 'Заказы', st_revenue: 'Выручка', st_avg: 'Средний чек', st_by_status: 'По статусам', st_top: 'Самые продаваемые', st_by_day: 'Выручка по дням', upload_photo: '📷 Загрузить фото', uploading: 'Загрузка...', upload_error: 'Не удалось загрузить фото',
    theme: 'Тема', kg_unit: 'кг'
  },
  en: {
    nav_home: 'Home', nav_catalog: 'Cakes', nav_favorites: 'Favorites',
    nav_login: 'Log in', nav_register: 'Sign up', nav_logout: 'Log out',
    nav_profile: 'Profile', nav_admin: 'Admin', search_ph: 'Search cakes...',
    hero_title: 'A delicious cake for every celebration',
    hero_text: 'Freshly baked cakes, natural ingredients and a design made to your taste.',
    hero_btn: 'Choose a cake',
    promo: 'Daily delivery across Bishkek', hero_tag: 'Bishkek · 2026', badge_top: 'Bestseller', footer_nav: 'Menu', footer_hours: 'Daily 9:00–00:00',
    why_title: 'Why choose us',
    why1_t: 'Freshly baked', why1_d: 'Every cake is made to order.',
    why2_t: 'Natural ingredients', why2_d: 'Quality butter, chocolate and fruit.',
    why3_t: 'Delivery', why3_d: 'We deliver across the city on time.',
    popular: 'Popular cakes', view_all: 'View all',
    catalog: 'Cake catalog', all: 'All',
    cat_birthday: 'Birthday', cat_wedding: 'Wedding', cat_chocolate: 'Chocolate',
    cat_fruit: 'Fruit', cat_cupcake: 'Cupcakes & sweets',
    cat_coffee: 'Coffee', seed_drinks: 'Add coffee (10 kinds)', volume: 'Volume', ml_unit: 'ml',
    sort: 'Sort', sort_new: 'Newest', sort_price_asc: 'Price: low to high',
    sort_price_desc: 'Price: high to low', sort_rating: 'Top rated',
    max_price: 'Max price', found: 'Found', nothing: 'Nothing found',
    prev: 'Prev', next: 'Next', add_cart: 'Add to cart', in_cart: 'In cart',
    som: 'KGS', weight: 'Weight', rating: 'Rating', reviews: 'Reviews',
    no_reviews: 'No reviews yet', write_review: 'Write a review',
    your_rating: 'Your rating', your_comment: 'Your review', send: 'Submit',
    login_to_review: 'Log in to leave a review',
    cart: 'Cart', cart_empty: 'Your cart is empty', total: 'Total',
    checkout_btn: 'Checkout', qty: 'Qty', remove: 'Remove',
    order_title: 'Place your order', name: 'Full name', phone: 'Phone',
    type: 'Receiving method', type_delivery: 'Delivery', type_pickup: 'Pickup',
    type_booking: 'Pre-order (booking)', date: 'Date', address: 'Address',
    comment: 'Comment', place_order: 'Submit order',
    order_ok: 'Order received!', order_ok_text: 'We will contact you soon.',
    email: 'Email', password: 'Password', login_title: 'Log in',
    register_title: 'Sign up', no_account: 'No account?', have_account: 'Have an account?',
    wrong_creds: 'Wrong email or password', email_taken: 'This email is already registered',
    password_short: 'Password must be at least 6 characters',
    required: 'Please fill in all fields',
    my_orders: 'My orders', no_orders: 'No orders yet',
    status_new: 'New', status_progress: 'In progress', status_done: 'Done', status_cancel: 'Cancelled',
    admin_title: 'Admin panel', tab_cakes: 'Cakes', tab_orders: 'Orders',
    add_cake: 'Add cake', edit: 'Edit', delete: 'Delete', save: 'Save', cancel: 'Close',
    confirm_delete: 'Delete for real?', image_url: 'Image URL (optional)',
    price: 'Price', category: 'Category', title_field: 'Title', desc_field: 'Description',
    fav_empty: 'No favorites yet', footer_text: 'We bake delicious cakes with love.',
    contact: 'Contact', back: 'Back', not_found: 'Page not found',
    go_home: 'Go home', loading: 'Loading...', added: 'Added to cart',
    google_login: 'Continue with Google', seed_demo: 'Load demo cakes',
    refresh_photos: '🖼 Add demo photos', tab_stats: 'Statistics', st_orders: 'Orders', st_revenue: 'Revenue', st_avg: 'Average order', st_by_status: 'By status', st_top: 'Best sellers', st_by_day: 'Revenue by day', upload_photo: '📷 Upload photo', uploading: 'Uploading...', upload_error: 'Photo upload failed',
    theme: 'Theme', kg_unit: 'kg'
  }
}

for (const l of LANGS) Object.assign(dict[l], PAGES[l])

const LangCtx = createContext(null)

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const s = localStorage.getItem('sh_lang')
      return LANGS.includes(s) ? s : 'kg'
    } catch {
      return 'kg'
    }
  })

  useEffect(() => {
    try { localStorage.setItem('sh_lang', lang) } catch {}
    document.documentElement.lang = lang === 'kg' ? 'ky' : lang
  }, [lang])

  const t = useCallback((key) => dict[lang][key] ?? dict.ru[key] ?? key, [lang])
  // Көп тилдүү талаа: { kg, ru, en } объектисинен тандалган тилди алат
  const loc = useCallback((obj) => (obj ? obj[lang] || obj.ru || obj.en || obj.kg || '' : ''), [lang])

  return <LangCtx.Provider value={{ lang, setLang, t, loc }}>{children}</LangCtx.Provider>
}

export const useLang = () => useContext(LangCtx)
