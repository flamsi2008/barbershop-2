export type Service = {
  name: string
  description: string
  duration: string
  price: number
}

export type ServiceCategory = {
  id: string
  title: string
  services: Service[]
}

export type GalleryItem = {
  src: string
  alt: string
  caption: string
}

export const barbershop = {
  name: 'Ремесло',
  tagline: 'Барбершоп',
  city: 'Київ',
  currency: '₴',

  hero: {
    eyebrow: 'Чоловічі стрижки та догляд',
    titleLines: ['Форма,', 'що говорить', 'за вас'],
    description:
      'Класичні та сучасні чоловічі стрижки, оформлення бороди й гоління небезпечною бритвою. Без поспіху — з увагою до кожної деталі.',
    image: {
      src: '/images/hero.webp',
      alt: 'Барбер підстригає клієнта ножицями у затемненому залі барбершопу',
    },
  },

  about: {
    title: 'Ремесло, а не конвеєр',
    text: 'Ми приділяємо кожному гостю стільки часу, скільки потрібно: консультація, підбір форми під тип волосся й риси обличчя, стрижка та укладка з порадами щодо домашнього догляду.',
  },

  serviceCategories: [
    {
      id: 'haircuts',
      title: 'Стрижки',
      services: [
        {
          name: 'Чоловіча стрижка',
          description: 'Консультація, миття голови, стрижка та укладка',
          duration: '60 хв',
          price: 700,
        },
        {
          name: 'Стрижка фейд',
          description: 'Плавний перехід машинкою з чіткою деталізацією',
          duration: '60 хв',
          price: 800,
        },
        {
          name: 'Стрижка машинкою',
          description: 'Одна або дві насадки, окантовка',
          duration: '30 хв',
          price: 450,
        },
        {
          name: 'Дитяча стрижка',
          description: 'Для хлопців до 12 років',
          duration: '45 хв',
          price: 500,
        },
      ],
    },
    {
      id: 'beard',
      title: 'Борода',
      services: [
        {
          name: 'Оформлення бороди',
          description: 'Моделювання форми, окантовка, догляд олією',
          duration: '40 хв',
          price: 500,
        },
        {
          name: 'Королівське гоління',
          description: 'Гарячі рушники, небезпечна бритва, бальзам після гоління',
          duration: '45 хв',
          price: 600,
        },
        {
          name: 'Тонування бороди',
          description: 'Маскування сивини з природним результатом',
          duration: '30 хв',
          price: 400,
        },
      ],
    },
    {
      id: 'combo',
      title: 'Комплекси',
      services: [
        {
          name: 'Стрижка + борода',
          description: 'Повний образ за один візит',
          duration: '90 хв',
          price: 1100,
        },
        {
          name: 'Батько + син',
          description: 'Дві стрижки поспіль',
          duration: '100 хв',
          price: 1100,
        },
        {
          name: 'Повний ритуал',
          description: 'Стрижка, гоління, догляд за обличчям',
          duration: '120 хв',
          price: 1500,
        },
      ],
    },
    {
      id: 'care',
      title: 'Догляд',
      services: [
        {
          name: 'Камуфляж сивини',
          description: 'Тонування волосся голови',
          duration: '30 хв',
          price: 450,
        },
        {
          name: 'Чорна маска',
          description: 'Очищення шкіри обличчя від чорних цяток',
          duration: '20 хв',
          price: 300,
        },
        {
          name: 'Воскова депіляція',
          description: 'Ніс або вуха',
          duration: '10 хв',
          price: 200,
        },
      ],
    },
  ] satisfies ServiceCategory[],

  gallery: [
    { src: '/images/work-1.webp', alt: 'Чоловік зі стрижкою скін-фейд у профіль', caption: 'Скін-фейд' },
    { src: '/images/work-2.webp', alt: 'Оформлення бороди небезпечною бритвою крупним планом', caption: 'Оформлення бороди' },
    { src: '/images/work-3.webp', alt: 'Чоловік із текстурованою укладкою помпадур', caption: 'Текстурований помпадур' },
    { src: '/images/work-4.webp', alt: 'Інструменти барбера на темному дереві', caption: 'Інструменти' },
    { src: '/images/work-5.webp', alt: 'Потилиця з чистим тейпер-фейдом', caption: 'Тейпер-фейд' },
    { src: '/images/work-6.webp', alt: 'Інтер’єр барбершопу зі шкіряним кріслом і латунними лампами', caption: 'Наш зал' },
  ] satisfies GalleryItem[],

  contacts: {
    address: 'вул. Велика Васильківська, 1',
    addressNote: 'Вхід з двору, 1 поверх',
    mapUrl: 'https://maps.google.com/?q=Київ,+вул.+Велика+Васильківська,+1',
    phone: '+380 00 000 00 00',
    phoneHref: 'tel:+380000000000',
    schedule: [
      { days: 'Пн — Пт', hours: '10:00 — 21:00' },
      { days: 'Сб', hours: '10:00 — 20:00' },
      { days: 'Нд', hours: '11:00 — 18:00' },
    ],
  },

  booking: {
    instagram: {
      label: 'Instagram',
      handle: '@remeslo.barber',
      url: 'https://instagram.com/remeslo.barber',
    },
    telegram: {
      label: 'Telegram',
      handle: '@remeslo_barber',
      url: 'https://t.me/remeslo_barber',
    },
  },

  navigation: [
    { label: 'Послуги', href: '#services' },
    { label: 'Роботи', href: '#gallery' },
    { label: 'Контакти', href: '#contacts' },
  ],
}

export type Barbershop = typeof barbershop
