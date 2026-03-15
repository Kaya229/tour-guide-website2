/**
 * 本番環境のベースURL（OGP・canonical用）
 * Vercel環境変数 VITE_SITE_URL で設定可能
 * 例: https://tour-guide-website2.vercel.app
 */
const envUrl = typeof import.meta !== 'undefined' && (import.meta as { env?: { VITE_SITE_URL?: string } }).env?.VITE_SITE_URL;
export const SITE_URL =
  (envUrl && envUrl.trim()) ||
  (typeof window !== 'undefined' ? window.location.origin : 'https://tour-guide-website2.vercel.app');

/**
 * PWAアプリのURL（CTAリンク用）
 * Vercel環境変数 VITE_APP_URL で設定可能
 * 例: https://tour-guide-app-ten.vercel.app
 */
const envAppUrl = typeof import.meta !== 'undefined' && (import.meta as { env?: { VITE_APP_URL?: string } }).env?.VITE_APP_URL;
export const APP_URL =
  (envAppUrl && envAppUrl.trim()) || 'https://tour-guide-app-ten.vercel.app';

export const SITE_NAME = 'Tour Guide for ALL';
export const DEFAULT_DESCRIPTION =
  'AIカメラで世界を解き明かす旅のコンパニオン。カメラをかざすだけで、目の前の建物・景色・看板をAIがリアルタイムで解説。';
export const DEFAULT_OG_IMAGE = '/images/feature_vision.png';
