/**
 * Centralized configuration for the SimpleBooks official website.
 * Update DOWNLOAD_URL, contact channels, social links, legal URLs,
 * and pricing values here without modifying page components.
 */

/** Single centralized Android APK download link. */
export const DOWNLOAD_URL =
  'https://drive.google.com/file/d/1A9_zX-Cwyvn92EkZcAwmoiAfYVXdlMPc/view?usp=sharing';

export type AppScreenId =
  | 'overview'
  | 'transactions'
  | 'quick-actions'
  | 'inventory'
  | 'ai-assistant';

export interface AppScreenItem {
  id: AppScreenId;
  label: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface PricingTier {
  id: string;
  name: string;
  priceEtb: number;
  billingPeriod: string;
  target: string;
  recommended: boolean;
  features: string[];
  ctaLabel: string;
}

export interface FounderProfile {
  name: string;
  initials: string;
  role: string;
  focus: string;
  highlights: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const COMPANY_INFO = {
  brandName: 'SimpleBooks',
  tagline: 'Know Your Numbers. Grow Your Business.',
  positioning: 'Simple financial intelligence empowering Ethiopian small businesses.',
  location: 'Addis Ababa, Ethiopia',
  mission:
    'Empower Ethiopian small businesses with simple digital tools that help them understand their finances, manage operations, and make better business decisions.',

  /** Verified official contact channels. */
  email: 'simplebooks6@gmail.com' as string | null,
  phone: '+251-9216-469-67' as string | null,
  privacyPolicyUrl: null as string | null,
  termsUrl: null as string | null,

  socials: [
    { id: 'tiktok', label: 'TikTok', url: 'https://tiktok.com/@simple.book0' as string | null },
    { id: 'instagram', label: 'Instagram', url: 'https://instagram.com/simple.book.1/' as string | null },
  ],
} as const;

export const APP_SCREENS: AppScreenItem[] = [
  {
    id: 'overview',
    label: 'Overview',
    title: 'Financial Overview',
    subtitle: 'Cleaned-up UI Preview · Sample Shop',
    description:
      'See monthly net profit, gross profit, cash balance, bank balance, and sales-vs-expenses performance at a glance.',
  },
  {
    id: 'transactions',
    label: 'Transactions',
    title: 'Transactions & Activity',
    subtitle: 'Cleaned-up UI Preview · Sample Shop',
    description:
      'Search and filter sales, purchases, expenses, and customer credit entries with instant sales and outflow totals.',
  },
  {
    id: 'quick-actions',
    label: 'Quick Actions',
    title: 'One-Tap Recording',
    subtitle: 'Cleaned-up UI Preview · Sample Shop',
    description:
      'Add a sale, purchase, expense, product, customer payment, or supplier payment in seconds from the Create button.',
  },
  {
    id: 'inventory',
    label: 'Inventory',
    title: 'Stock & Inventory Health',
    subtitle: 'Cleaned-up UI Preview · Sample Shop',
    description:
      'Monitor inventory valuation, stock health breakdown, low-stock alerts, and winning vs. slow-moving items.',
  },
  {
    id: 'ai-assistant',
    label: 'AI Assistant',
    title: 'AI Financial Assistant',
    subtitle: 'Cleaned-up UI Preview · Sample Shop',
    description:
      'Switch between Text Chat and Voice Live modes to ask about profit, low stock, and outstanding customer debts.',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    priceEtb: 499,
    billingPeriod: 'ETB/month',
    target: 'Micro shops and sole retailers.',
    recommended: false,
    features: [
      'Income and expense tracking',
      'Basic sales records',
      'Basic inventory tracking',
      'Customer debt tracking',
    ],
    ctaLabel: 'Choose Starter',
  },
  {
    id: 'growth',
    name: 'Growth',
    priceEtb: 999,
    billingPeriod: 'ETB/month',
    target: 'Growing small businesses.',
    recommended: true,
    features: [
      'Everything in Starter',
      'Profit and loss reports',
      'Cash flow reports',
      'Inventory performance AI',
      'AI financial assistant',
    ],
    ctaLabel: 'Choose Growth',
  },
  {
    id: 'business-pro',
    name: 'Business Pro',
    priceEtb: 1799,
    billingPeriod: 'ETB/month',
    target: 'Larger multi-category shops.',
    recommended: false,
    features: [
      'Everything in Growth',
      'Advanced analytics',
      'Multi-user capabilities',
      'Priority customer support',
    ],
    ctaLabel: 'Choose Business Pro',
  },
];

export const EARLY_TRACTION = {
  periodLabel: 'Initial 5-day field-sales period in Addis Ababa',
  metrics: [
    { value: 10, suffix: '', label: 'Live shops using SimpleBooks daily' },
    { value: 7, suffix: '', label: 'Paying users' },
    { value: 3, suffix: '', label: 'Free trials' },
    { value: 5, suffix: ' days', label: 'Field sales activity period' },
  ],
} as const;

export const MARKET_OPPORTUNITY = [
  {
    value: '2M+',
    title: 'Ethiopian MSMEs',
    category: 'Total Addressable Market',
    note: 'Company market estimate',
  },
  {
    value: '350,000',
    title: 'Urban Shops',
    category: 'Serviceable Addressable Market',
    note: 'Company market estimate',
  },
  {
    value: '2,200',
    title: 'Businesses',
    category: 'Three-Year Target',
    note: 'Company growth target',
  },
] as const;

export const FOUNDERS: FounderProfile[] = [
  {
    name: 'Yosef Addisu',
    initials: 'YA',
    role: 'Co-Founder & CEO',
    focus: 'Business & Finance',
    highlights: [
      'Accounting & Finance, Unity University.',
      'Financial and bookkeeping strategy.',
      'Business development.',
      'Product prototyping.',
    ],
  },
  {
    name: 'Yamlak Fekadu',
    initials: 'YF',
    role: 'Co-Founder & Head of Tech Ops',
    focus: 'Systems & Operations',
    highlights: [
      'Hardware and networking infrastructure.',
      'System deployment and technical reliability.',
      'Operational execution and coordination.',
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'what-is-simplebooks',
    question: 'What is SimpleBooks?',
    answer:
      'SimpleBooks is a mobile financial intelligence and bookkeeping app built for Ethiopian small businesses in Addis Ababa and beyond. It turns daily sales, expenses, inventory, and customer credit into clear reports and actionable guidance.',
  },
  {
    id: 'pricing-plans',
    question: 'How much does SimpleBooks cost?',
    answer:
      'SimpleBooks offers three transparent monthly plans in Ethiopian Birr: Starter at 499 ETB/month for micro shops, Growth at 999 ETB/month for growing small businesses, and Business Pro at 1,799 ETB/month for larger multi-category shops.',
  },
  {
    id: 'amharic-offline',
    question: 'Does it support Amharic and work offline?',
    answer:
      'Yes. SimpleBooks includes full Amharic language support tailored to local Ethiopian business workflows, along with offline-friendly synchronization so you can keep recording transactions even when your connection drops.',
  },
  {
    id: 'ai-features',
    question: 'What can the AI financial assistant do?',
    answer:
      'Included starting in the Growth plan (999 ETB/month), the integrated AI financial assistant and inventory performance AI help you quickly check profit, identify low or out-of-stock items, review slow-moving stock, and see what customers owe you.',
  },
  {
    id: 'stock-and-debts',
    question: 'Can I track inventory alerts and customer debts?',
    answer:
      'Yes. SimpleBooks helps you track products, receive real-time stock alerts for low or out-of-stock items, and record unpaid customer debts so credit sales are never forgotten.',
  },
  {
    id: 'financial-reports',
    question: 'Does SimpleBooks generate automated financial reports?',
    answer:
      'Yes. SimpleBooks automatically turns your daily records into profit and loss statements and cash flow reports, helping you understand your real margins rather than guessing from cash in hand.',
  },
  {
    id: 'who-built-it',
    question: 'Who is behind SimpleBooks?',
    answer:
      'SimpleBooks is based in Addis Ababa, Ethiopia and was co-founded by Yosef Addisu (Co-Founder & CEO, Business & Finance) and Yamlak Fekadu (Co-Founder & Head of Tech Ops).',
  },
  {
    id: 'how-to-download',
    question: 'How do I download the SimpleBooks Android app?',
    answer:
      'Click any Download SimpleBooks button on this website to open the official SimpleBooks Android APK download link on Google Drive. Once downloaded, open the file on your Android phone to install it.',
  },
];

export const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Showcase', href: '#showcase' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Team', href: '#team' },
] as const;

export function formatCurrentCalendarDate(): string {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());
}
