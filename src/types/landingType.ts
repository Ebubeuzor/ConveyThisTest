export interface LayoutProps {
  lang?: string;
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
}

export interface LanguagePreview {
  code: string;
  label: string;
  localePath: string;
  title: string;
  subtitle: string;
  price: string;
}

export interface BenefitItem {
  number: string;
  title: string;
  description: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  summary: string;
  features: string[];
  ctaLabel: string;
}

export interface HeroProps {
  eyebrow: string;
  headline: string;
  subheadline: string;
  primaryCta: string;
  secondaryCta: string;
  metaText: string;
  previews: LanguagePreview[];
  extraLanguages: string[];
  previewLabel: string;
  moreLabel: string;
  lessLabel: string;
  defaultCode?: string;
}

export interface BenefitsProps {
  kicker: string;
  heading: string;
  items: BenefitItem[];
}

export interface PricingProps {
  kicker: string;
  heading: string;
  plan: PricingPlan;
}

export interface SignupFormProps {
  kicker: string;
  heading: string;
  subheading: string;
  nameLabel: string;
  namePlaceholder: string;
  nameError: string;
  emailLabel: string;
  emailPlaceholder: string;
  emailError: string;
  submitLabel: string;
  successMessage: string;
}

export interface LocaleContent {
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
  nav: {
    benefits: string;
    pricing: string;
    cta: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    metaText: string;
    previewLabel: string;
    moreLanguagesLabel: string;
    lessLanguagesLabel: string;
  };
  benefits: {
    kicker: string;
    heading: string;
    items: BenefitItem[];
  };
  pricing: {
    kicker: string;
    heading: string;
    plan: PricingPlan;
  };
  signup: {
    kicker: string;
    heading: string;
    subheading: string;
    nameLabel: string;
    namePlaceholder: string;
    nameError: string;
    emailLabel: string;
    emailPlaceholder: string;
    emailError: string;
    submitLabel: string;
    successMessage: string;
  };
  footer: {
    brand: string;
    tagline: string;
  };
  preview: LanguagePreview;
}
