export type PlanId = 'starter' | 'growth' | 'enterprise';
export type BillingCycle = 'yearly' | 'monthly';

export type Step1Answer = 'sharing' | 'cross' | 'audit';
export type Step2Answer = 'none' | 'dev' | 'enterprise_auth';
export type Step3Answer = 'self' | 'onboarding' | 'dedicated';

export interface PlanSpec {
  id: PlanId;
  name: string;
  tagline: string;
  unitPriceMonthly: number;
  features: string[];
}

export const PLANS: Record<PlanId, PlanSpec> = {
  starter: {
    id: 'starter',
    name: 'Starter',
    tagline: '小規模チームのタスク共有と素早い立ち上げに',
    unitPriceMonthly: 600,
    features: ['基本タスク・ドキュメント', '月間5GBストレージ', 'メールサポート'],
  },
  growth: {
    id: 'growth',
    name: 'Growth',
    tagline: '複数プロジェクトと外部連携を回す成長チームに',
    unitPriceMonthly: 1200,
    features: ['横断ボード・権限管理', 'Slack/Git連携', 'チャットサポート'],
  },
  enterprise: {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: '監査ログ・SSO・専任支援が必要な組織に',
    unitPriceMonthly: 2400,
    features: ['SAML SSO・監査ログ', 'API・カスタムSLA', '専任サクセス担当'],
  },
};

export const STEP_OPTIONS = {
  step1: [
    { id: 'sharing' as const, label: '情報共有・タスク管理', score: 0 },
    { id: 'cross' as const, label: 'プロジェクト横断', score: 2 },
    { id: 'audit' as const, label: 'セキュリティ・監査重視', score: 5 },
  ],
  step2: [
    { id: 'none' as const, label: 'ほぼなし', score: 0 },
    { id: 'dev' as const, label: 'チャット・Git連携', score: 2 },
    { id: 'enterprise_auth' as const, label: 'SSO・API・独自権限', score: 5 },
  ],
  step3: [
    { id: 'self' as const, label: 'セルフ導入', score: 0 },
    { id: 'onboarding' as const, label: 'オンボーディング支援', score: 1 },
    { id: 'dedicated' as const, label: '専任担当', score: 3 },
  ],
};