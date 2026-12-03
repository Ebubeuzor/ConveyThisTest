export interface LayoutProps {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
}

export interface LanguagePreview {
  code: string;
  localePath: string;
  title: string;
  subtitle: string;
  price: string;
}

export interface BenefitItem {
  id: 'sync' | 'seo' | 'theme';
  title: string;
  description: string;
}

export interface PricingPlan {
  badge: string;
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
  metaText: string;
  previews: LanguagePreview[];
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
}
