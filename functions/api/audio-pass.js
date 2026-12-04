/**
 * 審査用パス(仮ID)の受け口  GET /api/audio-pass
 * --------------------------------------------------
 * 権利者に音声を確認してもらうための入口。アカウント登録は要らない。
 * 渡すのは次の形のURL1本だけ:
 *
 *   https://aninovel.com/api/audio-pass?code=<コード>
 *   https://aninovel.com/api/audio-pass?code=<コード>&to=/viewer.html?work=pub_xxx
 *
 * コードが AUDIO_PASSES (functions/_audiogate.js 参照) にあり期限内なら、
 * ブラウザにクッキーを入れて to (無ければトップ) へ移る。
 * 以後そのブラウザでは、日本語の事前生成音声が聞ける。
 *
 *   ?off=1 … クッキーを消す(確認後に元へ戻すとき)
 */
import { PASS_COOKIE, findPass } from '../_audiogate.js';

function page(title, body, status) {
  const html = '<!DOCTYPE html><html lang="ja"><head><meta charset="UTF-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<meta name="robots" content="noindex">' +
    '<title>' + title + ' | アニノベル</title>' +
    '<style>body{font-family:sans-serif;max-width:560px;margin:60px auto;padding:0 20px;line-height:1.8;color:#1B1F33}' +
    'a{color:#2F5FD0}</style></head><body><h1 style="font-size:20px">' + title + '</h1>' + body + '</body></html>';
  return new Response(html, {
    status: status || 200,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' },
  });
}

// 移動先はサイト内のパスだけ。外へ飛ばす踏み台にさせない。
function safeTo(to) {
  if (!to || typeof to !== 'string') return '/';
  if (to.charAt(0) !== '/' || to.charAt(1) === '/' || to.charAt(1) === '\\') return '/';
  return to;
}

export async function onRequestGet(context) {
  const u = new URL(context.request.url);

  if (u.searchParams.get('off')) {
    return new Response(null, {
      status: 302,
      headers: {
        'Location': '/',
        'Set-Cookie': PASS_COOKIE + '=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0',
        'Cache-Control': 'no-store',
      },
    });
  }

  const code = (u.searchParams.get('code') || '').trim();
  const pass = findPass(context.env, code);
  if (!pass) {
    return page('このURLは使えません',
      '<p>確認用のURLが正しくないか、有効期限が過ぎています。</p>' +
      '<p>お手数ですが、アニノベル(nobby@aninovel.com)までご連絡ください。</p>' +
      '<p><a href="/">アニノベルのトップへ</a></p>', 403);
  }

  // クッキーの寿命は期限まで。期限なしのパスは30日。
  let maxAge = 30 * 24 * 3600;
  if (pass.exp) maxAge = Math.max(60, Math.floor((pass.exp - Date.now()) / 1000));

  return new Response(null, {
    status: 302,
    headers: {
      'Location': safeTo(u.searchParams.get('to')),
      'Set-Cookie': PASS_COOKIE + '=' + encodeURIComponent(pass.code) +
        '; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=' + maxAge,
      'Cache-Control': 'no-store',
    },
  });
}
