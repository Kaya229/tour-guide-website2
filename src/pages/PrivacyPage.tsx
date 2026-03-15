import PageSEO from '../components/PageSEO';
import LegalLayout from './LegalLayout';

export default function PrivacyPage() {
  return (
    <>
      <PageSEO
        title="プライバシーポリシー"
        description="Tour Guide for ALL のプライバシーポリシー。収集する情報、利用目的、お客様の権利について説明します。"
        path="/legal/privacy"
      />
      <LegalLayout title="プライバシーポリシー">
      <p className="legal-updated">最終更新日: 2025年3月</p>

      <section className="legal-section">
        <h2>1. はじめに</h2>
        <p>Tour Guide for ALL（以下「本サービス」）は、お客様の個人情報の保護を重要な責務と認識しています。本プライバシーポリシーは、本サービスが収集する情報、その利用目的、およびお客様の権利について説明します。</p>
      </section>

      <section className="legal-section">
        <h2>2. 収集する情報</h2>
        <p>本サービスでは、以下の情報を収集する場合があります。</p>
        <ul>
          <li><strong>メールアドレス</strong>: 認証・アカウント管理・購入履歴の紐付けのため</li>
          <li><strong>位置情報</strong>: アプリ機能（周辺スポットの解説）のため、お客様の同意に基づき利用</li>
          <li><strong>決済情報</strong>: Stripe経由で処理され、当社はクレジットカード番号等を直接保持しません</li>
          <li><strong>利用状況データ</strong>: Google Analytics 4（GA4）およびHotjarによるアクセス解析</li>
        </ul>
      </section>

      <section className="legal-section">
        <h2>3. 利用目的</h2>
        <ul>
          <li>サービスの提供・改善</li>
          <li>認証・セキュリティの維持</li>
          <li>お問い合わせへの対応</li>
          <li>利用状況の分析による品質向上</li>
        </ul>
      </section>

      <section className="legal-section">
        <h2>4. Cookie・分析ツール</h2>
        <p>本サービスでは、Google Analytics 4（GA4）およびHotjarを使用しています。これらはCookie等を用いてアクセス状況を分析します。初回訪問時にCookie同意バナーで同意いただいた場合にのみ、これらのツールが有効になります。詳細はCookie設定から変更可能です。</p>
      </section>

      <section className="legal-section">
        <h2>5. 第三者への提供</h2>
        <p>お客様の個人情報を、法令に基づく場合を除き、同意なく第三者に提供することはありません。ただし、Stripe（決済処理）、Google（分析・地図）、Vercel（ホスティング）等のサービスプロバイダには、サービス提供に必要な範囲で情報が渡ります。</p>
      </section>

      <section className="legal-section">
        <h2>6. 個人情報の保護</h2>
        <p>個人情報は適切な技術的・組織的措置により保護し、不正アクセス・漏洩・改ざんを防止します。</p>
      </section>

      <section className="legal-section">
        <h2>7. お問い合わせ</h2>
        <p>個人情報の開示・訂正・削除のご請求、または本ポリシーに関するお問い合わせは、お問い合わせ窓口までご連絡ください。</p>
      </section>

      <p className="legal-note">※ 本ポリシーは法務担当者による最終確認が必要です。</p>
      </LegalLayout>
    </>
  );
}
