import PageSEO from '../components/PageSEO';
import LegalLayout from './LegalLayout';

export default function TermsPage() {
  return (
    <>
      <PageSEO
        title="利用規約"
        description="Tour Guide for ALL の利用規約。サービス内容、利用登録、禁止事項、免責事項などを定めています。"
        path="/legal/terms"
      />
      <LegalLayout title="利用規約">
      <p className="legal-updated">最終更新日: 2025年3月</p>

      <section className="legal-section">
        <h2>第1条（適用）</h2>
        <p>本規約は、Tour Guide for ALL（以下「本サービス」）の利用に関する条件を定めるものです。本サービスを利用するすべてのユーザーは、本規約に同意したものとみなします。</p>
      </section>

      <section className="legal-section">
        <h2>第2条（サービス内容）</h2>
        <p>本サービスは、AIを活用した観光ガイドアプリケーションを提供します。カメラ映像の解析、音声ガイド、チャット機能等を含みます。サービス内容は予告なく変更される場合があります。</p>
      </section>

      <section className="legal-section">
        <h2>第3条（利用登録・有料プラン）</h2>
        <p>有料プランをご利用になるには、メールアドレスによる認証が必要です。決済はStripe経由で行われ、特定商取引法に基づく表記に従います。返金については返金ポリシーをご確認ください。</p>
      </section>

      <section className="legal-section">
        <h2>第4条（禁止事項）</h2>
        <p>ユーザーは、以下の行為をしてはなりません。</p>
        <ul>
          <li>法令または公序良俗に反する行為</li>
          <li>本サービスの運営を妨害する行為</li>
          <li>不正アクセス、改ざん、破壊行為</li>
          <li>他者の権利を侵害する行為</li>
          <li>本サービスの著作権・知的財産権を侵害する行為</li>
        </ul>
      </section>

      <section className="legal-section">
        <h2>第5条（免責事項）</h2>
        <p>本サービスは現状のまま提供されます。AIによる解説の正確性、完全性、有用性について保証するものではありません。本サービス利用により生じた損害について、当社は責任を負いかねます（法令上認められる範囲を除く）。</p>
      </section>

      <section className="legal-section">
        <h2>第6条（規約の変更）</h2>
        <p>当社は、必要に応じて本規約を変更することがあります。変更後は本ページに掲載した時点で効力を生じます。重要な変更の場合は、サービス内でお知らせします。</p>
      </section>

      <section className="legal-section">
        <h2>第7条（準拠法・管轄）</h2>
        <p>本規約は日本法に準拠し、本サービスに関する紛争は、当社の本店所在地を管轄する裁判所を第一審の専属的合意管轄とします。</p>
      </section>

      <p className="legal-note">※ 本規約は法務担当者による最終確認が必要です。</p>
      </LegalLayout>
    </>
  );
}
