import { useMemo, useState } from 'react';
import { BillingCycle, PLANS, PlanId, Step1Answer, Step2Answer, Step3Answer } from './data/plans';
import { calculatePlan } from './utils/calculatePlan';
import { Simulator } from './components/Simulator';
import { LeadForm } from './components/LeadForm';
import './styles.css';

export function App() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [step1, setStep1] = useState<Step1Answer>('cross');
  const [step2, setStep2] = useState<Step2Answer>('dev');
  const [step3, setStep3] = useState<Step3Answer>('onboarding');
  const [headcount, setHeadcount] = useState<number>(0);
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('yearly');
  const [overridePlan, setOverridePlan] = useState<PlanId | null>(null);

  const calculation = useMemo(
    () => calculatePlan({ step1, step2, step3, headcount, billingCycle, overridePlan }),
    [step1, step2, step3, headcount, billingCycle, overridePlan]
  );

  const handleReset = () => {
    setOverridePlan(null);
    setStep(1);
  };

  const handleBackToSimulator = () => {
    setStep(1);
    document.getElementById('simulator')?.scrollIntoView({ behavior: 'smooth' });
  };

  const discountMultiplier = billingCycle === 'yearly' ? 0.8 : 1;

  return (
    <div className="page">
      <header className="header">
        <div className="brand-wrap">
          <div className="brand">TeamFlow</div>
          <span className="badge">春割 20%OFF</span>
        </div>
        <nav className="nav" aria-label="メインナビゲーション">
          <a href="#simulator">診断する</a>
          <a href="#plans">プラン比較</a>
          <a href="#lead-form" className="cta-sm">見積もりへ進む</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <p className="eyebrow">春の業務ツール導入キャンペーン</p>
          <h1>春のチーム立ち上げを、3問で最適プラン化。</h1>
          <p className="lead">
            利用人数と必要な運用レベルを選ぶだけで、推奨プランと月額概算を即算出。
            春割適用で初年度20%OFF・初期費用0円。
          </p>
          <div className="hero-actions">
            <a href="#simulator" className="btn-primary">今すぐ診断する</a>
            <a href="#plans" className="btn-secondary">プラン比較表を見る</a>
          </div>
        </section>

        <section id="simulator" className="section">
          <Simulator
            step={step}
            onStepChange={setStep}
            step1={step1}
            step2={step2}
            step3={step3}
            headcount={headcount}
            billingCycle={billingCycle}
            calculation={calculation}
            onChangeStep1={(v) => { setOverridePlan(null); setStep1(v); }}
            onChangeStep2={(v) => { setOverridePlan(null); setStep2(v); }}
            onChangeStep3={(v) => { setOverridePlan(null); setStep3(v); }}
            onChangeHeadcount={setHeadcount}
            onChangeBillingCycle={setBillingCycle}
            onReset={handleReset}
          />
        </section>

        <section id="plans" className="section">
          <div className="section-head">
            <h2>プラン比較</h2>
            <p>
              {billingCycle === 'yearly'
                ? '年額払い（春割20%OFF適用時）の1名あたり月額換算を表示しています。'
                : '月額払いの1名あたり単価を表示しています。'}
            </p>
          </div>
          <div className="plans-grid">
            {(Object.keys(PLANS) as PlanId[]).map((planId) => {
              const plan = PLANS[planId];
              const isRecommended = calculation.recommendedPlanId === planId;
              const isSelected = calculation.activePlanId === planId;
              const effectiveUnitPrice = Math.round(plan.unitPriceMonthly * discountMultiplier);

              return (
                <article
                  key={planId}
                  className={isSelected ? 'plan-card is-selected' : 'plan-card'}
                >
                  <div className="plan-badges">
                    {isRecommended && <span className="pill">診断推奨</span>}
                    {isSelected && <span className="pill pill-muted">選択中</span>}
                  </div>
                  <h3>{plan.name}</h3>
                  <p className="plan-tagline">{plan.tagline}</p>
                  <p className="price">
                    {effectiveUnitPrice.toLocaleString()}円 <span>/ 名・月（税抜）</span>
                  </p>
                  <ul className="feature-list">
                    {plan.features.map((f) => <li key={f}>{f}</li>)}
                  </ul>
                                    <button
                    type="button"
                    className={isSelected ? 'btn-primary full-width' : 'btn-secondary full-width'}
                    onClick={() => {
                      setOverridePlan(planId);
                      if (headcount <= 0) {
                        setStep(1);
                        document.getElementById('simulator')?.scrollIntoView({ behavior: 'smooth' });
                        return;
                      }
                      setStep(4);
                      document.getElementById('simulator')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    このプランで見積もる
                  </button>

                </article>
              );
            })}
          </div>
        </section>

        <section id="lead-form" className="section">
          <LeadForm
            planName={PLANS[calculation.activePlanId].name}
            headcount={headcount}
            billingCycle={billingCycle}
            monthlyEstimate={calculation.monthlyAfterDiscount}
            onBackToSimulator={handleBackToSimulator}
          />
        </section>

              <footer className="site-footer">
        <div className="container footer-inner">
          <p className="footer-note">
            ※ 概算算出およびフォーム送信はポートフォリオ用のデモ仕様です。
          </p>
          <p className="footer-brand">TeamFlow — 料金シミュレーターデモ</p>
          <nav className="footer-nav" aria-label="フッターナビゲーション">
            <a href="#simulator">シミュレーター</a>
            <a href="#plans">プラン比較</a>
            <a href="#lead-form">お問い合わせ</a>
          </nav>
        </div>
      </footer>

      </main>
    </div>
  );
}
