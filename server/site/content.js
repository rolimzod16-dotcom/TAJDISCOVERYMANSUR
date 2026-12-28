/** Interface copy and page content. Order of values is always [en, ru, tg]. */
const LANGS = ['en', 'ru', 'tg'];

const UI = {
  skip: ['Skip to content', 'К содержанию', 'Ба мундариҷа'],
  tours: ['Tours', 'Туры', 'Турҳо'],
  services: ['Services', 'Услуги', 'Хизматҳо'],
  faq: ['FAQ', 'Вопросы', 'Саволҳо'],
  about: ['About', 'О нас', 'Дар бораи мо'],
  contact: ['Contact', 'Контакты', 'Тамос'],
  menu: ['Menu', 'Меню', 'Меню'],
  language: ['Language', 'Язык', 'Забон'],
  home: ['Home', 'Главная', 'Саҳифаи асосӣ'],
  getQuote: ['Get a price', 'Узнать цену', 'Нархро пурсед'],
  whatsapp: ['Ask on WhatsApp', 'Спросить в WhatsApp', 'Дар WhatsApp пурсед'],
  heroTitle: ['See the Pamirs with people who live here', 'Памир с теми, кто здесь живёт', 'Помир бо онҳое, ки ин ҷо зиндагӣ мекунанд'],
  heroText: [
    'Private and small-group tours of Tajikistan: the Pamir Highway, Wakhan, Lake Sarez and the Fann Mountains. We plan the route, the car, the guide and the nights.',
    'Частные туры и небольшие группы по Таджикистану: Памирский тракт, Вахан, озеро Сарез и Фанские горы. Маршрут, машину, гида и ночлег берём на себя.',
    'Турҳои хусусӣ ва гурӯҳҳои хурд дар Тоҷикистон: Шоҳроҳи Помир, Вахон, кӯли Сарез ва кӯҳҳои Фон. Масир, мошин, роҳбалад ва ҷойи хобро мо ташкил мекунем.',
  ],
  heroCaption: ['Lake Sarez, Pamirs', 'Озеро Сарез, Памир', 'Кӯли Сарез, Помир'],
  findTitle: ['How long do you have?', 'Сколько у вас дней?', 'Чанд рӯз вақт доред?'],
  short: ['Up to 7 days', 'До 7 дней', 'То 7 рӯз'],
  mid: ['8 to 10 days', '8–10 дней', '8–10 рӯз'],
  long: ['11 days or more', '11 дней и больше', '11 рӯз ва зиёд'],
  allTours: ['All tours', 'Все туры', 'Ҳамаи турҳо'],
  popular: ['Choose your route', 'Выберите маршрут', 'Масири худро интихоб кунед'],
  popularText: [
    'Every route can be shortened, extended or changed to fit your dates.',
    'Любой маршрут можно сократить, продлить или изменить под ваши даты.',
    'Ҳар масирро мувофиқи вақти шумо кӯтоҳ, дароз ё тағйир додан мумкин аст.',
  ],
  viewTour: ['View tour', 'Смотреть тур', 'Дидани тур'],
  days: ['days', 'дн.', 'рӯз'],
  upTo: ['Up to {n} people', 'До {n} человек', 'То {n} нафар'],
  Easy: ['Easy', 'Лёгкий', 'Осон'],
  Moderate: ['Moderate', 'Средняя сложность', 'Миёна'],
  Challenging: ['Challenging', 'Сложный', 'Душвор'],
  Hard: ['Hard', 'Сложный', 'Душвор'],
  profileTitle: ['Osh to Dushanbe, by altitude', 'Ош — Душанбе по высоте', 'Ош — Душанбе аз рӯи баландӣ'],
  profileText: [
    'The Pamir Highway climbs to 4,655 m at Ak-Baital Pass. On our 10-day route you cross it on day 4, and we can add nights to gain height more slowly.',
    'Памирский тракт поднимается до 4655 м на перевале Ак-Байтал. На 10-дневном маршруте вы проезжаете его на 4-й день. Можно добавить ночёвки, чтобы набирать высоту медленнее.',
    'Шоҳроҳи Помир дар ағбаи Оқбайтал то 4655 м мебарояд. Дар масири 10-рӯза шумо рӯзи 4-ум аз он мегузаред. Барои оҳистатар баромадан шабҳои иловагӣ гузоштан мумкин аст.',
  ],
  profileNote: ['Altitudes are approximate, in metres.', 'Высоты приблизительные, в метрах.', 'Баландиҳо тахминӣ, бо метр.'],
  profileLink: ['See the 10-day route', 'Открыть маршрут на 10 дней', 'Дидани масири 10-рӯза'],
  stepsTitle: ['From first message to the road', 'От первого сообщения до дороги', 'Аз паёми аввал то роҳ'],
  steps: [
    [['Tell us your dates', 'Send a request or a WhatsApp message. No payment is needed.'], ['Напишите даты', 'Оставьте заявку или напишите в WhatsApp. Платить на этом шаге не нужно.'], ['Санаҳоро нависед', 'Дархост ё паём дар WhatsApp фиристед. Дар ин марҳила пардохт лозим нест.']],
    [['Get a route and a price', 'We reply within 24 hours with a day plan and the cost for your group.'], ['Получите маршрут и цену', 'Ответим в течение 24 часов: план по дням и стоимость для вашей группы.'], ['Масир ва нархро гиред', 'Дар давоми 24 соат нақшаи рӯзҳо ва нархро барои гурӯҳи шумо мефиристем.']],
    [['We prepare the trip', 'We help with permits and arrange the car, guide and places to stay.'], ['Готовим поездку', 'Помогаем с пропусками, организуем машину, гида и ночлег.'], ['Сафарро омода мекунем', 'Дар гирифтани иҷозатномаҳо кӯмак мекунем, мошин, роҳбалад ва ҷойи хобро ташкил мекунем.']],
  ],
  servicesTitle: ['Need only one part of the trip?', 'Нужна только часть поездки?', 'Танҳо як қисми сафар лозим аст?'],
  faqTitle: ['Questions before you go', 'Вопросы перед поездкой', 'Саволҳо пеш аз сафар'],
  allFaq: ['All questions', 'Все вопросы', 'Ҳамаи саволҳо'],
  reviewsTitle: ['What travellers say', 'Отзывы путешественников', 'Фикри сайёҳон'],
  formTitle: ['Get a route and a price', 'Получите маршрут и цену', 'Масир ва нархро гиред'],
  formText: ['Free and without obligation. We reply within 24 hours.', 'Бесплатно и ни к чему не обязывает. Ответим в течение 24 часов.', 'Ройгон ва бе ягон ӯҳдадорӣ. Дар давоми 24 соат ҷавоб медиҳем.'],
  fTour: ['Tour', 'Тур', 'Тур'],
  fUnsure: ['Help me choose', 'Помогите выбрать', 'Дар интихоб кӯмак кунед'],
  fName: ['Your name', 'Ваше имя', 'Номи шумо'],
  fContact: ['WhatsApp number or email', 'Номер WhatsApp или почта', 'Рақами WhatsApp ё почта'],
  fContactHint: ['Include the country code, for example +44', 'Номер с кодом страны, например +7', 'Рақам бо рамзи кишвар, масалан +992'],
  fWhen: ['When', 'Когда', 'Кай'],
  fFlexible: ['Not decided yet', 'Пока не решили', 'Ҳоло маълум нест'],
  fPeople: ['Travellers', 'Человек', 'Нафар'],
  fMessage: ['Anything we should know? (optional)', 'Пожелания (необязательно)', 'Хоҳишҳо (ҳатмӣ нест)'],
  fSend: ['Send request', 'Отправить заявку', 'Фиристодани дархост'],
  fSending: ['Sending…', 'Отправляем…', 'Фиристода истодаем…'],
  fPrivacy: ['We use your contact only to answer this request.', 'Контакт нужен только для ответа на эту заявку.', 'Тамоси шумо танҳо барои ҷавоб ба ин дархост лозим аст.'],
  fErrName: ['Enter your name.', 'Укажите имя.', 'Номатонро нависед.'],
  fErrContact: ['Enter a phone number with country code or an email.', 'Укажите телефон с кодом страны или почту.', 'Рақами телефон бо рамзи кишвар ё почтаро нависед.'],
  fErrSend: ['The request was not sent. Try again or write to us on WhatsApp.', 'Заявка не отправилась. Попробуйте ещё раз или напишите в WhatsApp.', 'Дархост фиристода нашуд. Боз кӯшиш кунед ё дар WhatsApp нависед.'],
  thanksTitle: ['Request sent', 'Заявка отправлена', 'Дархост фиристода шуд'],
  thanksText: ['We will reply within 24 hours. If it is urgent, message us on WhatsApp.', 'Ответим в течение 24 часов. Если срочно, напишите в WhatsApp.', 'Дар давоми 24 соат ҷавоб медиҳем. Агар таъҷилӣ бошад, дар WhatsApp нависед.'],
  toursTitle: ['Tours in Tajikistan and Central Asia', 'Туры по Таджикистану и Центральной Азии', 'Турҳо дар Тоҷикистон ва Осиёи Марказӣ'],
  toursText: ['Pamir Highway, Wakhan, Lake Sarez, Fann Mountains and Silk Road cities. Filter by length or country.', 'Памирский тракт, Вахан, Сарез, Фанские горы и города Шёлкового пути. Выберите длительность или страну.', 'Шоҳроҳи Помир, Вахон, Сарез, кӯҳҳои Фон ва шаҳрҳои Роҳи Абрешим. Давомнокӣ ё кишварро интихоб кунед.'],
  length: ['Length', 'Длительность', 'Давомнокӣ'],
  country: ['Country', 'Страна', 'Кишвар'],
  any: ['Any', 'Любая', 'Ҳама'],
  noTours: ['No tours match this choice.', 'По этому выбору туров нет.', 'Аз рӯи ин интихоб тур нест.'],
  reset: ['Show all tours', 'Показать все туры', 'Нишон додани ҳамаи турҳо'],
  overview: ['About the tour', 'О туре', 'Дар бораи тур'],
  highlights: ['What you will see', 'Что увидите', 'Чиро мебинед'],
  dayPlan: ['Day by day', 'Программа по дням', 'Барномаи рӯзона'],
  day: ['Day', 'День', 'Рӯзи'],
  overnight: ['Overnight', 'Ночлег', 'Шаб'],
  planEnglish: ['', 'Подробная программа пока на английском. По запросу пришлём её на русском.', 'Барномаи муфассал ҳоло бо забони англисӣ аст. Бо дархости шумо онро ба тоҷикӣ мефиристем.'],
  planPartial: ['This is part of the programme. Ask us for the full day plan.', 'Здесь показана часть программы. Полный план по дням пришлём по запросу.', 'Ин як қисми барнома аст. Нақшаи пурраро бо дархост мефиристем.'],
  included: ['Included', 'Включено', 'Дохил аст'],
  notIncluded: ['Not included', 'Не включено', 'Дохил нест'],
  photos: ['Photos', 'Фотографии', 'Суратҳо'],
  similar: ['Other routes', 'Другие маршруты', 'Масирҳои дигар'],
  priceNote: ['The price depends on dates, group size and hotels', 'Цена зависит от дат, размера группы и отелей', 'Нарх аз сана, шумораи одамон ва меҳмонхона вобаста аст'],
  aboutTitle: ['A travel company based in Dushanbe', 'Туристическая компания в Душанбе', 'Ширкати сайёҳӣ дар Душанбе'],
  aboutText: [
    'TajDiscovery runs trips across Tajikistan and to neighbouring Uzbekistan and Kyrgyzstan. We work with local guides, drivers and families who host guests in the mountains. You talk to our office in Dushanbe directly, from the first message to the last transfer.',
    'TajDiscovery проводит поездки по Таджикистану, а также в соседние Узбекистан и Кыргызстан. Мы работаем с местными гидами, водителями и семьями, которые принимают гостей в горах. Вы общаетесь напрямую с нашим офисом в Душанбе: от первого сообщения до последнего трансфера.',
    'TajDiscovery дар саросари Тоҷикистон ва ба кишварҳои ҳамсоя, Ӯзбекистону Қирғизистон, сафар ташкил мекунад. Мо бо роҳбаладон, ронандагон ва оилаҳои маҳаллӣ кор мекунем. Шумо аз паёми аввал то охири сафар бевосита бо дафтари мо дар Душанбе гап мезанед.',
  ],
  contactTitle: ['Talk to us', 'Свяжитесь с нами', 'Бо мо дар тамос шавед'],
  phone: ['Phone', 'Телефон', 'Телефон'],
  email: ['Email', 'Почта', 'Почта'],
  office: ['Office', 'Офис', 'Дафтар'],
  hours: ['Hours', 'Часы работы', 'Вақти корӣ'],
  notFound: ['We could not find this page', 'Такой страницы нет', 'Ин саҳифа ёфт нашуд'],
  notFoundText: ['The address may have changed. Start with the list of tours.', 'Возможно, адрес изменился. Начните со списка туров.', 'Шояд суроға дигар шудааст. Аз рӯйхати турҳо оғоз кунед.'],
  footer: ['Tours in Tajikistan and Central Asia', 'Туры по Таджикистану и Центральной Азии', 'Турҳо дар Тоҷикистон ва Осиёи Марказӣ'],
  waHello: ['Hello! I would like to ask about a tour', 'Здравствуйте! Хочу узнать о туре', 'Салом! Мехоҳам дар бораи тур пурсам'],
  askService: ['Ask about this service', 'Узнать об услуге', 'Дар бораи ин хизмат пурсед'],
};

const SEO = {
  home: [
    ['Tajikistan Tours & Pamir Highway Trips | TajDiscovery', 'Private and small-group tours of Tajikistan from a Dushanbe company: Pamir Highway, Wakhan, Lake Sarez, Fann Mountains. Get a route and price within 24 hours.'],
    ['Туры в Таджикистан и по Памирскому тракту | TajDiscovery', 'Частные туры и небольшие группы от компании из Душанбе: Памирский тракт, Вахан, Сарез, Фанские горы. Маршрут и цена в течение 24 часов.'],
    ['Турҳо дар Тоҷикистон ва Шоҳроҳи Помир | TajDiscovery', 'Турҳои хусусӣ ва гурӯҳҳои хурд аз ширкати Душанбе: Шоҳроҳи Помир, Вахон, Сарез, кӯҳҳои Фон. Масир ва нарх дар давоми 24 соат.'],
  ],
  faq: [
    ['Tajikistan Travel FAQ: Visa, Permits, Altitude | TajDiscovery', 'Answers about visas, the GBAO permit, altitude, cars, food and places to stay on Pamir Highway and Fann Mountains tours.'],
    ['Вопросы о поездке в Таджикистан: виза, ГБАО | TajDiscovery', 'Виза, пропуск в ГБАО, высота, машины, питание и ночлег на турах по Памирскому тракту и Фанским горам.'],
    ['Саволҳо дар бораи сафар ба Тоҷикистон | TajDiscovery', 'Раводид, иҷозатномаи ВМКБ, баландӣ, мошин, хӯрок ва ҷойи хоб дар турҳои Помир ва кӯҳҳои Фон.'],
  ],
};

const COUNTRIES = {
  tajikistan: {
    name: ['Tajikistan', 'Таджикистан', 'Тоҷикистон'],
    title: ['Tours in Tajikistan', 'Туры по Таджикистану', 'Турҳо дар Тоҷикистон'],
    text: ['Mountains cover more than 90% of Tajikistan. Drive the Pamir Highway, follow the Panj along the Afghan border, trek to Lake Sarez or walk between the lakes of the Fann Mountains.', 'Горы занимают более 90% Таджикистана. Проедьте по Памирскому тракту, вдоль Пянджа у афганской границы, дойдите до Сареза или пройдите между озёрами Фанских гор.', 'Зиёда аз 90% ҳудуди Тоҷикистон кӯҳ аст. Бо Шоҳроҳи Помир ва қад-қади дарёи Панҷ сафар кунед, то Сарез равед ё байни кӯлҳои кӯҳҳои Фон қадам занед.'],
  },
  uzbekistan: {
    name: ['Uzbekistan', 'Узбекистан', 'Ӯзбекистон'],
    title: ['Tajikistan and Uzbekistan tours', 'Туры: Таджикистан и Узбекистан', 'Турҳо: Тоҷикистон ва Ӯзбекистон'],
    text: ['Samarkand is close to the Tajik border at Panjakent, so the two countries fit well into one trip: mountains and ancient Sogdian towns first, then the blue domes of Samarkand.', 'Самарканд находится недалеко от границы у Пенджикента, поэтому две страны легко объединить в одной поездке: сначала горы и согдийские города, затем купола Самарканда.', 'Самарқанд ба марзи Панҷакент наздик аст, бинобар ин ду кишварро дар як сафар дидан осон аст: аввал кӯҳҳо ва шаҳрҳои суғдӣ, баъд гунбадҳои Самарқанд.'],
  },
  kyrgyzstan: {
    name: ['Kyrgyzstan', 'Кыргызстан', 'Қирғизистон'],
    title: ['Pamir Highway tours from Osh', 'Туры по Памирскому тракту из Оша', 'Турҳои Шоҳроҳи Помир аз Ош'],
    text: ['Osh is the northern gateway to the Pamir Highway. Start there, pass Lenin Peak and Lake Karakul, and finish in Dushanbe, or take the route in the other direction.', 'Ош — северные ворота Памирского тракта. Начните здесь, проедьте мимо пика Ленина и озера Каракуль и закончите в Душанбе или выберите обратное направление.', 'Ош дарвозаи шимолии Шоҳроҳи Помир аст. Аз ин ҷо оғоз кунед, аз назди қуллаи Ленин ва кӯли Қарокӯл гузаред ва дар Душанбе ба охир расонед.'],
  },
};

/** slug: [name, short, body, bullets] each in three languages */
const SERVICES = {
  'visa-support': {
    name: ['Visa and GBAO permit', 'Виза и пропуск в ГБАО', 'Раводид ва иҷозатномаи ВМКБ'],
    short: ['Help with the e-visa application, invitation letter and Pamir permit.', 'Помощь с электронной визой, приглашением и пропуском на Памир.', 'Кӯмак бо раводиди электронӣ, даъватнома ва иҷозатномаи Помир.'],
    body: ['You need a GBAO permit to enter the Pamir region, including Khorog, Wakhan and Murghab. Visa rules depend on your passport. Tell us your nationality and dates, and we will explain which documents you need and help you prepare them.', 'Для въезда на Памир, включая Хорог, Вахан и Мургаб, нужен пропуск в ГБАО. Визовые правила зависят от паспорта. Напишите гражданство и даты: мы объясним, какие документы нужны, и поможем их подготовить.', 'Барои вуруд ба Помир, аз ҷумла Хоруғ, Вахон ва Мурғоб, иҷозатномаи ВМКБ лозим аст. Қоидаҳои раводид аз шиноснома вобастаанд. Шаҳрвандӣ ва санаро нависед, мо ҳуҷҷатҳои лозимиро мефаҳмонем ва дар омодасозӣ кӯмак мекунем.'],
    bullets: [['E-visa application guidance', 'Letter of invitation', 'GBAO permit for the Pamirs'], ['Подсказки по электронной визе', 'Письмо-приглашение', 'Пропуск в ГБАО для Памира'], ['Роҳнамоӣ оид ба раводиди электронӣ', 'Даъватнома', 'Иҷозатномаи ВМКБ барои Помир']],
  },
  'car-booking': {
    name: ['4x4 with a driver', 'Внедорожник с водителем', 'Мошини 4x4 бо ронанда'],
    short: ['A car and local driver for the Pamir Highway or a single transfer.', 'Машина и местный водитель для Памирского тракта или одной поездки.', 'Мошин ва ронандаи маҳаллӣ барои Шоҳроҳи Помир ё як сафар.'],
    body: ['Many Pamir roads are unpaved, and distances between towns are long. We provide a 4x4 with a driver who knows the route. Send your start point, end point and dates to get a price.', 'Многие дороги Памира без асфальта, а расстояния между посёлками большие. Мы предоставим внедорожник с водителем, который знает маршрут. Напишите начало, конец пути и даты, чтобы узнать цену.', 'Бисёр роҳҳои Помир бе асфалтанд ва масофаи байни деҳаҳо калон аст. Мо мошини 4x4 бо ронандаи роҳдон медиҳем. Барои донистани нарх оғоз, охири роҳ ва санаро нависед.'],
    bullets: [['Pamir Highway and Wakhan', 'Fann Mountains', 'Day trips from Dushanbe'], ['Памирский тракт и Вахан', 'Фанские горы', 'Однодневные поездки из Душанбе'], ['Шоҳроҳи Помир ва Вахон', 'Кӯҳҳои Фон', 'Сафарҳои якрӯза аз Душанбе']],
  },
  'guide-booking': {
    name: ['Local guide', 'Местный гид', 'Роҳбалади маҳаллӣ'],
    short: ['A guide for a city day, a trek or the whole journey.', 'Гид на день в городе, треккинг или всю поездку.', 'Роҳбалад барои як рӯз дар шаҳр, роҳпаймоӣ ё тамоми сафар.'],
    body: ['A local guide helps with language, customs and the route. Tell us where you are going, which language you need and whether you plan to trek.', 'Местный гид поможет с языком, обычаями и маршрутом. Напишите, куда вы едете, какой язык нужен и планируете ли треккинг.', 'Роҳбалади маҳаллӣ бо забон, урфу одат ва масир кӯмак мекунад. Нависед, ки ба куҷо меравед, кадом забон лозим аст ва оё роҳпаймоӣ мекунед.'],
    bullets: [['City and history tours', 'Mountain treks', 'Full Pamir journeys'], ['Город и история', 'Горный треккинг', 'Поездки по всему Памиру'], ['Шаҳр ва таърих', 'Роҳпаймоии кӯҳӣ', 'Сафарҳои пурраи Помир']],
  },
  'hotel-booking': {
    name: ['Hotels and homestays', 'Отели и гостевые дома', 'Меҳмонхонаҳо ва хонаҳои меҳмонӣ'],
    short: ['City hotels, mountain guesthouses, family homestays and yurts.', 'Отели в городах, гостевые дома в горах, семьи и юрты.', 'Меҳмонхонаҳои шаҳрӣ, хонаҳои меҳмонии кӯҳӣ, оилаҳо ва юртаҳо.'],
    body: ['In cities you can choose a hotel. In small Pamir villages guests usually stay with families or in guesthouses. We book places along your route and tell you in advance what to expect.', 'В городах можно выбрать отель. В небольших памирских сёлах гости обычно живут в семьях или гостевых домах. Мы бронируем места по маршруту и заранее рассказываем об условиях.', 'Дар шаҳрҳо меҳмонхона интихоб кардан мумкин аст. Дар деҳаҳои Помир меҳмонон одатан дар оилаҳо ё хонаҳои меҳмонӣ мемонанд. Мо ҷойро банд мекунем ва шароитро пешакӣ мегӯем.'],
    bullets: [['Hotels in Dushanbe, Khujand and Khorog', 'Pamiri homestays', 'Yurt camps in season'], ['Отели в Душанбе, Худжанде и Хороге', 'Памирские семьи', 'Юрточные лагеря в сезон'], ['Меҳмонхонаҳо дар Душанбе, Хуҷанд ва Хоруғ', 'Хонаҳои помирӣ', 'Юртаҳо дар мавсим']],
  },
  'airport-pickup': {
    name: ['Airport pickup', 'Встреча в аэропорту', 'Пешвоз дар фурудгоҳ'],
    short: ['A driver meets you in arrivals and takes you to the hotel.', 'Водитель встретит вас в зоне прилёта и отвезёт в отель.', 'Ронанда шуморо пешвоз мегирад ва ба меҳмонхона мебарад.'],
    body: ['Send your flight number, arrival time and hotel. Our driver will meet you at the airport and take you straight there.', 'Напишите номер рейса, время прилёта и отель. Водитель встретит вас в аэропорту и отвезёт прямо туда.', 'Рақами парвоз, вақти расидан ва меҳмонхонаро нависед. Ронанда шуморо дар фурудгоҳ пешвоз мегирад ва ба он ҷо мебарад.'],
    bullets: [['Dushanbe airport', 'Help with luggage', 'Price agreed in advance'], ['Аэропорт Душанбе', 'Помощь с багажом', 'Цена известна заранее'], ['Фурудгоҳи Душанбе', 'Кӯмак бо бор', 'Нарх пешакӣ маълум']],
  },
  'airport-farewell': {
    name: ['Airport drop-off', 'Проводы в аэропорт', 'Гусел ба фурудгоҳ'],
    short: ['We collect you from the hotel in time for your flight.', 'Заберём из отеля, чтобы вы успели на рейс.', 'Шуморо сари вақт аз меҳмонхона ба парвоз мебарем.'],
    body: ['Send your flight time and hotel. We will agree on a pickup time that leaves enough time for check-in.', 'Напишите время вылета и отель. Согласуем время выезда с запасом на регистрацию.', 'Вақти парвоз ва меҳмонхонаро нависед. Вақти баромаданро бо захира барои бақайдгирӣ мувофиқа мекунем.'],
    bullets: [['Pickup from your hotel', 'Help with luggage', 'Price agreed in advance'], ['Забираем из отеля', 'Помощь с багажом', 'Цена известна заранее'], ['Аз меҳмонхона мебарем', 'Кӯмак бо бор', 'Нарх пешакӣ маълум']],
  },
  'city-tours': {
    name: ['Dushanbe city tours', 'Экскурсии по Душанбе', 'Экскурсияҳо дар Душанбе'],
    short: ['Museums, bazaars and Hisor Fortress in one or two days.', 'Музеи, базары и Гиссарская крепость за один-два дня.', 'Осорхонаҳо, бозорҳо ва қалъаи Ҳисор дар як-ду рӯз.'],
    body: ['See the National Museum, Rudaki Park, the Somoni monument and a bazaar, then drive out to Hisor Fortress. A good plan for a stopover or your first day in the country.', 'Национальный музей, парк Рудаки, памятник Сомони и базар, а затем поездка в Гиссарскую крепость. Удобно при пересадке или в первый день в стране.', 'Осорхонаи миллӣ, боғи Рӯдакӣ, муҷассамаи Сомонӣ ва бозор, баъд сафар ба қалъаи Ҳисор. Барои рӯзи аввал дар кишвар қулай аст.'],
    bullets: [['National Museum and Rudaki Park', 'Bazaar and local food', 'Hisor Fortress'], ['Национальный музей и парк Рудаки', 'Базар и местная кухня', 'Гиссарская крепость'], ['Осорхонаи миллӣ ва боғи Рӯдакӣ', 'Бозор ва таомҳои маҳаллӣ', 'Қалъаи Ҳисор']],
  },
};

/**
 * Tidy-ups for tours as they are stored today. Each fix lists the stored value it replaces,
 * so as soon as somebody edits that field in the admin panel, the admin value wins.
 */
const TOUR_FIXES = {
  11: { slug: 'trans-pamir-osh-to-dushanbe' },
  12: { slug: 'pamir-highway-sarez-lake-trek', fix: { imageUrl: [/54202bc4/, '/uploads/e7d516f3-f203-423f-b669-cedac6850948.jpg'] } },
  13: { slug: 'fann-mountains-lakes-and-fortresses' },
  14: { slug: 'dushanbe-to-samarkand', fix: { name: ['Dushanbe Samarqand Tour 2026-2027', 'Dushanbe to Samarkand'], description: [/^If you are planning/, 'Travel from Dushanbe to Samarkand in 10 days. See Hisor Fortress and the Buddhist site of Ajina Teppa, then cross from Tajikistan into Uzbekistan for the monuments of the Silk Road.'] } },
  15: { slug: 'jizew-trek-and-wakhan', fix: { name: ['Jizew Trekking Tour 2026-2027', 'Jizew Trek and Wakhan Valley'], description: [/^During this tour you would/, 'Walk to Jizew, a Pamiri village by turquoise lakes that no road reaches. Then follow the Panj along the Afghan border into the Wakhan, with its fortresses, shrines and hot springs, and finish at the high lakes of Bulunkul and Yashilkul.'] } },
  16: { slug: 'fann-mountains-jeep-tour', fix: { imageUrl: [/25e342f0/, '/uploads/6440ebe7-fc8b-431e-ba0f-6ef82d8c74b5.jpg'], name: ['Jeep Tour to Fann Mountains 2026-2027', 'Fann Mountains Jeep Tour and Trek'], description: [/^The Fann Mountains are a popular/, 'Drive from Dushanbe to Lake Iskanderkul, then walk between the Alauddin, Mutnoe and Kulikalon lakes to Artuch. The Fann Mountains rise above 5,000 metres and are among the best trekking areas in Tajikistan.'] } },
  17: { slug: 'dushanbe-city-tour', fix: { name: ['Dushanbe City Tour 2026-2027', 'Dushanbe City Tour'], description: [/^Dushanbe, the capital city/, 'Two days in the capital of Tajikistan: the National Museum, Rudaki Park, the Somoni monument, a bazaar and Hisor Fortress outside the city. An easy start before the mountains.'] } },
  18: { slug: 'khatlon-and-sughd', fix: { name: ['Tours to Khatlon and Sughd 2026-2027', 'Khatlon and Sughd: South to North'], description: [/^We will visit the most historical/, 'Cross Tajikistan from the warm south to the northern mountains in 10 days: Bokhtar, Shahritus, the Nurek reservoir, Iskanderkul, Artuch, the Seven Lakes and ancient Panjakent, with an exit towards Samarkand.'] } },
  19: { slug: 'bartang-and-wakhan-trek', fix: { name: ['Travel to Bartang and Wakhan corridor 2026-2027', 'Bartang Trek and Wakhan Corridor'], description: [/^We will trekking/, 'A 17-day journey for experienced walkers. Trek from Bardara in the Bartang Valley over a high pass to Lake Yashilkul, then drive back through the Wakhan Corridor and along the Afghan border.'] } },
  20: { duplicateOf: 18, onlyIfName: 'Tours to Khatlon and Sughd 2026-2027' },
  21: { slug: 'sarez-lake-tour', fix: { name: ['Sarez Tour', 'Lake Sarez and Bartang Valley'], duration: ['670', '7'], difficulty: ['Easy', 'Moderate'] },
    tr: { ru: { name: 'Озеро Сарез и Бартангская долина', location: 'Сарез, Бартанг', description: 'Семь дней к одному из самых труднодоступных озёр Памира. Едем вдоль Пянджа и по Бартангской долине до Барчидива, затем пешком поднимаемся к Сарезу: 8–10 часов в пути. Ночёвки в гостевых домах и памирских семьях.' }, tg: { name: 'Кӯли Сарез ва водии Бартанг', location: 'Сарез, Бартанг', description: 'Ҳафт рӯз ба яке аз кӯлҳои дурдасттарини Помир. Қад-қади дарёи Панҷ ва водии Бартанг то Барчидев меравем, баъд пиёда ба Сарез мебароем: 8–10 соат роҳ. Шабҳо дар хонаҳои меҳмонӣ ва оилаҳои помирӣ.' } } },
  22: { slug: 'pamir-highway-dushanbe-to-osh-10-days', fix: { name: ['Dushanbe-KHorog-Wakhan-Murgab-Osh', 'Pamir Highway: Dushanbe to Osh via Wakhan'], imageUrl: [null, '/uploads/ce2aa8f9-e57f-431e-a45e-b80b4fecc384.jpg'] },
    tr: { ru: { name: 'Памирский тракт: Душанбе — Ош через Вахан', location: 'Таджикистан и Кыргызстан', description: 'Десять дней из Душанбе в Ош через Хорог, Ваханскую долину и Мургаб. Крепости, горячие источники, высокие перевалы и памирские сёла по дороге в Кыргызстан.' }, tg: { name: 'Шоҳроҳи Помир: Душанбе — Ош аз роҳи Вахон', location: 'Тоҷикистон ва Қирғизистон', description: 'Даҳ рӯз аз Душанбе то Ош тавассути Хоруғ, водии Вахон ва Мурғоб. Қалъаҳо, чашмаҳои гарм, ағбаҳои баланд ва деҳаҳои помирӣ дар роҳ ба Қирғизистон.' } } },
  23: { slug: 'pamir-highway-dushanbe-to-osh-8-days', fix: { name: ['Pamir Highway Tour', 'Pamir Highway in 8 Days'], highlights: ['asdf', ''] },
    tr: { ru: { name: 'Памирский тракт за 8 дней', location: 'Душанбе — Ош', description: 'Восемь дней по Памиру: памирские сёла, Ваханская долина, высокие перевалы и озеро Каракуль. Подходит, если времени немного, а увидеть хочется весь тракт.' }, tg: { name: 'Шоҳроҳи Помир дар 8 рӯз', location: 'Душанбе — Ош', description: 'Ҳашт рӯз дар Помир: деҳаҳои помирӣ, водии Вахон, ағбаҳои баланд ва кӯли Қарокӯл. Барои онҳое, ки вақти кам доранд, вале мехоҳанд тамоми роҳро бинанд.' } } },
};
const FEATURED = [11, 12, 21, 13, 16, 17];

const PROFILE = [
  [['Osh', 'Ош', 'Ош'], 960], [['Tulparkul', 'Тулпаркуль', 'Тулпаркӯл'], 3500], [['Karakul', 'Каракуль', 'Қарокӯл'], 3960],
  [['Ak-Baital', 'Ак-Байтал', 'Оқбайтал'], 4655], [['Murghab', 'Мургаб', 'Мурғоб'], 3620], [['Khargush', 'Харгуш', 'Харгӯш'], 4344],
  [['Langar', 'Лангар', 'Лангар'], 2850], [['Khorog', 'Хорог', 'Хоруғ'], 2120], [['Kalaikhum', 'Калаи-Хумб', 'Қалъаи Хумб'], 1250], [['Dushanbe', 'Душанбе', 'Душанбе'], 800],
];

module.exports = { LANGS, UI, SEO, COUNTRIES, SERVICES, TOUR_FIXES, FEATURED, PROFILE };
