import PageSEO from '../components/PageSEO';
import LegalLayout from './LegalLayout';

export default function RefundPage() {
  return (
    <>
      <PageSEO
        title="返金ポリシー"
        description="Tour Guide for ALL の返金ポリシー。返金対象となる場合、返金手続き、返金対象外について説明します。"
        path="/legal/refund"
      />
      <LegalLayout title="返金ポリシー">
      <p className="legal-updated">最終更新日: 2025年3月</p>

      <section className="legal-section">
        <h2>1. 返金について</h2>
        <p>Tour Guide for ALL（以下「本サービス」）の有料プランは、デジタルコンテンツの性質上、原則として返金には応じかねます。ただし、以下の場合には返金を検討いたします。</p>
      </section>

      <section className="legal-section">
        <h2>2. 返金対象となる場合</h2>
        <ul>
          <li><strong>決済エラーによる二重課金</strong>: 同一プランが重複して課金された場合</li>
          <li><strong>サービス未提供</strong>: 決済完了後、アクセス権限が付与されなかった場合（技術的な不具合）</li>
          <li><strong>その他</strong>: 当社の判断により、特別な事情があると認められる場合</li>
        </ul>
      </section>

      <section className="legal-section">
        <h2>3. 返金手続き</h2>
        <p>返金をご希望の場合は、購入時に使用したメールアドレスから、お問い合わせ窓口までご連絡ください。以下の情報をご記載ください。</p>
        <ul>
          <li>購入時のメールアドレス</li>
          <li>購入日時（おおよそで可）</li>
          <li>返金の理由</li>
        </ul>
        <p>ご請求から7営業日以内に審査し、返金対象と判断した場合には、Stripe経由で返金処理を行います。返金は原則として元の支払い方法に反映されます。</p>
      </section>

      <section className="legal-section">
        <h2>4. 返金対象外</h2>
        <ul>
          <li>単なる利用後のご不満</li>
          <li>お客様の環境（端末・ネットワーク）による不具合</li>
          <li>規約違反による利用停止</li>
        </ul>
      </section>

      <section className="legal-section">
        <h2>5. お問い合わせ</h2>
        <p>返金に関するお問い合わせは、特定商取引法に基づく表記に記載の窓口までご連絡ください。</p>
      </section>

      <p className="legal-note">※ 本ポリシーは法務担当者による最終確認が必要です。</p>
      </LegalLayout>
    </>
  );
}
