/** General questions in [en, ru, tg]. Facts follow the tour descriptions in the CMS. */
const RAW = [
  [
    ['Do I need a visa for Tajikistan?', 'It depends on your passport. Many travellers can enter without a visa or apply for an e-visa online. Tell us your nationality and we will check the current rules with you.'],
    ['Нужна ли виза в Таджикистан?', 'Зависит от паспорта. Многие въезжают без визы или оформляют электронную визу онлайн. Напишите гражданство, и мы вместе проверим действующие правила.'],
    ['Оё ба Тоҷикистон раводид лозим аст?', 'Ин аз шиноснома вобаста аст. Бисёриҳо бе раводид меоянд ё раводиди электронӣ мегиранд. Шаҳрвандии худро нависед, мо қоидаҳои ҷориро якҷоя месанҷем.'],
  ],
  [
    ['What is the GBAO permit?', 'It is a separate permit for the Gorno-Badakhshan region, which covers the Pamirs. You need it for Khorog, Wakhan, Murghab and Lake Sarez. We help you get it before the trip.'],
    ['Что такое пропуск в ГБАО?', 'Это отдельное разрешение на въезд в Горный Бадахшан, то есть на Памир. Оно нужно для Хорога, Вахана, Мургаба и Сареза. Мы помогаем оформить его до поездки.'],
    ['Иҷозатномаи ВМКБ чист?', 'Ин иҷозати алоҳида барои вуруд ба Бадахшон, яъне Помир аст. Он барои Хоруғ, Вахон, Мурғоб ва Сарез лозим аст. Мо пеш аз сафар дар гирифтани он кӯмак мекунем.'],
  ],
  [
    ['When is the best time to go?', 'Summer and early autumn are best for the high Pamirs. The Fann Mountains and the valleys also work well in late spring. City trips are possible all year.'],
    ['Когда лучше ехать?', 'На высокогорный Памир лучше ехать летом и в начале осени. Фанские горы и долины хороши и в конце весны. По городам можно путешествовать круглый год.'],
    ['Кай сафар кардан беҳтар аст?', 'Барои Помири баландкӯҳ тобистон ва аввали тирамоҳ беҳтар аст. Кӯҳҳои Фон ва водиҳо дар охири баҳор низ хубанд. Ба шаҳрҳо тамоми сол сафар кардан мумкин аст.'],
  ],
  [
    ['Is altitude a problem?', 'Parts of the Pamir Highway are above 4,000 m, and Ak-Baital Pass is 4,655 m. Most people feel the height. A gradual route, water and rest help. Talk to your doctor before the trip if you have a heart or lung condition.'],
    ['Опасна ли высота?', 'Часть Памирского тракта проходит выше 4000 м, а перевал Ак-Байтал находится на 4655 м. Высоту чувствует большинство. Помогают постепенный набор, вода и отдых. При болезнях сердца или лёгких посоветуйтесь с врачом до поездки.'],
    ['Оё баландӣ хатарнок аст?', 'Қисми Шоҳроҳи Помир аз 4000 м баландтар аст, ағбаи Оқбайтал бошад 4655 м. Бисёриҳо баландиро ҳис мекунанд. Баромадани тадриҷӣ, об ва истироҳат кӯмак мекунад. Агар бемории дил ё шуш дошта бошед, пеш аз сафар бо духтур маслиҳат кунед.'],
  ],
  [
    ['How much does a tour cost?', 'The price depends on your dates, group size, hotels and route. Send a request and you will get a price for your group within 24 hours. The request is free.'],
    ['Сколько стоит тур?', 'Цена зависит от дат, размера группы, отелей и маршрута. Оставьте заявку, и в течение 24 часов пришлём цену для вашей группы. Заявка бесплатная.'],
    ['Нархи тур чанд аст?', 'Нарх аз сана, шумораи одамон, меҳмонхона ва масир вобаста аст. Дархост фиристед, мо дар давоми 24 соат нархро барои гурӯҳи шумо мефиристем. Дархост ройгон аст.'],
  ],
  [
    ['Where will I sleep?', 'In hotels in the cities, and in guesthouses, family homestays or yurts in the mountains. On treks you sleep in tents. Mountain places are simple.'],
    ['Где мы будем ночевать?', 'В городах в отелях, в горах в гостевых домах, семьях или юртах. На треккинге ночёвки в палатках. Условия в горах простые.'],
    ['Мо дар куҷо мехобем?', 'Дар шаҳрҳо дар меҳмонхона, дар кӯҳҳо дар хонаҳои меҳмонӣ, оилаҳо ё юртаҳо. Дар роҳпаймоӣ дар хайма мехобед. Шароити кӯҳӣ одӣ аст.'],
  ],
  [
    ['Can you change the route for us?', 'Yes. We can add or remove days, change the pace, the hotels or the start and end points. Tell us what matters to you.'],
    ['Можно ли изменить маршрут?', 'Да. Можно добавить или убрать дни, изменить темп, отели, начало и конец пути. Напишите, что для вас важно.'],
    ['Масирро тағйир додан мумкин аст?', 'Бале. Рӯзҳоро зиёд ё кам кардан, суръат, меҳмонхона, оғоз ва охири роҳро иваз кардан мумкин аст. Нависед, ки барои шумо чӣ муҳим аст.'],
  ],
  [
    ['What if the weather or road changes the plan?', 'Snow, rain and roadworks can close mountain roads. If that happens, your guide or driver will suggest a safe alternative. We recommend keeping a spare day before your flight home.'],
    ['Что если погода или дорога изменит план?', 'Снег, дожди и ремонт иногда закрывают горные дороги. Тогда гид или водитель предложит безопасную замену. Советуем оставить запасной день перед вылетом домой.'],
    ['Агар обу ҳаво ё роҳ нақшаро тағйир диҳад?', 'Барф, борон ва таъмир баъзан роҳҳои кӯҳиро мебандад. Он гоҳ роҳбалад ё ронанда роҳи бехатари дигарро пешниҳод мекунад. Тавсия медиҳем, ки пеш аз парвоз як рӯзи захира гузоред.'],
  ],
];

const FAQ = [0, 1, 2].map((i) => RAW.map((item) => ({ q: item[i][0], a: item[i][1] })));
module.exports = { FAQ };
