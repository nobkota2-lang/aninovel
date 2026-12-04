/* どのページからでもトップへ戻れるように  js/home-logo.js
 * ------------------------------------------------------------
 * ページの一番上に、アニノベルのロゴを置いた細い帯を差し込む。
 * ロゴを押すとトップページ(/)へ戻る。
 *
 * 使い方: 各ページの </body> の前に
 *   <script src="/js/home-logo.js"></script>
 * を1行足すだけ。既にロゴの帯があるページ(規約類の .legal-header、
 * 作品紹介の .site-bar)では何もしない。
 */
(function () {
  'use strict';
  if (window.__aninovelHomeLogo) return;
  window.__aninovelHomeLogo = true;

  function lang() {
    try {
      var v = localStorage.getItem('aninovel_lang_v1') || localStorage.getItem('aninovel_lang') || '';
      return v === 'en' ? 'en' : 'ja';
    } catch (e) { return 'ja'; }
  }

  function mount() {
    if (document.querySelector('.legal-header, .site-bar, .an-home-bar')) return;
    var css = document.createElement('style');
    css.textContent =
      '.an-home-bar{background:#1B257B;height:52px;padding:0 20px;display:flex;align-items:center;' +
      'box-shadow:0 2px 10px rgba(0,0,0,.12);position:relative;z-index:50;margin:0}' +
      // ページ側の a{...} (404 のボタン風など) が効かないよう、ここで打ち消す
      '.an-home-bar a{display:flex!important;align-items:center;text-decoration:none!important;border-radius:6px;' +
      'padding:4px 2px!important;margin:0!important;background:none!important;border:0!important;' +
      'box-shadow:none!important;transform:none!important;width:auto!important;min-height:0!important}' +
      '.an-home-bar a:focus-visible{outline:2px solid #FF6B00;outline-offset:2px}' +
      '.an-home-bar img{height:28px!important;width:auto!important;display:block;max-width:none}' +
      '@media print{.an-home-bar{display:none}}';
    document.head.appendChild(css);

    var bar = document.createElement('header');
    bar.className = 'an-home-bar';
    var en = lang() === 'en';
    bar.innerHTML = '<a href="/" title="' + (en ? 'Back to the top page' : 'トップページへ') + '">' +
      '<img src="/images/brand/aninovel-logo-white.png" width="137" height="28" alt="' +
      (en ? 'AniNovel' : 'アニノベル') + '"></a>';
    document.body.insertBefore(bar, document.body.firstChild);

    // 本文を中央寄せにしているページ(404 など、body が flex/grid)では、
    // 帯が横に並んでしまうので、画面の上端に固定して本文を下げる。
    try {
      var bs = getComputedStyle(document.body);
      if (/flex|grid/.test(bs.display)) {
        bar.style.position = 'fixed';
        bar.style.top = '0'; bar.style.left = '0'; bar.style.right = '0';
        var pt = parseFloat(bs.paddingTop) || 0;
        document.body.style.paddingTop = (pt + 52) + 'px';
      } else {
        // body に余白があるページでも、帯は画面の端まで伸ばす
        var ml = parseFloat(bs.marginLeft) || 0, mr = parseFloat(bs.marginRight) || 0,
            mt = parseFloat(bs.marginTop) || 0;
        if (ml || mr || mt) bar.style.margin = (-mt) + 'px ' + (-mr) + 'px 0 ' + (-ml) + 'px';
      }
    } catch (e) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
