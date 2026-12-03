import type {
  BenefitItem,
  LanguagePreview,
  PricingPlan,
} from '../types/landingType';

export const languagePreviews: LanguagePreview[] = [
  {
    code: 'EN',
    localePath: 'yourstore.com/en-us',
    title: 'Classic Leather Backpack',
    subtitle: 'Handcrafted · Free shipping',
    price: '$139.00',
  },
  {
    code: 'ES',
    localePath: 'yourstore.com/es-es',
    title: 'Mochila de Cuero Clásica',
    subtitle: 'Hecha a mano · Envío gratis',
    price: '129,00 €',
  },
  {
    code: 'FR',
    localePath: 'yourstore.com/fr-fr',
    title: 'Sac à Dos en Cuir Classique',
    subtitle: 'Fait main · Livraison gratuite',
    price: '129,00 €',
  },
  {
    code: 'DE',
    localePath: 'yourstore.com/de-de',
    title: 'Leder-Rucksack Classic',
    subtitle: 'Handgefertigt · Kostenloser Versand',
    price: '€129,00',
  },
  {
    code: 'JA',
    localePath: 'yourstore.com/ja-jp',
    title: 'クラシックレザーリュック',
    subtitle: 'ハンドメイド・送料無料',
    price: '¥20,900',
  },
  {
    code: 'PT',
    localePath: 'yourstore.com/pt-br',
    title: 'Mochila de Couro Clássica',
    subtitle: 'Feita à mão · Frete grátis',
    price: 'R$ 699,00',
  },
];

export const benefitItems: BenefitItem[] = [
  {
    id: 'sync',
    title: 'One-click storefront sync',
    description:
      'Connect your Shopify catalog once and translate product titles, descriptions, collections, and checkout copy in minutes. New products sync automatically.',
  },
  {
    id: 'seo',
    title: 'Multilingual SEO out of the box',
    description:
      'Versalo generates localized URLs, translated meta tags, image alt text, and clean hreflang tags so international buyers find your store on Google.',
  },
  {
    id: 'theme',
    title: 'Zero theme breakage',
    description:
      'Works natively with Shopify Markets and any Online Store 2.0 theme. No Liquid edits, no duplicated stores, and zero storefront slowdown.',
  },
];

export const starterPlan: PricingPlan = {
  badge: 'Most popular for growing stores',
  name: 'Starter',
  price: '$19/month',
  summary:
    'Everything you need to translate your Shopify catalog and launch in new markets.',
  features: [
    'Up to 30 translated languages',
    '10,000 translated words included',
    'Automatic product & collection sync',
    'Localized URLs, meta tags & hreflang',
    '14-day free trial, cancel anytime',
  ],
  ctaLabel: 'Start free trial',
};
