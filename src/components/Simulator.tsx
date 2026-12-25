import { useState } from 'react';
import {
  BillingCycle,
  PLANS,
  STEP_OPTIONS,
  Step1Answer,
  Step2Answer,
  Step3Answer,
} from '../data/plans';
import { CalculationResult } from '../utils/calculatePlan';

interface SimulatorProps {
  step: 1 | 2 | 3 | 4;
  onStepChange: (step: 1 | 2 | 3 | 4) => void;
  step1: Step1Answer;
  step2: Step2Answer;
  step3: Step3Answer;
  headcount: number;
  billingCycle: BillingCycle;
  calculation: CalculationResult;
  onChangeStep1: (value: Step1Answer) => void;
  onChangeStep2: (value: Step2Answer) => void;
  onChangeStep3: (value: Step3Answer) => void;
  onChangeHeadcount: (value: number) => void;
  onChangeBillingCycle: (value: BillingCycle) => void;
  onReset: () => void;
}

const HEADCOUNT_PRESETS = [10, 30, 100];

export function Simulator({
  step,
  onStepChange,
  step1,
  step2,
  step3,
  headcount,
  billingCycle,
  calculation,
  onChangeStep1,
  onChangeStep2,
  onChangeStep3,
  onChangeHeadcount,
  onChangeBillingCycle,
  onReset,
}: SimulatorProps) {
  const [copied, setCopied] = useState(false);
  const [headcountError, setHeadcountError] = useState(false);
  const activePlan = PLANS[calculation.activePlanId];
  const progressPercent = (step / 4) * 100;


  const handleHeadcountChange = (value: number) => {
    onChangeHeadcount(value);
    if (value > 0) {
      setHeadcountError(false);
    }
  };

  const handleShowResult = () => {
    if (headcount <= 0) {
      setHeadcountError(true);
      console.log('set error true');
      return;
    }
    setHeadcountError(false);
    onStepChange(4);
  };

  const summaryText = [
  `【TeamFlow 概算見積もり】`,
  `推奨/選択プラン: ${activePlan.name}`,
  `利用人数: ${headcount}名`,
  `支払いサイクル: ${billingCycle === 'yearly' ? '年額（春割20%OFF）' : '月額'}`,
  `月額概算: ${calculation.monthlyAfterDiscount.toLocaleString()}円（税抜）`,
].join('\n');

const handleCopyEstimate = async () => {
  try {
    await navigator.clipboard.writeText(summaryText);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  } catch {
    setCopied(false);
  }
};



  return (
    <div className="card simulator-card">
      <div className="sim-header">
        <div>
          <h2>診断＆料金シミュレーター</h2>
          <p>3つの質問と人数スライダーで、推奨プランと月額概算を計算します。</p>
        </div>
        <div className="billing-toggle" role="group" aria-label="支払いサイクル">
          <button
            type="button"
            className={billingCycle === 'yearly' ? 'toggle-btn is-active' : 'toggle-btn'}
            onClick={() => onChangeBillingCycle('yearly')}
          >
            年額（20%OFF）
          </button>
          <button
            type="button"
            className={billingCycle === 'monthly' ? 'toggle-btn is-active' : 'toggle-btn'}
            onClick={() => onChangeBillingCycle('monthly')}
          >
            月額
          </button>
        </div>
      </div>

      <div className="progress-wrap">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
        </div>
      </div>

      {step < 4 && (
        <>
          <div className="headcount-box">
                        <div className="headcount-top">
              <label htmlFor="headcount-range">利用人数（必須）</label>
              <strong>{headcount}名</strong>
            </div>
            {headcountError && (
              <p className="required-note" role="alert">
                ※ 概算算出のため利用人数の選択が必須です。
              </p>
            )}
            <input
              id="headcount-range"
              type="range"
              min={0}
              max={200}
              value={headcount}
              onChange={(e) => handleHeadcountChange(Number(e.target.value))}
            />
            <div className="preset-row">
              {HEADCOUNT_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className={headcount === preset ? 'chip is-active' : 'chip'}
                  onClick={() => handleHeadcountChange(preset)}
                >
                  {preset}名
                </button>
              ))}
              {calculation.hasOnboardingBonus && (
                <span className="bonus-note">30名以上特典：オンボーディング支援対象</span>
              )}
            </div>
          </div>

          <fieldset className="question-group">
            <legend>Step 1：主な利用目的は？</legend>
            <div className="option-grid">
              {STEP_OPTIONS.step1.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={step1 === option.id}
                  className={step1 === option.id ? 'option-card is-selected' : 'option-card'}
                  onClick={() => onChangeStep1(option.id)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="question-group">
            <legend>Step 2：外部連携の必要度は？</legend>
            <div className="option-grid">
              {STEP_OPTIONS.step2.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={step2 === option.id}
                  className={step2 === option.id ? 'option-card is-selected' : 'option-card'}
                  onClick={() => onChangeStep2(option.id)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="question-group">
            <legend>Step 3：導入サポートの希望は？</legend>
            <div className="option-grid">
              {STEP_OPTIONS.step3.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={step3 === option.id}
                  className={step3 === option.id ? 'option-card is-selected' : 'option-card'}
                  onClick={() => onChangeStep3(option.id)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </fieldset>
        </>
      )}

      {step === 4 && (
        <div className="result-card">
          <div className="result-head">
            <div>
              <span className="pill">推奨・選択プラン</span>
              <h3>{activePlan.name}</h3>
              <p className="result-reason">{calculation.reason}</p>
            </div>
            <div className="price-box">
              {calculation.discountRate > 0 && (
                <span className="price-before">
                  通常 {calculation.monthlyBeforeDiscount.toLocaleString()}円/月
                </span>
              )}
              <strong className="price-after">
                {calculation.monthlyAfterDiscount.toLocaleString()}円<span>/月（税抜）</span>
              </strong>
              <span className="unit-caption">
                1名あたり {calculation.unitPrice.toLocaleString()}円/月
              </span>
            </div>
          </div>

          <ul className="benefit-list">
            {calculation.benefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>

          <div className="result-actions">
            <button type="button" className="btn-secondary" onClick={handleCopyEstimate}>
              {copied ? '見積もりをコピーしました' : '見積もりテキストをコピー'}
            </button>
            <button type="button" className="btn-secondary" onClick={onReset}>
              診断をやり直す
            </button>
            <a href="#lead-form" className="btn-primary">
              この内容で見積もり・相談へ進む
            </a>
          </div>
        </div>
      )}

      <div className="sim-footer">
          <span />
                {step < 4 && (
          <button
            type="button"
            className="btn-primary"
            onClick={handleShowResult}
          >
            診断結果を見る
          </button>
        )}

      </div>
    </div>
  );
}
