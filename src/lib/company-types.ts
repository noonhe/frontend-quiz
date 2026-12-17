export type CompanyId =
  | 'google'
  | 'meta'
  | 'amazon'
  | 'apple'
  | 'microsoft'
  | 'netflix'
  | 'stripe'
  | 'uber'
  | 'airbnb'
  | 'spotify'
  | 'shopify'
  | 'linkedin'
  | 'github'
  | 'atlassian'
  | 'adobe'
  | 'salesforce'
  | 'cloudflare'
  | 'figma'
  | 'notion'
  | 'discord'
  | 'dropbox'
  | 'bloomberg'
  | 'x'
  | 'tiktok'
  | 'paypal'
  | 'intuit'
  | 'ibm'
  | 'oracle'
  | 'sap'
  | 'cisco'
  | 'twilio'
  | 'datadog'
  | 'mongodb'
  | 'elastic'
  | 'zoom'
  | 'reddit'
  | 'pinterest'
  | 'snap'
  | 'block'
  | 'coinbase';

export type CompanyPromptTopic =
  | 'javascript'
  | 'typescript'
  | 'frontend-architecture'
  | 'performance'
  | 'css-html'
  | 'system-design'
  | 'behavioral'
  | 'coding';

export interface CompanyInterviewPrompt {
  id: string;
  company: CompanyId;
  topic: CompanyPromptTopic;
  role: string;
  prompt: string;
  focus: string;
}

export const COMPANY_LABELS: Record<CompanyId, string> = {
  google: 'Google',
  meta: 'Meta',
  amazon: 'Amazon',
  apple: 'Apple',
  microsoft: 'Microsoft',
  netflix: 'Netflix',
  stripe: 'Stripe',
  uber: 'Uber',
  airbnb: 'Airbnb',
  spotify: 'Spotify',
  shopify: 'Shopify',
  linkedin: 'LinkedIn',
  github: 'GitHub',
  atlassian: 'Atlassian',
  adobe: 'Adobe',
  salesforce: 'Salesforce',
  cloudflare: 'Cloudflare',
  figma: 'Figma',
  notion: 'Notion',
  discord: 'Discord',
  dropbox: 'Dropbox',
  bloomberg: 'Bloomberg',
  x: 'X',
  tiktok: 'TikTok',
  paypal: 'PayPal',
  intuit: 'Intuit',
  ibm: 'IBM',
  oracle: 'Oracle',
  sap: 'SAP',
  cisco: 'Cisco',
  twilio: 'Twilio',
  datadog: 'Datadog',
  mongodb: 'MongoDB',
  elastic: 'Elastic',
  zoom: 'Zoom',
  reddit: 'Reddit',
  pinterest: 'Pinterest',
  snap: 'Snap',
  block: 'Block',
  coinbase: 'Coinbase',
};

export const COMPANY_TOPIC_LABELS: Record<CompanyPromptTopic, string> = {
  javascript: 'JavaScript',
  typescript: 'TypeScript',
  'frontend-architecture': 'Frontend architecture',
  performance: 'Performance',
  'css-html': 'HTML / CSS',
  'system-design': 'System design',
  behavioral: 'Behavioral',
  coding: 'Coding',
};
