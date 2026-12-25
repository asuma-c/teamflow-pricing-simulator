import { FormEvent, useState } from 'react';
import { BillingCycle } from '../data/plans';

interface LeadFormProps {
  planName: string;
  headcount: number;
  billingCycle: BillingCycle;
  monthlyEstimate: number;
  onBackToSimulator: () => void;
}

type InquiryType = 'document' | 'trial';

export function LeadForm({
  planName,
  headcount,
  billingCycle,
  monthlyEstimate,
  onBackToSimulator,
}: LeadFormProps) {
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState<InquiryType>('document');
  const [agreed, setAgreed] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [receiptId, setReceiptId] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!companyName.trim() || !contactName.trim() || !email.trim()) {
      setErrorMessage('会社名・氏名・メールアドレスをすべて入力してください。');
      return;
    }
    if (!email.includes('@')) {
      setErrorMessage('メールアドレスの形式を確認してください。');
      return;
    }
    if (!agreed) {
      setErrorMessage('個人情報の取り扱いに同意してください。');
      return;
    }

    setErrorMessage(null);
    const randomCode = Math.floor(100000 + Math.random() * 900000);
    setReceiptId(`TF-${randomCode}`);
  };

  if (receiptId) {
    return (
      <div className="card form-card">
        <span className="pill">受付完了（デモ送信）</span>
        <h2>お問い合わせを受け付けました</h2>
        <p>
          受付番号：<strong>{receiptId}</strong>
        </p>
        <dl className="summary-grid">
          <div>
            <dt>種別</dt>
            <dd>{inquiryType === 'trial' ? '無料トライアル' : '資料請求・見積もり'}</dd>
          </div>
          <div>
            <dt>プラン</dt>
            <dd>{planName}</dd>
          </div>
          <div>
            <dt>利用人数</dt>
            <dd>{headcount}名</dd>
          </div>
          <div>
            <dt>月額概算</dt>
            <dd>{monthlyEstimate.toLocaleString()}円（税抜）</dd>
          </div>
        </dl>
        <div className="result-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              setReceiptId(null);
              setCompanyName('');
              setContactName('');
              setEmail('');
              setAgreed(false);
            }}
          >
            入力内容をクリアして再送
          </button>
          <button type="button" className="btn-primary" onClick={onBackToSimulator}>
            診断からやり直す
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="card form-card">
      <h2>診断結果を引き継いで見積もり・相談</h2>
      <p>現在のシミュレーション条件が自動で反映されます。</p>

      <dl className="summary-grid">
        <div>
          <dt>選択プラン</dt>
          <dd>{planName}</dd>
        </div>
        <div>
          <dt>利用人数</dt>
          <dd>{headcount}名</dd>
        </div>
        <div>
          <dt>支払いサイクル</dt>
          <dd>{billingCycle === 'yearly' ? '年額（春割20%OFF）' : '月額'}</dd>
        </div>
        <div>
          <dt>月額概算</dt>
          <dd>{monthlyEstimate.toLocaleString()}円（税抜）</dd>
        </div>
      </dl>

      <form onSubmit={handleSubmit} className="lead-form" noValidate>
        <div className="radio-row">
          <label>
            <input
              type="radio"
              name="inquiryType"
              checked={inquiryType === 'document'}
              onChange={() => setInquiryType('document')}
            />
            資料請求・見積もり
          </label>
          <label>
            <input
              type="radio"
              name="inquiryType"
              checked={inquiryType === 'trial'}
              onChange={() => setInquiryType('trial')}
            />
            無料トライアル
          </label>
        </div>

        <label className="field">
          <span>会社名（必須）</span>
          <input
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="株式会社サンプル"
          />
        </label>

        <label className="field">
          <span>ご担当者名（必須）</span>
          <input
            type="text"
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            placeholder="山田 太郎"
          />
        </label>

        <label className="field">
          <span>メールアドレス（必須）</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="taro@example.co.jp"
          />
        </label>

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
          />
          <span>デモ送信であることおよび個人情報の取り扱い方針に同意します</span>
        </label>

        {errorMessage && <p className="error-text">{errorMessage}</p>}

        <button type="submit" className="btn-primary">
          送信する
        </button>
      </form>
    </div>
  );
}