// Promo banners shown across the site.
// Image sizes:
//   variant 'promo' -> desktop 1920 x 600,  mobile 1080 x 1350 (4:5)
//   variant 'strip' -> desktop 1920 x 400,  mobile 1080 x 720
// Images must NOT contain text. Headline, copy and button are rendered as HTML (bilingual, SEO friendly).
// To swap a banner: replace the two files in /public/images/banners/ with the same names, or edit the paths below.
// Set active: false to hide a banner without deleting it.

export type BannerPlacement = 'home-top' | 'home-catering' | 'contact' | 'menu' | 'catering'

export type Banner = {
  placement: BannerPlacement
  variant: 'promo' | 'strip'
  active: boolean
  desktopImage: string
  mobileImage: string
  altEn: string
  altNl: string
  eyebrowEn: string
  eyebrowNl: string
  headingEn: string
  headingNl: string
  textEn: string
  textNl: string
  ctaLabelEn: string
  ctaLabelNl: string
  ctaSlug: string
}

export const banners: Banner[] = [
  {
    placement: 'home-top',
    variant: 'promo',
    active: false,
    desktopImage: '/images/banners/home-top-desktop.jpg',
    mobileImage: '/images/banners/home-top-mobile.jpg',
    altEn: 'Festive Indian dinner at Chopras Indian Restaurant in Den Haag',
    altNl: 'Feestelijk Indiaas diner bij Chopras Indian Restaurant in Den Haag',
    eyebrowEn: 'Festive season',
    eyebrowNl: 'Feestdagen',
    headingEn: 'Celebrate Christmas and New Year with us',
    headingNl: 'Vier Kerst en Oud en Nieuw bij ons',
    textEn: 'Private hall for 25 to 50 guests with halal Indian catering at Leyweg 986.',
    textNl: 'Privé feestzaal voor 25 tot 50 gasten met halal Indiase catering aan de Leyweg 986.',
    ctaLabelEn: 'Book your party',
    ctaLabelNl: 'Boek uw feest',
    ctaSlug: 'feestzaal-den-haag',
  },
  {
    placement: 'home-catering',
    variant: 'promo',
    active: false,
    desktopImage: '/images/banners/home-catering-desktop.jpg',
    mobileImage: '/images/banners/home-catering-mobile.jpg',
    altEn: 'Indian catering buffet by Chopras Indian Restaurant for events in Den Haag',
    altNl: 'Indiaas cateringbuffet door Chopras Indian Restaurant voor evenementen in Den Haag',
    eyebrowEn: 'Catering and events',
    eyebrowNl: 'Catering en evenementen',
    headingEn: 'Indian catering for every occasion',
    headingNl: 'Indiase catering voor elke gelegenheid',
    textEn: 'Weddings, birthdays and corporate events across Den Haag. Fully halal certified.',
    textNl: 'Bruiloften, verjaardagen en bedrijfsevenementen in Den Haag. Volledig halal gecertificeerd.',
    ctaLabelEn: 'Request a free quote',
    ctaLabelNl: 'Vraag een offerte aan',
    ctaSlug: 'catering',
  },
  {
    placement: 'contact',
    variant: 'strip',
    active: false,
    desktopImage: '/images/banners/contact-desktop.jpg',
    mobileImage: '/images/banners/contact-mobile.jpg',
    altEn: 'Private event hall at Chopras Indian Restaurant, Leyweg 986, Den Haag',
    altNl: 'Privé feestzaal bij Chopras Indian Restaurant, Leyweg 986, Den Haag',
    eyebrowEn: 'Private events',
    eyebrowNl: 'Privé evenementen',
    headingEn: 'Planning a party for 25 to 50 guests?',
    headingNl: 'Een feest plannen voor 25 tot 50 gasten?',
    textEn: 'Our feestzaal combines a private venue with Indian catering under one roof.',
    textNl: 'Onze feestzaal combineert een privélocatie met Indiase catering onder één dak.',
    ctaLabelEn: 'View the feestzaal',
    ctaLabelNl: 'Bekijk de feestzaal',
    ctaSlug: 'feestzaal-den-haag',
  },
  {
    placement: 'menu',
    variant: 'strip',
    active: false,
    desktopImage: '/images/banners/menu-desktop.jpg',
    mobileImage: '/images/banners/menu-mobile.jpg',
    altEn: 'Butter chicken, dish of the month at Chopras Indian Restaurant Den Haag',
    altNl: 'Butter chicken, gerecht van de maand bij Chopras Indian Restaurant Den Haag',
    eyebrowEn: 'Dish of the month',
    eyebrowNl: 'Gerecht van de maand',
    headingEn: 'Our signature butter chicken',
    headingNl: 'Onze kenmerkende butter chicken',
    textEn: 'Halal chicken in a rich tomato and cream sauce, made fresh daily.',
    textNl: 'Halal kip in een rijke saus van tomaat en room, dagelijks vers bereid.',
    ctaLabelEn: 'Discover the dish',
    ctaLabelNl: 'Ontdek het gerecht',
    ctaSlug: 'butter-chicken-den-haag',
  },
  {
    placement: 'catering',
    variant: 'promo',
    active: false,
    desktopImage: '/images/banners/catering-desktop.jpg',
    mobileImage: '/images/banners/catering-mobile.jpg',
    altEn: 'Indian wedding catering setup by Chopras Indian Restaurant in Den Haag',
    altNl: 'Indiase bruiloftscatering door Chopras Indian Restaurant in Den Haag',
    eyebrowEn: 'Wedding catering',
    eyebrowNl: 'Bruiloftscatering',
    headingEn: 'Nikah, walima and wedding receptions',
    headingNl: 'Nikah, walima en bruiloftsrecepties',
    textEn: 'Fully halal Indian wedding catering, delivered hot and served by our team.',
    textNl: 'Volledig halal Indiase bruiloftscatering, warm bezorgd en geserveerd door ons team.',
    ctaLabelEn: 'Plan your wedding menu',
    ctaLabelNl: 'Plan uw bruiloftsmenu',
    ctaSlug: 'indian-wedding-catering-den-haag',
  },
]
