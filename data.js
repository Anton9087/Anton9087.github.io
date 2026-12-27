/* Содержимое сайта: кейсы и сертификаты. */
const SITE = { url: "https://anton9087.github.io", metrikaId: "113772171" };
const PROJECTS = [
  {
    "id": "vtb",
    "brand": "ВТБ",
    "kicker": "ВТБ и НИУ ВШЭ · Кейс-чемпионат",
    "areas": [
      "ba"
    ],
    "title": "Как оплатить контракт на 15 млн долларов",
    "summary": "Вместе с командой сравнил шесть сценариев в Excel. Расходы на прямые платежи в юанях и рублях не превысили лимит в 150 тыс. долларов.",
    "role": "Участник команды Alliance, расчёты в Excel",
    "tags": [
      "Excel",
      "Сценарный анализ",
      "Валютный риск"
    ],
    "stats": [
      [
        "$15 млн",
        "сумма контракта"
      ],
      [
        "6",
        "сценариев оплаты"
      ],
      [
        "1%",
        "лимит расходов"
      ]
    ],
    "task": "Сравнить расходы на расчёты по контракту с покупателем из Малайзии. Определить, как курс и сроки меняют стоимость платежа.",
    "did": [
      "С командой проверил, при каких курсах и сроках оплаты расходы выходят за пределы бюджета.",
      "В модели учли комиссии, потери на конвертации и резерв на изменение курса."
    ],
    "table": [
      "Расходы по модели, тыс. долларов",
      [
        "Платёж",
        "Затраты",
        "Запас до лимита"
      ],
      [
        "В юанях",
        "143,9",
        "6,1"
      ],
      [
        "В рублях",
        "139,5",
        "10,5"
      ]
    ],
    "result": "При заданных курсах рублёвый вариант дешевле на 4,4 тыс. долларов. До выбора валюты нужно подтвердить доступность обоих вариантов и сравнить итоговые котировки. Расчёты относятся к условиям кейса."
  },
  {
    "id": "vk",
    "brand": "VK",
    "kicker": "VK Case Champ · Alliance",
    "areas": [
      "marketing",
      "ba"
    ],
    "title": "Реклама и продажи в сообществах VK",
    "summary": "На сообщества без заказов внутри VK пришлось 81% рекламных расходов выборки. Разделил 4 158 сообществ на четыре сегмента.",
    "role": "Аналитик данных в команде Alliance",
    "tags": [
      "Сегментация",
      "Логистическая регрессия",
      "Анализ продаж"
    ],
    "stats": [
      [
        "4 158",
        "сообществ"
      ],
      [
        "30 дней",
        "период наблюдения"
      ],
      [
        "6,9%",
        "получили заказ в VK"
      ]
    ],
    "task": "Определить, каким группам продавцов стоит предложить разные инструменты для продаж внутри ВКонтакте.",
    "did": [
      "Разделил сообщества по заказам, рекламным расходам и размеру аудитории.",
      "Оценил связь между подключённой доставкой и заказами. При прочих равных шансы получить заказ были в 1,57 раза выше у сообществ с доставкой."
    ],
    "table": [
      "Сегменты сообществ",
      [
        "Сегмент",
        "Число",
        "Доля"
      ],
      [
        "Есть заказы",
        "285",
        "6,9%"
      ],
      [
        "Реклама без заказов",
        "232",
        "5,6%"
      ],
      [
        "Аудитория без заказов",
        "1 602",
        "38,5%"
      ],
      [
        "Малые витрины",
        "2 039",
        "49%"
      ]
    ],
    "result": "Для сообществ с аудиторией без заказов команда предложила проверить подключение доставки и VK Pay в пилоте с контрольной группой. Внешние продажи в данных не видны, поэтому оценить окупаемость всей рекламы нельзя."
  },
  {
    "id": "x5",
    "brand": "X5",
    "kicker": "X5 · Нереальная практика",
    "areas": [
      "marketing",
      "product"
    ],
    "title": "Как объяснить покупателям 50+ выгоду подписки «Пакет»",
    "summary": "Рассчитал порог окупаемости подписки и предложил показывать экономию в рублях прямо на кассе.",
    "role": "Индивидуальный кейс",
    "tags": [
      "Анализ аудитории",
      "Расчёт окупаемости",
      "Дизайн эксперимента"
    ],
    "stats": [
      [
        "50+",
        "целевая аудитория"
      ],
      [
        "2",
        "группы в плане пилота"
      ],
      [
        "8/10",
        "оценка кейса"
      ]
    ],
    "task": "Упростить выбор подписки для покупателей, которым трудно оценить выгоду заранее.",
    "did": [
      "Сопоставил стоимость подписки с возможной экономией при разных суммах покупок.",
      "Предложил показывать выгоду в рублях и давать возможность оформить подписку на кассе.",
      "Спланировал сравнение с контрольной группой по доле подключений и удержанию после первого платного месяца."
    ],
    "result": "Чтобы отличить разовое подключение от устойчивого интереса, предложил учитывать продления. Пилот описан в проекте, данных о запуске нет.",
    "doc": {
      "file": "files/docs/x5-paket-case.pdf",
      "view": "view/x5-doc",
      "pages": 7,
      "download": "Михайлов_Антон_X5_Пакет_документ.pdf"
    },
    "deck": {
      "file": "files/decks/x5-paket-deck.pdf",
      "view": "view/x5-deck",
      "pages": 12,
      "download": "Михайлов_Антон_X5_Пакет_презентация.pdf"
    },
    "links": []
  },
  {
    "id": "ozon",
    "brand": "Ozon",
    "kicker": "Ozon · Большая игра",
    "areas": [
      "product"
    ],
    "title": "Игра для продавцов в кабинете Ozon",
    "summary": "Руководил командой из четырёх человек. Мы собрали прототип, в котором продавцы осваивают инструменты маркетплейса через задания.",
    "role": "Руководитель команды, расчёты и метрики",
    "tags": [
      "Управление командой",
      "Продуктовые метрики",
      "Геймификация"
    ],
    "stats": [
      [
        "4",
        "участника команды"
      ],
      [
        "5",
        "этапов пути продавца"
      ],
      [
        "4",
        "игровые лиги"
      ]
    ],
    "task": "Помочь малым продавцам начать пользоваться инструментами маркетплейса и возвращаться в кабинет.",
    "did": [
      "Распределил задачи между участниками и отвечал за расчёты.",
      "Предложил отслеживать долю выполнивших первое задание, удержание и оборот на продавца."
    ],
    "result": "Команда подготовила прототип для компьютеров и смартфонов. В нём можно пройти задания и посмотреть, как устроена система наград.",
    "doc": {
      "file": "files/docs/ozon-kiosk-case.pdf",
      "view": "view/ozon-doc",
      "pages": 5,
      "download": "Михайлов_Антон_Ozon_Киоск_документ.pdf"
    },
    "deck": {
      "file": "files/decks/ozon-kiosk-deck.pdf",
      "view": "view/ozon-deck",
      "pages": 16,
      "download": "Михайлов_Антон_Ozon_Киоск_презентация.pdf"
    },
    "links": [
      {
        "label": "Прототип игры",
        "href": "https://ozongame.vercel.app"
      }
    ]
  },
  {
    "id": "fin",
    "brand": "ИП",
    "kicker": "НИУ ВШЭ · Предпринимательство",
    "areas": [
      "product",
      "marketing"
    ],
    "title": "Финансовый помощник для предпринимателей",
    "summary": "Провёл три интервью и составил анкету. По итогам исследования команда сосредоточилась на ИП, которые собирают отчёты вручную.",
    "role": "Руководитель команды из пяти человек",
    "tags": [
      "Интервью",
      "Опросы",
      "Сегментация"
    ],
    "stats": [
      [
        "10",
        "участников исследования"
      ],
      [
        "3",
        "интервью провёл лично"
      ],
      [
        "5",
        "человек в команде"
      ]
    ],
    "task": "Определить, кому полезен единый финансовый отчёт и какие источники данных он должен объединять.",
    "did": [
      "Распределил задачи и организовал работу команды.",
      "Подготовил анкету и лично провёл три интервью. Всего команда опросила десять предпринимателей."
    ],
    "result": "Команда предложила собирать в одном отчёте данные из банка, 1С и Excel. Спрос на сервис ещё предстоит проверить.",
    "doc": {
      "file": "files/docs/fin-analytics-case.pdf",
      "view": "view/fin-doc",
      "pages": 5,
      "download": "Михайлов_Антон_финаналитика_ИП_документ.pdf"
    },
    "deck": {
      "file": "files/decks/fin-analytics-deck.pdf",
      "view": "view/fin-deck",
      "pages": 11,
      "download": "Михайлов_Антон_финаналитика_ИП_презентация.pdf"
    },
    "links": []
  },
  {
    "id": "pet",
    "brand": "SQL",
    "kicker": "Интернет-магазин · Личный проект",
    "areas": [
      "ba",
      "marketing",
      "product"
    ],
    "title": "Что происходит между корзиной и покупкой",
    "summary": "Проанализировал 8,7 млн событий в PostgreSQL. Среди пользователей с просмотрами и добавлениями в корзину 74% не совершили покупку за период наблюдения.",
    "role": "Самостоятельный проект. Для кода на Python использовал ИИ.",
    "tags": [
      "PostgreSQL",
      "Когортный анализ",
      "A/B-тестирование"
    ],
    "stats": [
      [
        "8,7 млн",
        "событий"
      ],
      [
        "713 тыс.",
        "пользователей"
      ],
      [
        "74%",
        "без покупки в выбранной группе"
      ]
    ],
    "task": "Найти этап воронки, на котором стоит проверить гипотезу о возврате покупателей.",
    "did": [
      "Обработал данные в PostgreSQL и сравнил действия пользователей по когортам.",
      "Проверил изменение конверсии в Чёрную пятницу. Статистически значимого роста не обнаружил (p = 0,117).",
      "Оценил размер выборки для теста напоминаний о товарах в корзине."
    ],
    "result": "Предложил проверить напоминания. В расчёте 74% учитывались события одного пользователя за период, без проверки порядка действий и совпадения товара. Это не доля брошенных корзин.",
    "doc": {
      "label": "Отчёт",
      "file": "files/docs/pet-funnel-report.pdf",
      "view": "view/pet-doc",
      "pages": 6,
      "download": "Mikhailov_ecommerce.pdf"
    },
    "deck": null,
    "links": [
      {
        "label": "Код на GitHub",
        "href": "https://github.com/Anton9087/ecommerce-funnel-analysis"
      }
    ]
  }
];

const CERT_GROUPS = [
  { id: "events", title: "Конкурсы и школы" },
  { id: "practice", title: "Практика в компаниях" },
  { id: "data", title: "Данные и аналитика" },
  { id: "marketing", title: "Маркетинг и презентации" },
  { id: "webinars", title: "Вебинары НИУ ВШЭ" }
];
const CERTIFICATES = [
  { id: "initiative", group: "events", issuer: "Центр стратегических разработок", title: "Полуфиналист конкурса студенческих инициатив", year: "2026", note: "V Всероссийский конкурс студенческих инициатив. Номинация «Платформенная экономика».", file: "files/certs/initiative.pdf", img: "img/certs/initiative.webp" },
  { id: "kept", group: "events", issuer: "Kept и кейс-клуб РГУ нефти и газа имени И. М. Губкина", title: "Всероссийский кейс-чемпионат Kept", year: "2026", note: "Сертификат участника. Чемпионат проходил с 28 октября по 18 ноября 2026 года.", file: "files/certs/kept.pdf", img: "img/certs/kept.webp" },
  { id: "x5", group: "practice", issuer: "X5 Group", title: "Онлайн-практика по кейсу «Пакет»", year: "2026", note: "Дата окончания: 28.04.2026", file: "files/certs/x5-practice.pdf", img: "img/certs/x5-practice.webp", thumb: "img/certs/x5-practice-s.webp" },
  { group: "practice", issuer: "Альфа-Банк", title: "Онлайн-практика «Анализ данных»", year: "2025", note: "", file: "files/certs/alfa-practice.png", img: "img/certs/alfa-practice.webp", thumb: "img/certs/alfa-practice-s.webp" },
  { group: "practice", issuer: "Технологии Доверия", title: "«ТеДо-Сфера: управление талантами компании»", year: "2026", note: "Программа по управленческому консалтингу, 27 июля – 7 августа 2026", file: "files/certs/tedo.pdf", img: "img/certs/tedo.webp", thumb: "img/certs/tedo-s.webp" },
  { group: "practice", issuer: "Альфа-Банк", title: "Продуктовый менеджмент", year: "2026", note: "Обучение завершено 28.10.2026", file: "files/Альфа-Б. Продуктовый менеджмент.pdf", img: "img/certs/alfa-product.webp" },
  { group: "data", issuer: "Школа анализа данных Яндекса", title: "AI Analytics Week", year: "2026", note: "Интенсив с 23 по 27 ноября 2026 года.", file: "files/certs/yad-school-ai.pdf", img: "img/certs/yad-school-ai.webp", fileEn: "files/certs/yad-school-ai-en.pdf" },
  { group: "data", issuer: "Минцифры", title: "SQL: теория и практика, средний уровень", year: "", note: "Подтверждённая ИТ-компетенция, действителен до 05.09.2027", file: "files/certs/mincifry-sql.pdf", img: "img/certs/mincifry-sql.webp", thumb: "img/certs/mincifry-sql-s.webp" },
  { group: "data", issuer: "Минцифры", title: "Математическая статистика, базовый уровень", year: "", note: "Подтверждённая ИТ-компетенция, действителен до 09.10.2027", file: "files/certs/mincifry-matstat.pdf", img: "img/certs/mincifry-matstat.webp", thumb: "img/certs/mincifry-matstat-s.webp" },
  { group: "data", issuer: "Stepik", title: "Интерактивный тренажёр по SQL", year: "2026", note: "Выдан 29.09.2026", file: "files/certs/stepik-sql.pdf", img: "img/certs/stepik-sql.webp", thumb: "img/certs/stepik-sql-s.webp", verify: "https://stepik.org/cert/3355186" },
  { group: "data", issuer: "Stepik", title: "Основы визуализации данных в Excel", year: "2026", note: "Выдан 29.09.2026", file: "files/certs/stepik-excel.pdf", img: "img/certs/stepik-excel.webp", thumb: "img/certs/stepik-excel-s.webp", verify: "https://stepik.org/cert/3355278" },
  { group: "marketing", issuer: "IBM SkillsBuild", title: "Digital Marketing", year: "2026", note: "Выдан 09.10.2026", file: "files/certs/ibm-digital-marketing.pdf", img: "img/certs/ibm-digital-marketing.webp", thumb: "img/certs/ibm-digital-marketing-s.webp", verify: "https://www.credly.com/go/M7HQTPQU" },
  { group: "marketing", issuer: "VK Education", title: "«Новые медиа: SMM и digital-маркетинг»", year: "2026", note: "72 академических часа, 42 занятия", file: "files/certs/vk-smm.pdf", img: "img/certs/vk-smm.webp", thumb: "img/certs/vk-smm-s.webp" },
  { group: "marketing", issuer: "Stepik", title: "Дизайн презентаций", year: "2026", note: "Выдан 06.10.2026", file: "files/certs/stepik-design.pdf", img: "img/certs/stepik-design.webp", thumb: "img/certs/stepik-design-s.webp", verify: "https://stepik.org/cert/3360898" },
  { id: "vk", group: "events", issuer: "VK", title: "VK Case Champ 2026", year: "2026", note: "Диплом участника кейс-чемпионата.", file: "files/certs/vk-champ.pdf", img: "img/certs/vk-champ.webp" },
  { group: "events", issuer: "НИУ ВШЭ", title: "Школа социальных проектов", year: "2026", note: "Образовательный выезд с 20 по 23 ноября 2026 года.", file: "files/certs/hse-social.pdf", img: "img/certs/hse-social.webp" },
  { group: "webinars", issuer: "НИУ ВШЭ", title: "ИИ-сервисы для работы с современными текстами", year: "2026", note: "Вебинар, 24 ноября 2026 года.", file: "files/certs/hse-11.pdf", img: "img/certs/hse-11.webp" },
  { group: "webinars", issuer: "НИУ ВШЭ", title: "Профилактика преступлений в сфере ИКТ", year: "2026", note: "Вебинар, 1 декабря 2026 года.", file: "files/certs/hse-12.pdf", img: "img/certs/hse-12.webp" },
  { group: "webinars", issuer: "НИУ ВШЭ", title: "Инвестиции в недвижимость", year: "2026", note: "Вебинар, 18 ноября 2026 года.", file: "files/certs/hse-10.pdf", img: "img/certs/hse-10.webp" },
  { group: "webinars", issuer: "НИУ ВШЭ", title: "Как выбрать бизнес-идею?", year: "2026", note: "Вебинар Федерального методического центра по финансовой грамотности, 13 октября 2026", file: "files/certs/hse-business-idea.pdf", img: "img/certs/hse-business-idea.webp", thumb: "img/certs/hse-business-idea-s.webp" },
  { group: "webinars", issuer: "НИУ ВШЭ", title: "География населения через призму финансовой грамотности", year: "2026", note: "Вебинар Федерального методического центра по финансовой грамотности, 8 и 16 октября 2026", file: "files/certs/hse-geography-finlit.pdf", img: "img/certs/hse-geography-finlit.webp", thumb: "img/certs/hse-geography-finlit-s.webp" },
  { group: "webinars", issuer: "НИУ ВШЭ", title: "Практико-ориентированное обучение финансовой грамотности", year: "2026", note: "Вебинар Федерального методического центра по финансовой грамотности, 19 октября 2026", file: "files/certs/hse-finlit-teaching.pdf", img: "img/certs/hse-finlit-teaching.webp", thumb: "img/certs/hse-finlit-teaching-s.webp" },
  { group: "webinars", issuer: "НИУ ВШЭ", title: "Финансовая грамотность и математическая подготовка", year: "2026", note: "«Финансовая грамотность как фактор повышения уровня математической подготовки», 10 ноября 2026. Доступно изображение сертификата.", file: "img/certs/hse-4.webp", img: "img/certs/hse-4.webp" },
  { group: "webinars", issuer: "НИУ ВШЭ", title: "Искусство быть счастливым", year: "2026", note: "«Искусство быть счастливым — или как педагогу находиться в ресурсном состоянии», 27 октября 2026. Доступно изображение сертификата.", file: "img/certs/hse-5.webp", img: "img/certs/hse-5.webp" },
  { group: "webinars", issuer: "НИУ ВШЭ", title: "Подготовка к олимпиаде «Высшая проба»", year: "2026", note: "«Подготовка к отборочному этапу Всероссийской олимпиады школьников «Высшая проба» по профилю финансовая грамотность», 16 октября 2026. Доступно изображение сертификата.", file: "img/certs/hse-6.webp", img: "img/certs/hse-6.webp" },
  { group: "webinars", issuer: "НИУ ВШЭ", title: "Как мошенники вовлекают потерпевших в противоправную деятельность", year: "2026", note: "«Способы вовлечения потерпевших от мошенничества в противоправную деятельность», 5 ноября 2026. Доступно изображение сертификата.", file: "img/certs/hse-7.webp", img: "img/certs/hse-7.webp" },
  { group: "webinars", issuer: "НИУ ВШЭ", title: "Финансовая перемена", year: "2026", note: "«Финансовая перемена — навстречу успеху!», 22 октября 2026. Доступно изображение сертификата.", file: "img/certs/hse-8.webp", img: "img/certs/hse-8.webp" }
];
