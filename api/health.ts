import type { VercelRequest, VercelResponse } from '@vercel/node';

/**
 * 外形監視用ヘルスチェックエンドポイント
 * Uptime Robot / Better Uptime 等で /api/health を監視対象に設定する
 */
export default async function handler(_req: VercelRequest, res: VercelResponse) {
  return res.status(200).json({
    status: 'ok',
    ts: new Date().toISOString(),
    service: 'tour-guide-website2',
  });
}
