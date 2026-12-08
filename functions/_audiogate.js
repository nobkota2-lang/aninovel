/**
 * 日本語音声(VOICEVOX)の限定公開  functions/_audiogate.js
 * --------------------------------------------------
 * VOICEVOX の一部の声(青山龍星)は、個人事業主が使うには権利者の
 * 事前の許可が要る。許可が出るまでのあいだ、サーバーにある日本語の
 * 事前生成音声を「聞いてよい人」にだけ配る。
 *
 * 聞いてよい人
 *   1) オーナーとしてログインしている人
 *      (作者アカウントは対象外。作者は審査で誰でもなれるので、
 *       作者まで通すと「特定の人だけ」にならない。2026-12-08)
 *   2) 環境変数 AUDIO_ALLOW_EMAILS に書いたメールアドレスでログインしている人
 *        例: AUDIO_ALLOW_EMAILS = a@example.com,b@example.com
 *   3) 審査用パス(仮ID)を開いた人  → /api/audio-pass?code=...
 *        環境変数 AUDIO_PASSES に「コード|名前|期限」をカンマ区切りで書く
 *        例: AUDIO_PASSES = rv_xxxxxxxx|VirVox審査|2027-01-31
 *        パスを開くとブラウザにクッキー(an_apass)が入り、以後は聞ける。
 *        期限を過ぎるか、環境変数から消せば、その時点で聞けなくなる。
 *
 * それ以外の読者には、日本語の事前生成音声を「無いもの」として返す。
 * ビューアは標準の読み上げ音声(端末内蔵)に切り替えて読み上げる。
 * 英語の音声(Deepgram)は対象外で、これまでどおり誰でも聞ける。
 *
 * 切り替え
 *   既定は「限定する」。許可が出たら Cloudflare の環境変数で
 *   AUDIO_GATE = off  を設定して再デプロイすれば、全員に戻る。
 *   (コードを触らずに戻せるよう、既定値をここに置いている)
 */
import { whoAmI, hasRole } from './_owner.js';

export const PASS_COOKIE = 'an_apass';

function cookieValue(request, name) {
  const c = request.headers.get('Cookie') || '';
  const m = c.match(new RegExp('(?:^|;\\s*)' + name + '=([^;]*)'));
  return m ? decodeURIComponent(m[1]) : null;
}

export function gateOn(env) {
  const v = String((env && env.AUDIO_GATE) || '').trim().toLowerCase();
  return !(v === 'off' || v === '0' || v === 'false');
}

/** AUDIO_PASSES を読む。壊れた行は捨てる。 */
export function parsePasses(env) {
  const raw = String((env && env.AUDIO_PASSES) || '');
  const out = [];
  raw.split(',').forEach(function (s) {
    const p = s.trim().split('|');
    const code = (p[0] || '').trim();
    if (!/^[A-Za-z0-9_-]{12,80}$/.test(code)) return;     // 短いコードは推測されるので受け付けない
    const label = (p[1] || '').trim();
    const until = (p[2] || '').trim();
    let exp = null;
    if (until) {
      // 期限日の終わり(日本時間 23:59:59)まで有効
      const t = Date.parse(until + 'T23:59:59+09:00');
      if (isNaN(t)) return;                                  // 読めない期限は無効扱い(安全側)
      exp = t;
    }
    out.push({ code: code, label: label, exp: exp });
  });
  return out;
}

// 文字列比較の時間から中身を推測されないように
function safeEqual(a, b) {
  a = String(a || ''); b = String(b || '');
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

/** コードが有効ならそのパスを返す。 */
export function findPass(env, code, now) {
  if (!code) return null;
  const t = now || Date.now();
  const list = parsePasses(env);
  for (let i = 0; i < list.length; i++) {
    if (safeEqual(list[i].code, code)) {
      if (list[i].exp && t > list[i].exp) return null;      // 期限切れ
      return list[i];
    }
  }
  return null;
}

function allowEmails(env) {
  return String((env && env.AUDIO_ALLOW_EMAILS) || '')
    .split(',').map(function (s) { return s.trim().toLowerCase(); }).filter(Boolean);
}

/**
 * この要求に日本語音声を渡してよいか。
 * @returns {Promise<{ok:boolean, via:string}>}
 */
export async function canHearJa(context) {
  const env = context.env;
  if (!gateOn(env)) return { ok: true, via: 'gate-off' };

  // 審査用パス(クッキー)
  const pass = findPass(env, cookieValue(context.request, PASS_COOKIE));
  if (pass) return { ok: true, via: 'pass' };

  // ログイン
  let who = null;
  try { who = await whoAmI(context.request, env); } catch (e) { who = null; }
  if (who) {
    if (hasRole(who, 'owner')) return { ok: true, via: 'role' };
    const em = String(who.email || '').toLowerCase();
    if (em && allowEmails(env).indexOf(em) !== -1) return { ok: true, via: 'allowlist' };
  }
  return { ok: false, via: 'none' };
}
