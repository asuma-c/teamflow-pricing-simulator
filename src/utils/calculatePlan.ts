import {
  BillingCycle,
  PLANS,
  PlanId,
  STEP_OPTIONS,
  Step1Answer,
  Step2Answer,
  Step3Answer,
} from '../data/plans';

export interface SimulatorInput {
  step1: Step1Answer;
  step2: Step2Answer;
  step3: Step3Answer;
  headcount: number;
  billingCycle: BillingCycle;
  overridePlan?: PlanId | null;
}

export interface CalculationResult {
  recommendedPlanId: PlanId;
  activePlanId: PlanId;
  unitPrice: number;
  monthlyBeforeDiscount: number;
  monthlyAfterDiscount: number;
  discountRate: number;
  hasOnboardingBonus: boolean;
  benefits: string[];
  reason: string;
}

export function calculatePlan(input: SimulatorInput): CalculationResult {
  const safeHeadcount = Math.min(200, Math.max(1, Math.round(input.headcount)));

  const s1 = STEP_OPTIONS.step1.find((o) => o.id === input.step1)?.score ?? 0;
  const s2 = STEP_OPTIONS.step2.find((o) => o.id === input.step2)?.score ?? 0;
  const s3 = STEP_OPTIONS.step3.find((o) => o.id === input.step3)?.score ?? 0;
  const totalScore = s1 + s2 + s3;

  let recommendedPlanId: PlanId = 'starter';
  if (totalScore >= 7 || safeHeadcount >= 100) {
    recommendedPlanId = 'enterprise';
  } else if (totalScore >= 3 || safeHeadcount >= 25) {
    recommendedPlanId = 'growth';
  }

  const activePlanId = input.overridePlan ?? recommendedPlanId;
  const plan = PLANS[activePlanId];

  const monthlyBeforeDiscount = plan.unitPriceMonthly * safeHeadcount;
  const discountRate = input.billingCycle === 'yearly' ? 0.2 : 0;
  const monthlyAfterDiscount = Math.round(monthlyBeforeDiscount * (1 - discountRate));

  const supportBenefit =
    input.step3 === 'dedicated'
      ? '専任担当が移行計画から部門展開まで伴走'
      : input.step3 === 'onboarding'
        ? '初期セットアップとテンプレート整備をオンライン支援'
        : '最短当日からセルフガイドで迷わず開始可能';

  const benefits = [
    supportBenefit,
    `${safeHeadcount}名分の権限・進捗を一元化し属人化を防止`,
    input.billingCycle === 'yearly'
      ? '春割20%OFFと初期費用0円で初年度コストを圧縮'
      : '利用人数に合わせて柔軟にスケール可能',
  ];

  const reason =
    activePlanId === 'enterprise'
      ? 'セキュリティ要件または大規模運用のためEnterpriseが適合します。'
      : activePlanId === 'growth'
        ? '横断管理や外部連携のバランスに優れたGrowthが最適です。'
        : 'まずは低コストで始められるStarterが無理のない選択です。';

  return {
    recommendedPlanId,
    activePlanId,
    unitPrice: plan.unitPriceMonthly,
    monthlyBeforeDiscount,
    monthlyAfterDiscount,
    discountRate,
    hasOnboardingBonus: safeHeadcount >= 30,
    benefits,
    reason,
  };
}