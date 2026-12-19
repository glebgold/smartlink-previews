/* Цветочник: данные страницы.
   Цены и наличие на сегодня можно вести в Google Таблице (см. README.md, поле stock.csvUrl).
   Если таблица не подключена или не ответила, берутся цены отсюда. */
window.SHOP = {
  name: 'Цветочник',
  address: 'ул. Генерала Челнокова, 39Б',
  place: 'Торговые ряды',
  city: 'Калининград',
  hours: { open: '09:00', close: '21:00', text: 'Каждый день с 9 до 21' },
  timezone: 'Europe/Kaliningrad',
  phone: { text: '+7 909 781-41-57', href: 'tel:+79097814157' },
  links: {
    site: 'https://cvetochnik39.ru',
    route: 'https://yandex.ru/maps/org/tsvetochnik/37354950768/',
    telegram: 'https://t.me/cvetochnik39',
    max: 'https://max.ru/join/elHmK9eRN8M3QXZ8CuxlsQCS0oKUpBdVukLnKzkuYqE',
    whatsapp: 'https://wa.me/79097814157'
  },
  /* куда уходит отзыв с оценкой ниже пяти */
  manager: { whatsapp: '79097814157', telegram: 'cvetochnik39' },
  reviews: [
    { name: 'Яндекс Карты', value: '5,0', href: 'https://yandex.ru/maps/org/tsvetochnik/37354950768/reviews/?add-review=true' },
    { name: '2ГИС', value: '5,0', href: 'https://2gis.ru/kaliningrad/firm/70000001117185684/tab/reviews' }
  ],
  facts: [
    'Цветы из Эквадора и Голландии, только проверенные поставщики',
    'Доставка по Калининграду в день заказа, 350 ₽, можно анонимно',
    'Оплата наличными или картой'
  ],

  /* наличие: ссылка на таблицу в формате CSV (Файл, Поделиться, Опубликовать в интернете, CSV) */
  stock: { csvUrl: '', updated: '19 декабря' },

  /* цветы поштучно. cm: диаметр головки для расчёта объёма.
     forms: одна, две, пять (для подписи состава). price: цена за ветку, null = цену называет флорист. */
  flowers: [
    { id: 'rose-white', group: 'Розы', name: 'Белая роза', forms: ['белая роза', 'белые розы', 'белых роз'], acc: 'белую розу', type: 'rose', pal: 'rose-white', cm: 6.5, price: 140, price60: 160, care: 'rose' },
    { id: 'rose-pink', group: 'Розы', name: 'Розовая роза', forms: ['розовая роза', 'розовые розы', 'розовых роз'], acc: 'розовую розу', type: 'rose', pal: 'rose-coral', cm: 6.5, price: 140, price60: 160, care: 'rose' },
    { id: 'rose-red', group: 'Розы', name: 'Красная роза', forms: ['красная роза', 'красные розы', 'красных роз'], acc: 'красную розу', type: 'rose', pal: 'rose-red', cm: 6.5, price: 140, price60: 160, care: 'rose', tag: 'Хит' },
    { id: 'peony-blush', group: 'Розы', name: 'Пионовидная роза, нежная', forms: ['нежная пионовидная роза', 'нежные пионовидные розы', 'нежных пионовидных роз'], acc: 'нежную пионовидную розу', type: 'peony', pal: 'peony-blush', cm: 8, price: 180, care: 'peony' },
    { id: 'peony-fuchsia', group: 'Розы', name: 'Пионовидная роза, яркая', forms: ['яркая пионовидная роза', 'яркие пионовидные розы', 'ярких пионовидных роз'], acc: 'яркую пионовидную розу', type: 'peony', pal: 'peony-fuchsia', cm: 8, price: 180, care: 'peony' },
    { id: 'reflex-white', group: 'Розы', name: 'Вывернутая роза, белая', forms: ['белая вывернутая роза', 'белые вывернутые розы', 'белых вывернутых роз'], acc: 'белую вывернутую розу', type: 'reflex', pal: 'reflex-white', cm: 9.5, price: 180, care: 'reflex', tag: 'Вау-эффект' },
    { id: 'reflex-pink', group: 'Розы', name: 'Вывернутая роза, розовая', forms: ['розовая вывернутая роза', 'розовые вывернутые розы', 'розовых вывернутых роз'], acc: 'розовую вывернутую розу', type: 'reflex', pal: 'reflex-pink', cm: 9.5, price: 180, care: 'reflex' },
    { id: 'french-red', group: 'Розы', name: 'Французская роза', forms: ['французская роза', 'французские розы', 'французских роз'], acc: 'французскую розу', type: 'french', pal: 'french-red', cm: 9, price: 180, care: 'rose' },
    { id: 'carnation', group: 'Другие цветы', name: 'Гвоздика', forms: ['гвоздика', 'гвоздики', 'гвоздик'], acc: 'гвоздику', type: 'carnation', pal: 'carnation', cm: 6.5, price: 140, care: 'carnation' },
    { id: 'sprayrose', group: 'Другие цветы', name: 'Кустовая роза', forms: ['кустовая роза', 'кустовые розы', 'кустовых роз'], acc: 'кустовую розу', type: 'sprayrose', pal: 'sprayrose', cm: 11, price: 150, care: 'spray' },
    { id: 'spraychrys', group: 'Другие цветы', name: 'Кустовая хризантема', forms: ['кустовая хризантема', 'кустовые хризантемы', 'кустовых хризантем'], acc: 'кустовую хризантему', type: 'spraychrys', pal: 'spraychrys', cm: 13, price: 250, care: 'chrys' },
    { id: 'hydrangea', group: 'Другие цветы', name: 'Гортензия', forms: ['гортензия', 'гортензии', 'гортензий'], acc: 'гортензию', type: 'hydrangea', pal: 'hydrangea', cm: 17, price: 490, care: 'hydrangea' },
    { id: 'spider', group: 'Другие цветы', name: 'Вишнёвая хризантема', forms: ['вишнёвая хризантема', 'вишнёвые хризантемы', 'вишнёвых хризантем'], acc: 'вишнёвую хризантему', type: 'spider', pal: 'spider', cm: 13, price: 490, care: 'chrys', tag: 'Сезон' },
    { id: 'eustoma', group: 'Для дуо', name: 'Эустома', forms: ['эустома', 'эустомы', 'эустом'], acc: 'эустому', type: 'eustoma', pal: 'eustoma', cm: 9, price: null, care: 'eustoma' },
    { id: 'oxy', group: 'Для дуо', name: 'Оксипеталум', forms: ['ветка оксипеталума', 'ветки оксипеталума', 'веток оксипеталума'], acc: 'ветку оксипеталума', type: 'oxy', pal: 'oxy', cm: 7, price: null, accent: true, care: 'oxy' },
    { id: 'berries', group: 'Для дуо', name: 'Симфорикарпус', forms: ['ветка симфорикарпуса', 'ветки симфорикарпуса', 'веток симфорикарпуса'], acc: 'ветку симфорикарпуса', type: 'berries', pal: 'berries', cm: 7, price: null, accent: true, care: 'berries' }
  ],

  /* упаковка и лента: цены не опубликованы, флорист посчитает на кассе */
  wraps: [
    { id: 'film', name: 'Плёнка', price: null },
    { id: 'blush', name: 'Пудровая бумага', price: null },
    { id: 'kraft', name: 'Крафт', price: null },
    { id: 'graphite', name: 'Графит', price: null },
    { id: 'none', name: 'Без упаковки', price: 0 }
  ],
  ribbons: [
    { id: 'blush', name: 'Пудровая', color: '#e7b3bc' },
    { id: 'white', name: 'Белая', color: '#f1eeea' },
    { id: 'wine', name: 'Бордовая', color: '#7a1529' },
    { id: 'sage', name: 'Шалфей', color: '#a3b49a' }
  ],

  /* дуо-букеты из каталога магазина. Состав примерный, флорист подстроит. */
  ideas: [
    { name: 'Вишнёвые хризантемы и гортензия', parts: { spider: 3, hydrangea: 2 }, wrap: 'graphite', ribbon: 'blush' },
    { name: 'Пионовидные розы и оксипеталум', parts: { 'peony-blush': 11, oxy: 4 }, wrap: 'film', ribbon: 'white' },
    { name: 'Эустома и вывернутые розы', parts: { 'reflex-white': 7, eustoma: 6 }, wrap: 'film', ribbon: 'sage' },
    { name: 'Кустовые розы и кустовые хризантемы', parts: { sprayrose: 5, spraychrys: 4 }, wrap: 'kraft', ribbon: 'white' },
    { name: 'Пионовидные и кустовые розы', parts: { 'peony-blush': 9, sprayrose: 6 }, wrap: 'blush', ribbon: 'white' },
    { name: 'Гортензии и кустовые розы', parts: { hydrangea: 2, sprayrose: 7 }, wrap: 'blush', ribbon: 'blush' },
    { name: 'Кустовые розы и гвоздики', parts: { sprayrose: 15, carnation: 14 }, wrap: 'film', ribbon: 'blush' },
    { name: 'Вывернутые розы и гвоздики', parts: { 'reflex-pink': 9, carnation: 10 }, wrap: 'kraft', ribbon: 'blush', note: 'на сайте в корзине' },
    { name: 'Розовые гортензии и кустовые розы', parts: { hydrangea: 4, sprayrose: 9 }, wrap: 'film', ribbon: 'blush' },
    { name: 'Микс пионовидных роз и симфорикарпус', parts: { 'peony-blush': 7, 'peony-fuchsia': 6, berries: 4 }, wrap: 'film', ribbon: 'white' },
    { name: 'Кустовые розы и гвоздики в розовом', parts: { sprayrose: 9, carnation: 8 }, wrap: 'blush', ribbon: 'white' },
    { name: 'Микс пионовидных роз и гортензии', parts: { 'peony-blush': 5, 'peony-fuchsia': 4, hydrangea: 2 }, wrap: 'film', ribbon: 'blush' }
  ],

  /* подбор под бюджет: доли бюджета по цветам, при нехватке берётся замена */
  budget: {
    presets: [2000, 3000, 5000, 8000],
    recipes: [
      { name: 'Моно из роз', parts: [{ id: 'rose-red', share: 1, alt: ['rose-pink', 'rose-white'] }], wrap: 'film', ribbon: 'wine' },
      { name: 'Дуо с гортензией', parts: [{ id: 'hydrangea', share: 0.45, alt: [] }, { id: 'sprayrose', share: 0.55, alt: ['carnation'] }], wrap: 'blush', ribbon: 'white' },
      { name: 'Пышный и стойкий', parts: [{ id: 'spraychrys', share: 0.5, alt: ['carnation'] }, { id: 'carnation', share: 0.5, alt: ['sprayrose'] }], wrap: 'kraft', ribbon: 'blush' }
    ]
  },

  /* тексты для открытки */
  wishes: [
    { occasion: 'Новый год', texts: ['С Новым годом! Пусть он принесёт много поводов для радости.', 'Тепла, уюта и маленьких чудес в новом году.', 'Пусть всё задуманное сбудется в новом году.'] },
    { occasion: 'День рождения', texts: ['С днём рождения! Пусть этот год будет таким же красивым, как эти цветы.', 'Счастья, тепла и поводов улыбаться каждый день.', 'Пусть сбывается задуманное, а рядом будут любимые люди.'] },
    { occasion: 'Любимым', texts: ['С тобой каждый день светлее. Люблю тебя.', 'Просто так, потому что ты у меня есть.', 'Каждый цветок здесь за одну из причин, почему я тебя люблю.'] },
    { occasion: 'Маме', texts: ['Мама, спасибо за твою заботу и тепло. Люблю тебя.', 'Самой родной и самой любимой.', 'Спасибо, что ты всегда рядом.'] },
    { occasion: 'Спасибо', texts: ['Спасибо за всё, что вы для меня сделали.', 'С благодарностью и уважением.', 'Маленькое спасибо за вашу большую помощь.'] },
    { occasion: 'Поздравляю', texts: ['Поздравляю! Вы это заслужили.', 'С праздником! Успехов и вдохновения.', 'Пусть этот день запомнится только хорошим.'] },
    { occasion: 'Мир', texts: ['Мне жаль, что так вышло. Давай помиримся?', 'Прости меня. Ты мне очень дорог(а).', 'Давай начнём этот день заново.'] },
    { occasion: 'Просто так', texts: ['Просто чтобы порадовать тебя.', 'Хорошего дня!', 'Без повода, от всего сердца.'] }
  ],

  /* уход: сколько дней простоит и что делать дома */
  care: {
    rose:      { name: 'Розы', days: [7, 10], tips: ['Подрезайте стебли наискось на 2–3 см острым ножом раз в 1–2 дня.'] },
    peony:     { name: 'Пионовидные розы', days: [5, 7], tips: ['Пионовидные розы раскрываются в вазе, на второй день букет станет пышнее.'] },
    reflex:    { name: 'Вывернутые розы', days: [5, 7], tips: ['Вывернутые лепестки нежные: не ставьте букет под прямое солнце и не трогайте лепестки.'] },
    carnation: { name: 'Гвоздики', days: [10, 14], tips: ['Гвоздику подрезайте между узлами на стебле, так она лучше пьёт.'] },
    spray:     { name: 'Кустовые розы', days: [7, 10], tips: ['Бутоны кустовых роз раскроются через пару дней.'] },
    chrys:     { name: 'Хризантемы', days: [14, 21], tips: ['Хризантемы самые стойкие: им хватит прохладной воды и подрезки раз в 2–3 дня.'] },
    hydrangea: { name: 'Гортензии', days: [5, 7], tips: ['Гортензия пьёт много воды: держите вазу полной.', 'Если шапка поникла, опустите её целиком в прохладную воду на 1–2 часа, она оживёт.'] },
    eustoma:   { name: 'Эустома', days: [7, 12], tips: ['Бутоны эустомы раскрываются в вазе по очереди.'] },
    oxy:       { name: 'Оксипеталум', days: [7, 10], tips: ['Срез оксипеталума выделяет сок: промойте его тёплой водой, прежде чем ставить в вазу.'] },
    berries:   { name: 'Симфорикарпус', days: [10, 14], tips: [] },
    common: ['Уберите листья, которые окажутся в воде.', 'Меняйте воду каждый день или через день.', 'Держите букет подальше от батарей, сквозняка и фруктов.']
  },

  madeBy: { name: 'SmartLink', href: 'https://smartlink.su' }
};
