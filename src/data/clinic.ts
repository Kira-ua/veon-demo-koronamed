// Facts for the homepage. Source: veon/client.json (ids in comments). Nothing here is invented.
export const note = "Розділ у розробці";

export const clinic = {
  name: "Клініка «Корона»",
  slogan: "На вершині медичних інновацій", // C-001
  address: "м. Львів, вул. Снопківська, 18", // C-004
  addressShort: "вул. Снопківська, 18",
  hours: ["Пн–Пт 8:00–19:00", "Сб 10:00–15:00"], // C-004 (by the clinic site)
  mapUrl: "https://goo.gl/maps/rD1CdCtnvDszoEYKA",
  phones: [
    { label: "+38 (068) 776 65 54", href: "tel:+380687766554" },
    { label: "+38 (050) 282 98 68", href: "tel:+380502829868" },
  ], // C-005
  mailto: "mailto:koronamed.lv@gmail.com",
  email: "koronamed.lv@gmail.com",
  license: "Ліцензія №03/0308-М від 03.08.2017", // C-003
  rating: { value: "5,0", reviews: "201 відгук", source: "doc.ua" }, // C-014
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/koronaclinic/" },
    { label: "Facebook", href: "https://www.facebook.com/Koronaclinic" },
    { label: "YouTube", href: "https://www.youtube.com/@koronaclinic" },
  ],
} as const;

export const primaryPhone = clinic.phones[0];

export const nav = [
  { href: "#directions", label: "Напрями" },
  { href: "#veins", label: "Лікування вен" },
  { href: "#surgery", label: "Хірургія" },
  { href: "#prices", label: "Ціни" },
  { href: "#doctors", label: "Лікарі" },
  { href: "#contacts", label: "Контакти" },
] as const;

/** Four key directions on the first screen (concept 5.7). */
export const keyDirections = [
  { href: "#veins", title: "Лікування вен", text: "ЕВЛК, РЧА, склеротерапія" },
  { href: "#surgery", title: "Хірургія одного дня", text: "Лапароскопія, проктологія" },
  { href: "#g-diagnostics", title: "Ендоскопія під сном", text: "Гастро- і колоноскопія" },
  { href: "#g-diagnostics", title: "Обстеження за 1 день", text: "Комплексне обстеження організму" },
] as const;

export interface Direction { name: string; detail?: string; key?: boolean }
export interface DirectionGroup { id: string; title: string; items: Direction[] }

/** All 18 directions (C-007), grouped (concept 5.1). Details: C-008, company.products_services. */
export const directionGroups: DirectionGroup[] = [
  {
    id: "g-surgery",
    title: "Хірургія",
    items: [
      { name: "Судинна хірургія", detail: "ЕВЛК, РЧА, екзерез підшкірних вен, склеротерапія", key: true },
      { name: "Загальна хірургія", detail: "Лапароскопія, хірургія одного дня", key: true },
      { name: "Пластична хірургія" },
      { name: "Проктологія" },
      { name: "Мамологія" },
    ],
  },
  {
    id: "g-diagnostics",
    title: "Діагностика",
    items: [
      { name: "Ендоскопія", detail: "Гастроскопія і колоноскопія під медикаментозним сном", key: true },
      { name: "Комплексне обстеження", detail: "Обстеження організму за 1 день", key: true },
      { name: "УЗД" },
    ],
  },
  {
    id: "g-consult",
    title: "Консультації спеціалістів",
    items: [
      { name: "Гінекологія" },
      { name: "Ендокринологія" },
      { name: "Гастроентерологія" },
      { name: "Урологія" },
      { name: "ЛОР" },
      { name: "Неврологія" },
      { name: "Кардіологія" },
      { name: "Ортопедія-травматологія" },
    ],
  },
  {
    id: "g-aesthetic",
    title: "Естетична медицина",
    items: [
      { name: "Косметологія", detail: "Догляд, філери, ботулінотерапія, масаж" },
      { name: "Дерматологія" },
    ],
  },
];

/** Vein methods (C-008). */
export const veinMethods: { abbr: string; name?: string }[] = [
  { abbr: "ЕВЛК", name: "Ендовенозна лазерна коагуляція" },
  { abbr: "РЧА", name: "Радіочастотна абляція" },
  { abbr: "Екзерез", name: "Екзерез підшкірних вен" },
  { abbr: "Склеротерапія" },
];

/** Day surgery list (C-008, C-009, company.products_services). */
export const surgeryItems = [
  { name: "Лапароскопічна хірургія", detail: "Зокрема лапароскопічна холецистектомія" },
  { name: "Проктологія", detail: "Лікування геморою та проктологічні втручання" },
  { name: "Мамологія", detail: "Консультації та операції" },
  { name: "Ендоскопія під медикаментозним сном", detail: "Гастроскопія і колоноскопія" },
] as const;

/** Prices (C-011, company.products_services). Currency is not shown on the clinic site: R-U11. */
export const prices: { name: string; detail?: string; value: string; unit?: string }[] = [
  { name: "Первинна консультація спеціаліста", value: "1300", unit: "грн" },
  { name: "Консультація професора", detail: "до 30 хв", value: "2000", unit: "грн" },
  { name: "Консультація акушера-гінеколога", value: "1500", unit: "грн" },
  { name: "Колоноскопія", value: "4000", unit: "грн" },
  { name: "Лапароскопічна холецистектомія", detail: "I категорія складності", value: "28 000", unit: "грн" },
  { name: "ЕКГ без трактування", value: "300", unit: "грн" },
  { name: "Пластична хірургія", value: "після консультації" },
];

/** Doctors: C-100…C-102, C-013. Portraits are frames from the clinic's YouTube videos. */
export const doctors = [
  { name: "Тарас Кіхтяк", role: "Головний лікар, судинний хірург", img: "doctor-kikhtiak", lead: true },
  { name: "Віктор Кемкін", role: "Пластичний хірург", img: "doctor-kemkin", lead: false },
  { name: "Остап Семків", role: "Лікар-отоларинголог", img: "doctor-semkiv", lead: false },
] as const;
