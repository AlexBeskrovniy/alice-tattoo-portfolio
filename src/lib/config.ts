export type NavItem = {
    label: string;
    href: string;
    num?: string;       // e.g. "I", "II" for stylized navs
    external?: boolean;
}

export const SITE = {
    name: 'Бью Лежачего',
    defaultTitle: 'Бью Лежачего - студия тату',
    defaultDescription: 'Частная студия художественной татуировки.',
} as const;

export const SECTIONS = {
    hero: 'hero',
    gallery: 'gallery',
    about: 'about',
    contact: 'contact',
    faq: 'faq'
} as const;

export const MAIN_NAV: NavItem[] = [
    { num: 'I',   label: 'Галлерея',   href: `#${SECTIONS.gallery}` },
    { num: 'II',  label: 'Инфо',   href: `#${SECTIONS.about}` },
    { num: 'III',  label: 'Контакты', href: `#${SECTIONS.contact}` },
    { num: 'IV', label: 'Вопросы',   href: `#${SECTIONS.faq}` },
];

export const SOCIAL_NAV: NavItem[] = [
    { label: 'Telegram',  href: 'https://t.me/...', external: true },
    { label: 'Instagram', href: 'https://instagram.com/...', external: true },
];
