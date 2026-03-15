import { Link } from 'react-router-dom';
import PageSEO from '../components/PageSEO';
import LegalLayout from './LegalLayout';

// Vercel 環境変数で上書き可能（未設定時はデフォルト値を使用）
const TOKUSHO = {
  sellerName: import.meta.env.VITE_TOKUSHO_SELLER_NAME ?? '萱森王恭（個人事業主）',
  representative: import.meta.env.VITE_TOKUSHO_REPRESENTATIVE ?? '萱森王恭',
  address: import.meta.env.VITE_TOKUSHO_ADDRESS ?? '〒181-0015 東京都三鷹市大沢3-1-10',
  phone: import.meta.env.VITE_TOKUSHO_PHONE ?? '090-5447-0229',
  email: import.meta.env.VITE_TOKUSHO_EMAIL ?? 't.kayamori00@gmail.com',
};

export default function TokushoPage() {
  return (
    <>
      <PageSEO
        title="特定商取引法に基づく表記"
        description="Tour Guide for ALL の特定商取引法に基づく表記。販売業者情報、販売商品・サービス、販売価格などを掲載しています。"
        path="/legal/tokusho"
      />
      <LegalLayout title="特定商取引法に基づく表記">
      <p className="legal-updated">最終更新日: 2025年3月</p>

      <section className="legal-section">
        <h2>販売業者</h2>
        <table className="legal-table">
          <tbody>
            <tr><th>販売業者名</th><td>{TOKUSHO.sellerName}</td></tr>
            <tr><th>代表者</th><td>{TOKUSHO.representative}</td></tr>
            <tr><th>所在地</th><td>{TOKUSHO.address}</td></tr>
            <tr><th>電話番号</th><td>{TOKUSHO.phone}</td></tr>
            <tr><th>メールアドレス</th><td>{TOKUSHO.email}</td></tr>
          </tbody>
        </table>
      </section>

      <section className="legal-section">
        <h2>販売商品・サービス</h2>
        <p>AI観光ガイドアプリ「Tour Guide for ALL」の有料プラン（1日・3日・5日プラン、個人向け・ファミリー向け）</p>
      </section>

      <section className="legal-section">
        <h2>販売価格</h2>
        <p>各プランの料金はアプリ内の料金表に表示されている金額に従います。</p>
        <ul>
          <li>個人向け: 1日 ¥500、3日 ¥1,200、5日 ¥1,800</li>
          <li>ファミリー向け: 1日 ¥1,200、3日 ¥2,800、5日 ¥4,200</li>
        </ul>
      </section>

      <section className="legal-section">
        <h2>支払方法</h2>
        <p>クレジットカード、デビットカード、Apple Pay、Google Pay、Alipay、WeChat Pay（Stripe決済経由）</p>
      </section>

      <section className="legal-section">
        <h2>引渡時期</h2>
        <p>決済完了後、即時にお客様のアカウントにアクセス権限が付与されます。</p>
      </section>

      <section className="legal-section">
        <h2>返品・キャンセルについて</h2>
        <p>デジタルコンテンツの性質上、原則として返金には応じかねます。ただし、返金ポリシーに定める場合を除き、お客様のご要望に応じて検討いたします。詳細は<Link to="/legal/refund" className="legal-link">返金ポリシー</Link>をご確認ください。</p>
      </section>

      <section className="legal-section">
        <h2>お問い合わせ窓口</h2>
        <p>ご不明な点がございましたら、上記メールアドレスまでお問い合わせください。</p>
      </section>

      <p className="legal-note">※ 本表記は法務担当者による最終確認が必要です。運営者情報は適宜更新してください。</p>
      </LegalLayout>
    </>
  );
}
