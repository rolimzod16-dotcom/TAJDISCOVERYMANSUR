/**
 * Travel guides in [en, ru]. Links are written as [[/path|text]] and get the right language prefix.
 * Entry rules change: when you check them again, update CHECKED.
 */
const CHECKED = ['December 2026', 'декабрь 2026 г.'];

const GUIDES = {
  'pamir-highway-route': {
    tours: [11, 22, 23], profile: true, date: '2026-12-29',
    seo: [
      ['Pamir Highway Route: Stops, Altitude, How Many Days', 'How to plan the Pamir Highway between Dushanbe and Osh: main stops, altitude at each one, how many days you need and which direction is easier.'],
      ['Памирский тракт: маршрут, высоты, сколько дней нужно', 'Как спланировать Памирский тракт между Душанбе и Ошем: остановки, высоты, сколько дней нужно и с какой стороны легче начать.'],
    ],
    title: ['Pamir Highway: route, altitude and number of days', 'Памирский тракт: маршрут, высоты и сколько дней нужно'],
    lead: ['The road links Dushanbe in Tajikistan with Osh in Kyrgyzstan and is about 1,250 km long. Its highest point is Ak-Baital Pass at 4,655 m.', 'Дорога соединяет Душанбе в Таджикистане и Ош в Кыргызстане. Её длина около 1250 км, а высшая точка — перевал Ак-Байтал, 4655 м.'],
    parts: [
      { h: ['How many days do you need?', 'Сколько дней нужно?'],
        p: [['Plan 8 days as a minimum and 10 days for a calmer trip. Distances look short on the map, but many sections are unpaved and driving takes most of the day.', 'With 10 days you have time for the Wakhan Valley, its fortresses and hot springs. For Lake Sarez or a trek, add about a week.'], ['Минимум 8 дней, а спокойно — 10. На карте расстояния небольшие, но многие участки без асфальта, и дорога занимает почти весь день.', 'За 10 дней вы успеете увидеть Ваханскую долину с её крепостями и горячими источниками. На озеро Сарез или треккинг добавьте около недели.']] },
      { h: ['Main stops from Dushanbe to Osh', 'Основные остановки от Душанбе до Оша'],
        ul: [['Kalaikhum: the first night on the Panj River, with Afghanistan on the other bank', 'Khorog: the main town of the Pamirs, with a botanical garden', 'Wakhan Valley and Langar: Yamchun Fortress and Bibi Fatima hot springs', 'Bulunkul and Yashilkul: quiet high-altitude lakes', 'Murghab: a high desert town before the pass', 'Ak-Baital Pass and Lake Karakul: the highest part of the road', 'Osh: the end of the route, with a large bazaar and Sulaiman-Too mountain'], ['Калаи-Хумб: первая ночь на Пяндже, на другом берегу Афганистан', 'Хорог: главный город Памира с ботаническим садом', 'Ваханская долина и Лангар: крепость Ямчун и источники Биби-Фатима', 'Булункуль и Яшилькуль: тихие высокогорные озёра', 'Мургаб: посёлок в высокогорной пустыне перед перевалом', 'Перевал Ак-Байтал и озеро Каракуль: самая высокая часть дороги', 'Ош: конец маршрута, большой базар и гора Сулайман-Тоо']] },
      { h: ['Start in Dushanbe or in Osh?', 'Начать в Душанбе или в Оше?'],
        p: [['From Dushanbe you gain height gradually: Kalaikhum is at about 1,250 m and Khorog at about 2,120 m. That makes it easier to get used to the altitude.', 'From Osh you reach 3,500 m on the second day, so take the first days slowly. This direction suits people who are already travelling in Kyrgyzstan.'], ['Из Душанбе высота растёт постепенно: Калаи-Хумб стоит примерно на 1250 м, Хорог — на 2120 м. Так легче привыкнуть.', 'Из Оша вы уже на второй день окажетесь на 3500 м, поэтому первые дни лучше не спешить. Это направление удобно тем, кто уже путешествует по Кыргызстану.']] },
      { h: ['Altitude', 'Высота'],
        p: [['Several nights can be above 3,500 m. Headache, poor sleep and shortness of breath are common. Drink water, avoid alcohol and do not rush. If symptoms get worse, the right step is to go down. Ask your doctor before the trip if you have a heart or lung condition.'], ['Несколько ночей могут пройти выше 3500 м. Головная боль, плохой сон и одышка здесь обычны. Пейте воду, откажитесь от алкоголя и не спешите. Если становится хуже, нужно спускаться ниже. При болезнях сердца или лёгких посоветуйтесь с врачом до поездки.']] },
      { h: ['What to arrange in advance', 'Что подготовить заранее'],
        ul: [['A GBAO permit and, for some passports, a visa: see our [[/guides/tajikistan-visa-gbao-permit|visa and permit guide]]', 'A [[/services/car-booking|4x4 with a driver]] who knows the road', 'Cash: do not count on cards or ATMs between towns', 'Warm clothes even in July, sun protection and personal medicines', 'A spare day before your flight home'], ['Пропуск в ГБАО, а для некоторых паспортов и виза: читайте [[/guides/tajikistan-visa-gbao-permit|статью о визе и пропуске]]', '[[/services/car-booking|Внедорожник с водителем]], который знает дорогу', 'Наличные: на карты и банкоматы между городами не рассчитывайте', 'Тёплые вещи даже в июле, защита от солнца и свои лекарства', 'Запасной день перед вылетом домой']] },
    ],
  },
  'tajikistan-visa-gbao-permit': {
    tours: [22, 21, 15], date: '2026-12-29',
    seo: [
      ['Tajikistan Visa and GBAO Permit: What You Need', 'Who can enter Tajikistan without a visa, how the e-visa works, when you need a GBAO permit for the Pamirs and when to register your stay.'],
      ['Виза в Таджикистан и пропуск в ГБАО: что нужно', 'Кому не нужна виза в Таджикистан, как работает электронная виза, зачем нужен пропуск в ГБАО для Памира и когда регистрироваться.'],
    ],
    title: ['Tajikistan visa and GBAO permit', 'Виза в Таджикистан и пропуск в ГБАО'],
    lead: ['Many visitors enter Tajikistan without a visa, but for the Pamirs almost everyone needs a separate permit. Here is how the two fit together.', 'Многие въезжают в Таджикистан без визы, но на Памир почти всем нужен отдельный пропуск. Объясняем, как это работает.'],
    checked: true,
    parts: [
      { h: ['Do you need a visa?', 'Нужна ли виза?'],
        p: [['Citizens of the EU, the UK, the USA, Canada, Australia, Japan and a number of other countries can stay up to 30 days without a visa. Citizens of Russia, Kazakhstan and several other neighbouring countries do not need one either.', 'If you want to stay longer, or your country is not on the list, apply for an e-visa or ask a Tajik embassy.'], ['Гражданам России, Казахстана, Беларуси и ещё нескольких соседних стран виза не нужна. Граждане ЕС, Великобритании, США, Канады, Австралии, Японии и ряда других стран могут находиться в стране до 30 дней без визы.', 'Если вы хотите остаться дольше или вашей страны нет в списке, оформите электронную визу или обратитесь в посольство Таджикистана.']] },
      { h: ['E-visa', 'Электронная виза'],
        p: [['The e-visa is for tourism and business, for a stay of up to 60 days. The published fee is US$30 for a single entry and US$50 for multiple entries. Apply only on the official site, [[https://www.evisa.tj/|evisa.tj]]: search results are full of agents and look-alike sites that charge more.'], ['Электронная виза подходит для туризма и деловых поездок и позволяет находиться в стране до 60 дней. Опубликованный сбор: 30 долларов за однократный въезд и 50 за многократный. Подавайте заявку только на официальном сайте [[https://www.evisa.tj/|evisa.tj]]: в поиске много посредников и похожих сайтов, где берут больше.']] },
      { h: ['GBAO permit for the Pamirs', 'Пропуск в ГБАО для Памира'],
        p: [['GBAO is the Gorno-Badakhshan region. You need its permit for Khorog, the Wakhan Valley, Murghab, Bartang and the border with Kyrgyzstan at Kyzyl-Art, even if you do not need a visa.', 'You can add it to an e-visa application for US$20. If you enter without a visa, the permit is arranged separately, through an embassy, the OVIR office or a travel company. Allow at least a week. Lake Sarez needs one more permit.', 'The authorities sometimes stop issuing permits at short notice, so do not leave it to the last days.'], ['ГБАО — это Горный Бадахшан. Пропуск нужен для Хорога, Ваханской долины, Мургаба, Бартанга и границы с Кыргызстаном на Кызыл-Арте, даже если виза вам не нужна.', 'Его можно добавить к заявке на электронную визу за 20 долларов. Если вы въезжаете без визы, пропуск оформляют отдельно: через посольство, ОВИР или туркомпанию. Заложите хотя бы неделю. Для озера Сарез нужно ещё одно разрешение.', 'Иногда выдачу пропусков останавливают без долгого предупреждения, поэтому не откладывайте на последние дни.']] },
      { h: ['Registration', 'Регистрация'],
        p: [['If you stay longer than 10 days, you may need to register with OVIR. Sources differ on whether these are calendar or working days, so ask as soon as you arrive. Without registration you can have problems when you leave.'], ['Если вы остаётесь дольше 10 дней, может понадобиться регистрация в ОВИР. Источники расходятся, календарные это дни или рабочие, и для граждан некоторых стран сроки другие, поэтому уточните сразу после приезда. Без регистрации возможны проблемы при выезде.']] },
      { h: ['Crossing from Kyrgyzstan', 'Въезд из Кыргызстана'],
        p: [['The Kyzyl-Art crossing between Osh and Murghab is open to foreign tourists. Have the GBAO permit before you reach the border, cross in daylight and arrange a car in advance: there is no public transport.'], ['Переход Кызыл-Арт между Ошем и Мургабом открыт для иностранных туристов. Граждане Таджикистана и Кыргызстана, по имеющимся данным, пройти здесь не могут. Пропуск в ГБАО нужно получить до границы, ехать лучше днём, а о машине договориться заранее: общественного транспорта нет.']] },
      { h: ['How we help', 'Чем поможем мы'],
        p: [['Send us your nationality and dates. We will tell you which documents you need and help with the [[/services/visa-support|visa application and permit]].'], ['Напишите гражданство и даты. Мы скажем, какие документы нужны, и поможем с [[/services/visa-support|визой и пропуском]].']] },
    ],
  },
  'best-time-to-visit-tajikistan': {
    tours: [16, 11, 17], date: '2026-12-29',
    seo: [
      ['Best Time to Visit Tajikistan, Month by Month', 'When to go to the Pamir Highway, the Fann Mountains and the cities of Tajikistan: seasons, weather and what to expect month by month.'],
      ['Когда лучше ехать в Таджикистан: по месяцам', 'Когда ехать на Памирский тракт, в Фанские горы и города Таджикистана: сезоны, погода и чего ждать по месяцам.'],
    ],
    title: ['Best time to visit Tajikistan', 'Когда лучше ехать в Таджикистан'],
    lead: ['For the high mountains, go from June to September. For cities and lower valleys, April, May, September and October are more comfortable.', 'В высокие горы лучше ехать с июня по сентябрь. Для городов и невысоких долин удобнее апрель, май, сентябрь и октябрь.'],
    parts: [
      { h: ['Month by month', 'По месяцам'],
        rows: [
          [['December to February', 'Snow in the mountains, high passes can close. Best for short city trips.'], ['March', 'Spring starts in the south. The mountains are still snowy.'], ['April and May', 'Green valleys and mild weather around Dushanbe and in Khatlon. Rain is possible. High passes may still have snow.'], ['June', 'The Pamir Highway season begins. Rivers are high, nights are cold at altitude.'], ['July and August', 'The main season for the Pamirs and the Fann Mountains. Dushanbe and the south are very hot.'], ['September', 'Clear and dry, fewer travellers. A good month for almost every route.'], ['October and November', 'Comfortable in the cities, then colder. Snow returns to the Pamirs.']],
          [['Декабрь — февраль', 'В горах снег, высокие перевалы могут закрываться. Подходит для коротких поездок по городам.'], ['Март', 'На юге начинается весна. В горах ещё снег.'], ['Апрель и май', 'Зелёные долины и мягкая погода вокруг Душанбе и в Хатлоне. Возможны дожди. На высоких перевалах ещё бывает снег.'], ['Июнь', 'Начало сезона на Памирском тракте. Реки полноводные, ночи на высоте холодные.'], ['Июль и август', 'Главный сезон для Памира и Фанских гор. В Душанбе и на юге очень жарко.'], ['Сентябрь', 'Ясно и сухо, туристов меньше. Хороший месяц почти для любого маршрута.'], ['Октябрь и ноябрь', 'В городах комфортно, потом холоднее. На Памир возвращается снег.']],
        ] },
      { h: ['Pamir Highway', 'Памирский тракт'],
        p: [['Late June to mid-September is the safest choice. Even then it can freeze at night above 4,000 m, so bring a warm jacket. See the [[/guides/pamir-highway-route|route and stops]].'], ['Надёжнее всего с конца июня до середины сентября. Но и тогда ночью выше 4000 м бывает мороз, поэтому возьмите тёплую куртку. Смотрите [[/guides/pamir-highway-route|маршрут и остановки]].']] },
      { h: ['Fann Mountains', 'Фанские горы'],
        p: [['Trekking is best from late June to September, when the passes between the lakes are usually free of snow. Iskanderkul is easier to reach and also works in late spring.'], ['Для треккинга лучше всего с конца июня по сентябрь, когда на перевалах между озёрами обычно нет снега. До Искандеркуля добраться проще, туда можно ехать и в конце весны.']] },
      { h: ['When to book', 'Когда бронировать'],
        p: [['For July and August write to us two or three months ahead: mountain guesthouses are small and good drivers are booked early. The [[/guides/tajikistan-visa-gbao-permit|visa and permit]] also take time.'], ['На июль и август пишите за два-три месяца: гостевые дома в горах небольшие, а хороших водителей бронируют рано. На [[/guides/tajikistan-visa-gbao-permit|визу и пропуск]] тоже нужно время.']] },
    ],
  },
};
const GUIDE_LANGS = ['en', 'ru'];

/** Search titles and descriptions for tours: id → [[title, description] en, ru]. The number of days is added to the title. */
const TOUR_SEO = {
  11: [['Pamir Highway Tour from Osh to Dushanbe', 'Drive the Pamir Highway from Osh to Dushanbe: Lake Karakul, Ak-Baital Pass at 4,655 m, the Wakhan Valley and Khorog. 4x4, local guide. Ask for a price.'], ['Тур по Памирскому тракту: Ош — Душанбе', 'Памирский тракт из Оша в Душанбе: озеро Каракуль, перевал Ак-Байтал 4655 м, Ваханская долина и Хорог. Внедорожник и местный гид. Узнайте цену.']],
  12: [['Pamir Highway and Lake Sarez Tour', 'A long Pamir journey from Dushanbe: high-altitude desert, Silk Road villages and remote Lake Sarez, with local guides and a 4x4. Ask for dates and a price.'], ['Тур: Памирский тракт и озеро Сарез', 'Большое путешествие по Памиру: высокогорная пустыня, древние поселения и далёкое озеро Сарез. Местные гиды и внедорожник. Узнайте даты и цену.']],
  13: [['Fann Mountains and Silk Road Tour'], ['Тур: Фанские горы, озёра и крепости']],
  14: [['Dushanbe to Samarkand Tour'], ['Тур Душанбе — Самарканд']],
  15: [['Jizew Trek and Wakhan Valley Tour'], ['Тур на Памир: Джизев и Вахан']],
  16: [['Fann Mountains Jeep Tour and Trek'], ['Джип-тур в Фанские горы']],
  17: [['Dushanbe City Tour and Hisor Fortress'], ['Экскурсия по Душанбе и Гиссар']],
  18: [['South and North Tajikistan Tour'], ['Тур по Таджикистану: Хатлон и Согд']],
  19: [['Bartang Valley Trek and Wakhan Tour'], ['Треккинг на Памире: Бартанг и Вахан']],
  21: [['Lake Sarez Tour and Hike, Pamirs', 'Travel to Lake Sarez, one of the most remote lakes in the Pamirs: drive up the Bartang Valley to Barchidev, then hike 8–10 hours. Local guide. Ask for a price.'], ['Тур на озеро Сарез, Памир']],
  22: [['Pamir Highway Tour from Dushanbe to Osh', 'From Dushanbe to Osh along the Pamir Highway and the Wakhan Valley: fortresses, hot springs, high passes and Pamiri villages. 4x4 with a driver. Ask for a price.'], ['Тур по Памирскому тракту: Душанбе — Ош']],
  23: [['Short Pamir Highway Tour via Wakhan', 'A shorter Pamir Highway trip for travellers with limited time: Pamiri villages, the Wakhan Valley, high passes and Lake Karakul. Ask for dates and a price.'], ['Короткий тур по Памирскому тракту']],
};

module.exports = { GUIDES, GUIDE_LANGS, CHECKED, TOUR_SEO };
