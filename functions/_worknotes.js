/**
 * 作品紹介ページの中身  functions/_worknotes.js
 * ======================================================================
 * 2026-10-06 作成。
 *
 * なぜこれが要るのか
 * ----------------------------------------------------------------------
 * 公開中の12作品のうち11作が青空文庫で、文字数では99.6%が他所にも存在する
 * 文章になっている。アニノベルの値打ち(吹き出し・話者・声・英訳)は本物だが、
 * 検索エンジンにも AdSense の審査にも、テキストとして見えるものしか届かない。
 * そこで、どこにも存在しない文章をここに置く。
 *
 * 書き方の約束
 * ----------------------------------------------------------------------
 * intro は Claude が下書きしたものです。12件すべて、日英ともに
 * 2段落で完成しています。
 *
 * 2026-11-05: それまで各 intro の末尾に【要加筆】という欄を置き、
 *   「声の選び方」「思いついたきっかけ」などを Nobby さんに書いて
 *   もらう前提にしていた。全部外した。読めば分かるとおり、紹介文
 *   としては欄が無くても閉じていて、読者は欄の不在に気づかない。
 *   欄があるのは Claude が「書いてほしいこと」を課題の形にしたから
 *   で、紹介文の穴ではなかった。「要」を付けたのが行き過ぎだった。
 *   欄は publicText() が切り落としていたので、読者には元から
 *   見えておらず、外しても公開される文章は1文字も変わっていない。
 *
 *   後書きとして声の選び方を書きたくなったら、intro の末尾に普通の
 *   段落として足せばよい。空の欄を置いて待つ作りには戻さないこと。
 *
 * lead は冒頭の引用です。いずれも著作権の切れた作品からの短い引用です。
 * source の底本・入力者・校正者は、2026-11-04 に Nobby さんから
 * 青空文庫の奥付をいただき、12件すべて記入済みです。校正者が複数いる
 * 作品(『吾輩は猫である』の6名)は、担当章まで奥付どおりに並べています。
 * ボランティアの名前は短縮しないこと。出どころを明示してあることが、
 * 「よそから集めてきただけのサイト」ではないという一番分かりやすい証拠に
 * なります。
 *
 * 突き合わせの鍵
 * ----------------------------------------------------------------------
 * id がカタログの作品IDと一致した行が使われます。id が無いときだけ
 * title で突き合わせます (_middleware.js の workIntroPage / introListPage、
 * _worknotes.js の findNote)。
 *
 * 2026-11-05: 全12件に id を入れた。それまでは title だけで繋がっていて、
 *   『坊ちゃん』を正式表記の『坊っちゃん』に直したとき、カタログ側が
 *   まだ『坊ちゃん』だったため突き合わせが外れ、紹介ページが 404 になり、
 *   作品一覧からも落ちた。題名を直すと紹介ページが消えるという作りだった。
 *   この注意書きは事故の前からここに書いてあったのに、読まずに題名を
 *   変えた。警告を書き足すだけでは同じことが起きるので、題名に依存しない
 *   形にした。
 *   以後、作品を追加するときは id も入れること。title での突き合わせは
 *   古い行のための保険として残してあるだけで、新しい行では頼らない。
 *
 * 2026-11-30: 『アイミーの未来スコープ』全13話を追加した。それまで
 *   カタログに27作品あるのに紹介文は12件しかなく、新作12本は
 *   クローラから見えない状態だった(紹介ページがサーバの返す唯一の
 *   HTMLで、ビューアの中身は JavaScript で描くため読まれない)。
 *   第1話は旧『10階から飛び降りるビジネスウーマン』が改題されたもので、
 *   slug も future-scope-01-tenth-floor に変えた。
 *   紹介文の1段落目はカタログの description / descriptionEn をそのまま
 *   使っている。2段落目は本文から書き起こしたもの。
 *
 *   同じ日に分かったこと: 2026-11-06 に下書きの印【】を全廃したと
 *   報告したが、\u3010 というエスケープ表記で書かれた1件を見落として
 *   いた。検査も文字そのものしか見ておらず、同じ盲点だった。
 *   実行時には同じ文字なので publicText() が切り落としており読者には
 *   出ていなかったが、報告が誤っていた。
 *   検査は、文字そのものとエスケープ表記の両方を見ること。
 */

export const WORK_NOTES = [

  // ====================================================================
  // オリジナル作品
  // ====================================================================
  // ------------------------------------------------------------------
  // アイミーの未来スコープ（SSF／全13話・シーズン1=1〜9話、シーズン2=10〜13話）
  // Nobby さんのオリジナル。青空文庫ではないので source / sourceEn は持たない。
  // 欄が無ければ出典行も著作権の断りも出ない（_middleware.js 2026-11-07）。
  // 紹介文の1段落目はカタログの description / descriptionEn をそのまま使い、
  // 2段落目は本文から書き起こした。
  // ------------------------------------------------------------------

  {
    slug: 'future-scope-01-tenth-floor',
    id: 'pub_owner_bizwoman',
    titleEn: 'Aimi\'s Future Scope — Episode 1: The Woman Who Fell from the Tenth Floor',
    authorEn: 'Nobby',
    leadEn: '8:57 a.m. A woman appeared on the roof of a ten-story office ' +
          + 'building.',
    introEn:
      'A businesswoman steps off the roof of a ten-story building ' +
      'without a moment\'s hesitation. Aimi, a 16-year-old hidden ' +
      'genius who peeks into the future with her grandfather\'s invention,' +
      ' the Future Scope, tells her childhood friend Masaru why people ' +
      'in the cities of tomorrow can fall and walk away. Episode ' +
      '1 of the series.\n\nThis is where the series finds its shape: ' +
      'a scene from the future first, then Aimi explaining it to ' +
      'a disbelieving Masaru. Because the sceptic asks the questions ' +
      'a reader would ask, the science never arrives as a lecture.' +
      ' Speech bubbles are not a layer added on top of this story.',
    title: 'アイミーの未来スコープ 第1話「十階から落ちる女」',
    author: 'Nobby',
    kind: 'original',
    year: '2026年',
    lead: '午前八時五十七分。十階建てのオフィスビルの屋上に、ひとりの女性があらわれた。',
    intro:
      '十階建てのビルの屋上から、ビジネスウーマンがためらいもなく一歩を踏み出した――。祖父の発明「未来スコープ」で未来をのぞく16歳の隠れ天才・愛美が、' +
      '幼なじみのまさるに語る、落ちても死なない未来の都会の秘密。シリーズ第1話。\n\nシリーズの第1話です。まず未来の光景を見せ、' +
      'それを愛美がまさるに解いていく、という形がここで決まります。疑う側が読者の代わりに質問するので、説明が説明に見えません。' +
      '吹き出しと声は、この作品にとって後から足した見せ方ではありません。',
  },

  {
    slug: 'future-scope-02-the-future-scope',
    id: 'pub_mwt6drpp7e7031c8aa6d',
    titleEn: 'Aimi\'s Future Scope — Episode 2: The Future Scope',
    authorEn: 'Nobby',
    leadEn: 'Late at night in the laboratory, a machine was humming low.',
    introEn:
      'Late at night in a hidden lab, an old man with long white ' +
      'hair watches a tiny life form at the far end of the universe.' +
      ' Who is Aimi\'s grandfather, Daizen? And how does the Future ' +
      'Scope see the future? Neutrinos and time as the fourth dimension.' +
      '\n\nThis is the episode that opens the box. Aimi\'s grandfather ' +
      'Daizen and Joshua are shown head-on for the first time, and ' +
      'we learn what the Future Scope is actually looking at. Read ' +
      'it early and the other episodes read differently.',
    title: 'アイミーの未来スコープ 第2話「未来スコープ」',
    author: 'Nobby',
    kind: 'original',
    year: '2026年',
    lead: '真夜中の研究室で、一台の機械が低くうなっていた。',
    intro:
      '真夜中の研究室で、白髪の老人が宇宙の果ての小さな命を見つめていた。愛美の祖父・大善とは何者か。そして未来スコープはどうやって未来を見るのか。' +
      'ニュートリノと四次元の時間軸が明かされる。\n\n仕掛けの種明かしにあたる回です。祖父・大善とジョシュアが初めて正面から描かれ、' +
      '未来スコープが何を見ている装置なのかが語られます。先に通しておくと、ほかの回の見え方が変わります。',
  },

  {
    slug: 'future-scope-03-other-side-of-the-earth',
    id: 'pub_mwt6igsxdc20bd16e45b',
    titleEn: 'Aimi\'s Future Scope — Episode 3: To the Other Side of the Earth in 0.04 Seconds',
    authorEn: 'Nobby',
    leadEn: 'The packed arena had fallen silent, holding its breath.',
    introEn:
      'A fighting-game final with zero lag between Tokyo and São ' +
      'Paulo, on opposite sides of the Earth. Neutrino links that ' +
      'cut straight through the planet, and muons that see inside ' +
      'the pyramids. Behind the library shelves, a self-styled super ' +
      'spy is listening in.\n\nIt opens on a fighting-game final and ' +
      'moves outward, to signals that pass straight through the planet ' +
      'and to seeing inside the pyramids. Zai, listening from behind ' +
      'the library shelves, draws a second line through the series.',
    title: 'アイミーの未来スコープ 第3話「地球の裏側まで〇・〇四秒」',
    author: 'Nobby',
    kind: 'original',
    year: '2026年',
    lead: '満員のアリーナが、息を詰めて静まりかえっていた。',
    intro:
      '東京とサンパウロ、地球の表と裏で、遅延ゼロの格闘ゲーム決勝。地球を貫く未来のニュートリノ通信と、ピラミッドを透視するミューオン。' +
      '図書館の書架の陰では、自称スーパースパイが聞き耳を立てていた。\n\n格闘ゲームの決勝から始まり、地球を貫く通信とピラミッドの透視へと話が渡っていきます。' +
      '書架の陰で聞き耳を立てるザイが現れ、シリーズにもう一本の線が引かれます。',
  },

  {
    slug: 'future-scope-04-nothing-rots',
    id: 'pub_mwt6j9o0f72961fb0f9a',
    titleEn: 'Aimi\'s Future Scope — Episode 4: A World Where Nothing Rots',
    authorEn: 'Nobby',
    leadEn: 'It was a room full of sunlight.',
    introEn:
      'In a glass case, a woman who died twelve years ago still lies ' +
      'as if asleep. What unexpected side effect followed when the ' +
      'future wiped out disease? A story of a world where nothing ' +
      'rots, told across a sushi counter.\n\nA world rid of disease,' +
      ' and where that quietly led, which is not where anyone wanted ' +
      'it to go. It is told across a sushi counter, an ordinary place,' +
      ' and that is part of why it stays with you.',
    title: 'アイミーの未来スコープ 第4話「腐らない世界」',
    author: 'Nobby',
    kind: 'original',
    year: '2026年',
    lead: '陽当たりのいい部屋だった。',
    intro:
      'ガラスのケースの中で、亡くなって十二年の妻が、今も眠るように横たわっている。病原菌が消えた未来で起きた、誰も予想しなかった副作用とは。' +
      '寿司屋のカウンターで語られる、腐らない世界の物語。\n\n病原菌の消えた世界が、誰も望まなかった形で行き着いた先を扱います。' +
      '寿司屋のカウンターという日常の場所で語られるぶん、後に残り方が静かです。',
  },

  {
    slug: 'future-scope-05-fusion-beneath-our-feet',
    id: 'pub_mwt6jytp070d71f02ed6',
    titleEn: 'Aimi\'s Future Scope — Episode 5: The Fusion Reactor Beneath Our Feet',
    authorEn: 'Nobby',
    leadEn: 'On the back wall of the garage hung a white metal box about ' +
          + 'the size of a shoebox.',
    introEn:
      'Three drops from a floating vial into a white box in the garage,' +
      ' and the house has free power for good. The energy dream that ' +
      'even Doc-G gave up on, the people of the future found right ' +
      'beneath their feet.\n\nIt is a story about energy, and it leaves ' +
      'a question behind: what was Daizen writing down that evening? ' +
      'The answer is not handed over for several episodes yet.',
    title: 'アイミーの未来スコープ 第5話「足元の核融合炉」',
    author: 'Nobby',
    kind: 'original',
    year: '2026年',
    lead: 'ガレージの奥の壁に、靴箱ほどの大きさの、白い金属の箱が取りつけられていた。',
    intro:
      'ガレージの白い箱に、浮かぶ容器から三滴のしずく。それだけで、その家の電気は半永久的にタダになった。天才ドクジーが挫折したエネルギーの夢を、' +
      '未来の人々は「足元」で叶えていた。\n\nエネルギーの話であると同時に、大善があのとき何を書きつけていたのか、という問いが残ります。' +
      'その答えは、ずっと後の回まで渡されません。',
  },

  {
    slug: 'future-scope-06-glasses-that-see-the-wind',
    id: 'pub_mwt6khdn53e393c9db95',
    titleEn: 'Aimi\'s Future Scope — Episode 6: Glasses That Let You See the Wind',
    authorEn: 'Nobby',
    leadEn: 'Bands of color were flowing across the grass of the park.',
    introEn:
      'In a park where rainbow-colored winds flow, children ride ' +
      'the breeze to carry their balls home. By a lake at summer ' +
      'camp, Aimi tells of glasses that let you see the wind, and ' +
      'a new game for the children of the future.\n\nThe shortest episode ' +
      'in the series, and the most like a picture. One change — you ' +
      'can see the wind — and the games children play are not the ' +
      'same games.',
    title: 'アイミーの未来スコープ 第6話「風が見える眼鏡」',
    author: 'Nobby',
    kind: 'original',
    year: '2026年',
    lead: '公園の芝生の上を、色とりどりの帯が流れていた。',
    intro:
      '虹色の風が流れる公園で、子どもたちが風に乗せてボールを運ぶ。サマーキャンプの湖のほとりで愛美が語る、空気の流れが見える眼鏡と、' +
      '未来の子どもたちの新しい遊び。\n\nシリーズでもっとも短く、もっとも絵に近い回です。風が見えるという一点だけで子どもの遊びが変わってしまう、' +
      'その広がり方を見せます。',
  },

  {
    slug: 'future-scope-07-green-desert-salt-pyramids',
    id: 'pub_mwt6lcgla4e74a58ad39',
    titleEn: 'Aimi\'s Future Scope — Episode 7: The Green Desert and the Salt Pyramids',
    authorEn: 'Nobby',
    leadEn: 'The sun was going down over the desert horizon.',
    introEn:
      'Beside the Great Pyramids of Giza stand thousands of pure ' +
      'white pyramids of rock salt. Glasses that show which plants ' +
      'you can eat, humans who never stop fighting, and the tiny ' +
      'lives that brought the Sahara back to life.\n\nThe desert has ' +
      'been brought back to green, and in the same scene people have ' +
      'not stopped fighting each other. This one does not show only ' +
      'the bright side.',
    title: 'アイミーの未来スコープ 第7話「緑の砂漠と塩のピラミッド」',
    author: 'Nobby',
    kind: 'original',
    year: '2026年',
    lead: '夕陽が、砂漠の地平線に沈もうとしていた。',
    intro:
      'ギザの大ピラミッドの隣に、真っ白な岩塩のピラミッドが何千と並ぶ。食べられる植物がわかる眼鏡、争いをやめない人間、そしてサハラ砂漠をよみがえらせた小さな命の物語。' +
      '\n\n砂漠が緑に戻った世界を描きながら、人間が争いをやめていないことも同じ場面に並べます。明るい側だけを見せない回です。',
  },

  {
    slug: 'future-scope-08-terra-2',
    id: 'pub_mwt6m55110c482177847',
    titleEn: 'Aimi\'s Future Scope — Episode 8: Terra 2',
    authorEn: 'Nobby',
    leadEn: 'The blue Earth hung large, a little above the horizon.',
    introEn:
      'Under a blue Earth, an 87-year-old woman jogs across a green ' +
      'meadow, floating two meters with every stride. Around the ' +
      'campfire, Aimi tells how the Moon became a second Earth. Then,' +
      ' late at night, the phone rings.\n\nHow the Moon became a second ' +
      'Earth, told around a campfire. The phone that rings late in ' +
      'the episode leads straight into the next one.',
    title: 'アイミーの未来スコープ 第8話「テラ2」',
    author: 'Nobby',
    kind: 'original',
    year: '2026年',
    lead: '青い地球が、地平線の少し上に、大きく浮かんでいた。',
    intro:
      '青い地球の下、緑の草原を、八十七歳の老婦人が二メートルも跳びながらジョギングしている。キャンプファイヤーを囲んで語られる、' +
      '月を第二の地球に変える計画。そして夜更けに、一本の電話が鳴った。\n\n月を第二の地球に変える計画を、キャンプファイヤーを囲んだ語りとして聞かせます。' +
      '終わり近くに鳴る一本の電話が、次の回へ直接つながります。',
  },

  {
    slug: 'future-scope-09-doc-g-vanishes',
    id: 'pub_mwt6muvy8417bffc49e7',
    titleEn: 'Aimi\'s Future Scope — Episode 9: Doc-G Vanishes',
    authorEn: 'Nobby',
    leadEn: 'He had been so big, Aimi thought.',
    introEn:
      'The small urn in her lap was far too light. A perfect circle ' +
      'of scorch marks in the lab, and a genius\'s last attempt to ' +
      'cross time. The will read aloud by the old butler leaves Aimi ' +
      'some homework. Season 1 finale.\n\nThe season 1 finale. Daizen,' +
      ' until now in the background, moves to the centre, and his ' +
      'will leaves Aimi a question. Read the nine episodes in order ' +
      'and the rooftop in episode 1 looks different afterwards.',
    title: 'アイミーの未来スコープ 第9話「ドクジー、消える」',
    author: 'Nobby',
    kind: 'original',
    year: '2026年',
    lead: 'あんなに大きかったのに、と、愛美は思った。',
    intro:
      '膝の上の小さな骨壺は、あまりにも軽かった。研究室に残された円形の焦げ跡と、時間を超えようとした天才の最後の実験。老執事が読み上げる遺言が、' +
      '愛美に「宿題」を残す。シーズン1最終話。\n\nシーズン1の最終話です。これまで背景にいた大善が中心に来て、遺言という形で愛美に問いを残します。' +
      'ここまでを続けて読むと、第1話の屋上の場面が違って見えてきます。',
  },

  {
    slug: 'future-scope-10-chicks-meat-happiness',
    id: 'pub_mwt6np5e8889584ccea9',
    titleEn: 'Aimi\'s Future Scope — Episode 10: Of Chicks, Meat, and Happiness',
    authorEn: 'Nobby',
    leadEn: 'The studio lights fell white on two plates.',
    introEn:
      'Ten celebrities, all wrong, in a blind taste test of real ' +
      'Wagyu. Having lost her grandfather, Aimi tells Masaru at a ' +
      'burger joint about the fate of male chicks, and a plant-born ' +
      'meat more real than the real thing. Season 2 begins.\n\nSeason ' +
      '2 opens. It starts with Aimi after her grandfather\'s death ' +
      'and becomes a story about eating. The lightness of a TV quiz ' +
      'show and the weight of what happens to male chicks sit side ' +
      'by side in one episode.',
    title: 'アイミーの未来スコープ 第10話「ヒヨコと肉と幸せの話」',
    author: 'Nobby',
    kind: 'original',
    year: '2026年',
    lead: 'スタジオのライトが、二枚の皿を白々と照らしていた。',
    intro:
      'セレブ十人が全員はずした、本物の和牛当てクイズ。祖父を失った愛美が、ハンバーガーショップでまさるに語る、雄のヒヨコの運命と、' +
      '植物から生まれた「本物より本物らしい肉」。シーズン2開幕。\n\nシーズン2の開幕です。祖父を失ったあとの愛美から始まり、' +
      '食べることをめぐる話になります。クイズ番組の軽さと、雄のヒヨコの話の重さが、同じ回に並んで置かれています。',
  },

  {
    slug: 'future-scope-11-two-hundred-year-old-olympian',
    id: 'pub_mwt6ofmjb723c0f86650',
    titleEn: 'Aimi\'s Future Scope — Episode 11: The Two-Hundred-Year-Old Olympian',
    authorEn: 'Nobby',
    leadEn: 'The starting gun fired.',
    introEn:
      'The gold medalist who just set a 100m world record is 112 ' +
      'years old. In a future where cells are renewed every day and ' +
      'no one ages, what is the last wall no one could climb? A walk ' +
      'home from a 90th birthday party.\n\nA world where no one ages,' +
      ' and the limit that is still there anyway. It begins with ' +
      'a world record and closes on something entirely private: the ' +
      'walk home from a ninetieth birthday party.',
    title: 'アイミーの未来スコープ 第11話「二百歳のオリンピック選手」',
    author: 'Nobby',
    kind: 'original',
    year: '2026年',
    lead: '号砲が鳴った。',
    intro:
      '百メートル世界新記録の金メダリストは、百十二歳。細胞を毎日入れ替えて年をとらなくなった未来で、それでも越えられなかった最後の壁とは。' +
      '九十歳の誕生日パーティの帰り道の物語。\n\n年をとらなくなった世界に、それでも残っている限界を扱います。世界記録の話から入って、' +
      '九十歳の誕生日パーティの帰り道という、ごく私的な場面で閉じます。',
  },

  {
    slug: 'future-scope-12-left-pinky-right-pinky',
    id: 'pub_mwt6p2ij6c7a623dde08',
    titleEn: 'Aimi\'s Future Scope — Episode 12: Left Pinky, Right Pinky',
    authorEn: 'Nobby',
    leadEn: 'The cafe terrace was crowded on that spring afternoon.',
    introEn:
      'In a future city, no one can tell who is a man and who is ' +
      'a woman just by looking. People tell each other who they hope ' +
      'to meet with a ring on their little finger. An encounter in ' +
      'a mall restroom sets Mei and Masaru talking.\n\nIn this episode ' +
      'alone it is Mei who explains, not Aimi. A future where you ' +
      'do not decide about a person by looking at them, set down ' +
      'without ever being preached.',
    title: 'アイミーの未来スコープ 第12話「左手の小指、右手の小指」',
    author: 'Nobby',
    kind: 'original',
    year: '2026年',
    lead: '春の午後のカフェテラスは、人であふれていた。',
    intro:
      '男か女か、見た目ではもう誰にもわからない未来の街。人々は小指のリングで、どんな人と出会いたいかを伝え合う。モールのトイレでの出来事をきっかけに、' +
      'メイとまさるが語り合う。\n\nこの回だけ、語り手が愛美ではなくメイです。見た目で相手を決めない未来の作法を、言い聞かせる調子にならないように置いていきます。',
  },

  {
    slug: 'future-scope-13-wings-that-do-not-fly',
    id: 'pub_mwt6pvhfe0367564e36b',
    titleEn: 'Aimi\'s Future Scope — Episode 13: Wings That Do Not Fly',
    authorEn: 'Nobby',
    leadEn: 'A white hull was gliding across the middle of the Pacific.',
    introEn:
      'A linear-motor ship gliding over the Pacific at 1,200 km/h.' +
      ' On Ryan\'s graduation trip, terrified of flying as he is, ' +
      'Aimi tells of the super-speed ship S3. And on a Caribbean ' +
      'night, Doc-G\'s handwriting turns up. Season 2 finale.\n\nThe ' +
      'season 2 finale. On a graduation trip — an ending of its own ' +
      '— the question left behind in episode 9 comes back. It is ' +
      'an ending written for readers who have come the whole way.',
    title: 'アイミーの未来スコープ 第13話「飛ばない翼」',
    author: 'Nobby',
    kind: 'original',
    year: '2026年',
    lead: '太平洋の真ん中を、白い船体が滑っていた。',
    intro:
      '時速千二百キロで太平洋を滑る、海の上のリニアモーターカー。飛行機が怖くてたまらないライアンの卒業旅行で、愛美が語る超高速船S3。' +
      'そしてカリブ海の夜、ドクジーの筆跡が見つかる。シーズン2最終話。\n\nシーズン2の最終話です。卒業旅行という区切りの場面に、' +
      '第9話で残された問いが戻ってきます。ここまで読んできた人に向けた終わり方です。',
  },

  // ====================================================================
  // 青空文庫シリーズ
  // ====================================================================
  {
    slug: 'hashire-merosu',
    id: 'pub_dazai_hashiremerosu',
    titleEn: 'Run, Melos!',
    authorEn: 'Osamu Dazai',
    leadEn: 'Melos was furious. He resolved that he must remove this king, this man of wicked cunning and violence.',
    introEn: 'The opening line has already set the story running. Melos, a shepherd, loses his temper with a king who has stopped believing anyone, and is given three days on the condition that his closest friend stands as hostage. Miss the deadline and the friend dies. That is the whole plot.\n\nIt is short, and most of it is spoken aloud by people whose identity is never in doubt. Read in speech bubbles, the panic of Melos and the silence of the friend waiting for him sit side by side in a way that plain prose tends to smooth over. With voices it is sharper still.',
    title: '走れメロス',
    author: '太宰 治',
    kind: 'aozora',
    year: '1940年',
    source: '青空文庫（底本「太宰治全集3」ちくま文庫、筑摩書房 1988年／入力 金川一之／校正 高橋美奈子）',
    sourceEn:
      'Aozora Bunko; base text published by Chikuma Shobō, 1988. The volunteers who ' +
      'transcribed and proofread it are credited on the Japanese page',
    lead: 'メロスは激怒した。必ず、かの邪智暴虐の王を除かなければならぬと決意した。',
    intro:
      '冒頭の一行だけで、もう物語が走り出しています。羊飼いのメロスが、' +
      '人を信じられなくなった王に腹を立て、親友を人質に置いて三日の猶予を' +
      'もらう。期限までに戻らなければ友が死ぬ。それだけの筋書きです。\n\n' +
      '短い作品ですが、会話の分量が多く、しかも誰が喋っているかが' +
      'はっきりしています。吹き出しで読むと、メロスの焦りと、' +
      '待たされ続けるセリヌンティウスの沈黙が、地の文で読むときより' +
      '生々しく迫ってきます。声を当てるとなおさらです。',
  },
  {
    slug: 'chumon-no-oi-ryoriten',
    id: 'pub_miyazawa_chumon_jo',
    titleEn: 'The Restaurant of Many Orders',
    authorEn: 'Kenji Miyazawa',
    leadEn: 'Two young gentlemen, got up exactly like English soldiers, with glittering rifles on their shoulders and two dogs like white bears at their heels, were walking deep in the mountains.',
    introEn: 'Two gentlemen, lost in the mountains, come upon a handsome Western restaurant. Each door they pass carries a new instruction. Comb your hair. Scrape the mud from your boots. Rub this cream on your face. They do as they are told, and only slowly begin to wonder why.\n\nThe story is driven by writing on doors. In an ordinary book those notices sit buried in the prose; here each one arrives on its own, in its own bubble, at the pace the gentlemen read it. You work it out exactly when they do.',
    title: '注文の多い料理店',
    author: '宮沢 賢治',
    kind: 'aozora',
    year: '1924年',
    source: '青空文庫（底本「注文の多い料理店」新潮文庫、新潮社 1990年／入力 土屋隆／校正 noriko saito）',
    sourceEn:
      'Aozora Bunko; base text published by Shinchōsha, 1990. The volunteers who ' +
      'transcribed and proofread it are credited on the Japanese page',
    lead: '二人の若い紳士が、すっかりイギリスの兵隊のかたちをして、' +
          'ぴかぴかする鉄砲をかついで、白熊のような犬を二疋つれて、' +
          'だいぶ山奥の、木の葉のかさかさしたとこを、こんなことを' +
          '云いながら、あるいておりました。',
    intro:
      '山奥で道に迷った二人の紳士が、立派な西洋料理店を見つけます。' +
      '扉をくぐるたびに新しい注文書きが現れる。髪をとかせ、靴の泥を落とせ、' +
      '壺のクリームを塗れ。言われるままに従ううち、何かがおかしいと' +
      '気づきはじめます。\n\n' +
      'この作品は、扉に書かれた文字そのものが物語を進めます。' +
      '本来なら地の文に埋もれてしまうその一枚一枚を、' +
      '吹き出しとして一つずつ見せられるのは、この形式ならではだと思います。' +
      '読者が紳士たちと同じ速さで気づいていく感覚を、ぜひ味わってください。',
  },
  {
    slug: 'oshie-to-tabisuru-otoko',
    id: 'pub_ranpo_oshie',
    titleEn: 'The Traveler with the Pasted Rag Picture',
    authorEn: 'Edogawa Rampo',
    leadEn: '',
    introEn: 'On the train home from watching a mirage at Uozu, the narrator shares a carriage with a strange man carrying a framed picture made of pasted cloth. In it are an old man and a young woman. The old man, he says, is his brother.\n\nOf all Rampo wrote, this is the one where beauty outweighs horror. A man tells a story, and inside that story another time opens up. Keeping the frames apart by speaker makes it much easier to hold on to whose memory you are inside at any moment.',
    title: '押絵と旅する男',
    author: '江戸川 乱歩',
    kind: 'aozora',
    year: '1929年',
    source: '青空文庫（底本「江戸川乱歩全集 第5巻 押絵と旅する男」光文社文庫、光文社 2005年／入力 砂場清隆／校正 門田裕志）',
    sourceEn:
      'Aozora Bunko; base text published by Kōbunsha, 2005. The volunteers who transcribed ' +
      'and proofread it are credited on the Japanese page',
    lead: 'この話を、私が夢で見たのか、それとも私の一時的狂気の幻影であったのか、' +
          'いずれにしても、私は夢を見る性質ではないし、……',
    intro:
      '魚津へ蜃気楼を見に行った帰りの汽車で、「私」は奇妙な男と乗り合わせます。' +
      '男が大事そうに抱えた押絵には、老人と若い娘が描かれている。' +
      'その老人は、男の兄だというのです。\n\n' +
      '乱歩の作品のなかでも、怖さより美しさが勝つ一編です。' +
      '語り手が聞き、男が語り、その語りのなかにまた別の時間が開く。' +
      '入れ子になった語りを、話し手ごとに吹き出しで分けて読むと、' +
      'どこから誰の記憶なのかが見失われずに済みます。',
  },
  {
    slug: 'rashomon',
    id: 'pub_akutagawa_rashomon',
    titleEn: 'Rashōmon',
    authorEn: 'Ryūnosuke Akutagawa',
    leadEn: 'It was evening, and a servant was waiting under the Rashōmon gate for the rain to stop.',
    introEn: 'A servant, dismissed and with nowhere to go, shelters from the rain under the ruined Rashōmon gate. Climbing to the upper floor he finds an old woman pulling hair from the dead. Challenged, she explains herself, and her explanation is what decides what he does next.\n\nMany Japanese readers meet this story at school. Hearing the exchange spoken changes it. The old woman is oddly persuasive, and that persuasiveness is exactly what the servant turns back on her. Following it in bubbles makes the turn easy to see.',
    title: '羅生門',
    author: '芥川 龍之介',
    kind: 'aozora',
    year: '1915年',
    source: '青空文庫（底本「芥川龍之介全集1」ちくま文庫、筑摩書房 1986年／入力 平山誠・野口英司／校正 もりみつじゅんじ）',
    sourceEn:
      'Aozora Bunko; base text published by Chikuma Shobō, 1986. The volunteers who ' +
      'transcribed and proofread it are credited on the Japanese page',
    lead: 'ある日の暮方の事である。一人の下人が、羅生門の下で雨やみを待っていた。',
    intro:
      '職を失った下人が、荒れ果てた羅生門の下で雨宿りをしています。' +
      '楼の上にのぼると、死体から髪を抜いている老婆がいた。' +
      '咎める下人に、老婆は自分なりの理屈を述べます。' +
      'その理屈を聞いた下人が、次に何をするか。\n\n' +
      '教科書で読んだという方が多いと思います。' +
      'ただ、下人と老婆のやりとりを声に出して聞くと、' +
      '印象がかなり変わります。老婆の言い分には妙な説得力があり、' +
      'それがそのまま下人の行動に跳ね返っていく。' +
      'その流れが、吹き出しで追うとよく見えます。',
  },
  {
    slug: 'yuki-onna',
    id: 'pub_hearn_yukionna',
    // 英訳の出どころについて。本文の日本語は田部隆次の訳で、原文は
    // ハーンが英語で書いたもの(Kwaidan, 1904)。
    // 2026-11-06: 英訳を、日本語訳からの再訳から**ハーンの原文**に
    //   差し替えた(tools/FIX_yukionna_en.js)。原文を段落ごとに機械的に
    //   切り出し、22片を連結すると原文に戻ることを確認して入れている。
    //   古い再訳は全文キー側に残っているので戻せる。
    //   この作品だけは、英語が「訳」ではなく原文であることに注意。
    //   英訳を作り直す道具をこの作品に向けてはいけない。
    titleEn: 'Yuki-onna (The Snow Woman)',
    authorEn: 'Lafcadio Hearn',
    leadEn: '',
    introEn: 'Caught in a blizzard, two woodcutters shelter in a ferryman\'s hut. The younger, Minokichi, wakes to find a woman in white breathing over his sleeping companion. She spares him on one condition: that he never tell anyone what he saw. Years later, on an ordinary evening, he breaks his word.\n\nThe story is as Japanese as snow country gets, and it was written by a man born in Greece. Hearn collected it for Kwaidan in 1904, and the English you are reading here is closer to the source than the Japanese is.',
    title: '雪女',
    author: '小泉 八雲',
    kind: 'aozora',
    year: '1904年',
    source: '青空文庫（底本「小泉八雲全集第八卷 家庭版」第一書房 1937年／訳 田部隆次／入力 京都大学電子テクスト研究会入力班（大石尺）／校正 京都大学電子テクスト研究会校正班（大久保ゆう））',
    sourceEn:
      'The English text here is Hearn\'s own, from Kwaidan: Stories and Studies of Strange ' +
      'Things (1904) — not a translation back from the Japanese. The Japanese text on this ' +
      'site is Ryūji Tabe\'s 1937 translation, from Aozora Bunko, whose colophon is on the ' +
      'Japanese page',
    lead: '武蔵の国のある村に、茂作、巳之吉と云う二人の樵夫がいた。',
    intro:
      '吹雪の晩、渡し守の小屋に閉じ込められた二人の樵。' +
      '若い巳之吉が目を覚ますと、白い女が老いた茂作に息を吹きかけていました。' +
      '女は巳之吉を見逃すかわりに、今夜のことを誰にも話すなと言い残して消えます。' +
      '何年も経ったある晩、巳之吉はその約束を破ってしまう。\n\n' +
      '日本の雪国の話でありながら、書いたのはギリシャ生まれの小泉八雲です。' +
      '日本語で読んでいるものは訳文で、その経緯も含めて面白い一編だと思います。' +
      '語りの静けさと、短い台詞の重さの落差が、声にすると際立ちます。',
  },
  {
    slug: 'ginga-tetsudo-no-yoru',
    id: 'pub_1783235234183',
    titleEn: 'Night on the Galactic Railroad',
    authorEn: 'Kenji Miyazawa',
    leadEn: '',
    introEn: 'Giovanni, a boy with too much work and too little money, finds himself aboard a train crossing the Milky Way. Campanella, his friend, is in the next seat. They follow the stars from station to station, talking with the passengers who come and go, until they reach a parting.\n\nMiyazawa revised this all his life and never finished it, and perhaps that is why it stays with readers as a series of places rather than a plot. There are many voices, and they change quickly, which is precisely the situation speech bubbles were made for.',
    title: '銀河鉄道の夜',
    author: '宮沢賢治',
    kind: 'aozora',
    year: '1934年（没後発表）',
    yearEn: '1934 (published posthumously)',
    source: '青空文庫（底本「新編 銀河鉄道の夜」新潮文庫、新潮社 1989年／入力 中村隆生・野口英司／校正 野口英司）',
    sourceEn:
      'Aozora Bunko; base text published by Shinchōsha, 1989. The volunteers who ' +
      'transcribed and proofread it are credited on the Japanese page',
    lead: '「ではみなさんは、そういうふうに川だと云われたり、' +
          '乳の流れたあとだと云われたりしていたこのぼんやりと白いものが' +
          'ほんとうは何かご承知ですか。」',
    intro:
      '貧しい少年ジョバンニが、気づくと銀河をめぐる汽車に乗っています。' +
      '隣には親友のカムパネルラ。二人は星をたどりながら、' +
      '次々と現れる乗客と言葉を交わし、やがて別れを迎えます。\n\n' +
      '賢治が生涯手を入れ続け、完成を見ないまま遺した作品です。' +
      'だからでしょうか、筋を追うより、場面ごとの手ざわりが記憶に残ります。' +
      '登場人物が多く、しかも入れ替わりが早いので、' +
      '誰の言葉かを吹き出しで示せるこの形式とは相性がよいと感じています。',
  },
  {
    slug: 'wagahai-wa-neko-de-aru',
    id: 'pub_1783638840104',
    titleEn: 'I Am a Cat',
    authorEn: 'Sōseki Natsume',
    leadEn: 'I am a cat. As yet I have no name.',
    introEn: 'A nameless cat takes up residence with Kushami, a schoolmaster of English, and watches the people who drift through the house. Meitei the aesthete, Kangetsu the physicist, Tōfū the poet. They gather, they argue about nothing in particular at enormous length, and the cat reviews their performance. That is the book, for several hundred pages.\n\nThere is almost no plot and almost nothing but talk, which makes it one of the best possible fits for this format. Simply knowing at a glance who is speaking makes those long conversations far easier to stay inside.\n\nIt is the longest work on the site. Use the bookmark and take your time.',
    title: '吾輩は猫である',
    author: '夏目漱石',
    kind: 'aozora',
    year: '1905〜1906年',
    source: '青空文庫（底本「夏目漱石全集1」ちくま文庫、筑摩書房 1987年／入力 柴田卓治／校正 渡部峰子（一）、おのしげひこ（二、五）、田尻幹二（三）、高橋真也（四、七、八、十、十一）、しず（六）、瀬戸さえ子（九））',
    sourceEn:
      'Aozora Bunko; base text published by Chikuma Shobō, 1987. The volunteers who ' +
      'transcribed and proofread it are credited on the Japanese page',
    lead: '吾輩は猫である。名前はまだ無い。',
    intro:
      '名前のない猫が、英語教師・珍野苦沙弥の家に住み着き、' +
      'そこに出入りする人間たちを見物します。' +
      '美学者の迷亭、理学者の寒月、詩人の東風。' +
      '彼らが集まっては他愛のない議論を延々と続ける、その様子を猫が論評する。' +
      'それだけの作品が、文庫で何百ページも続きます。\n\n' +
      '筋らしい筋がなく、ほとんどが会話で成り立っています。' +
      '裏を返せば、吹き出しで読むのに最も向いた作品のひとつです。' +
      '誰が何を言っているかが一目で分かるだけで、' +
      'あの長い座談がぐっと追いやすくなります。' +
      '当サイトで最も長い作品ですので、しおりを使ってゆっくりどうぞ。',
  },
  {
    slug: 'bocchan',
    id: 'pub_1784799247248',
    titleEn: 'Botchan',
    authorEn: 'Sōseki Natsume',
    leadEn: 'Ever since I was a child, the recklessness I inherited from my parents has brought me nothing but trouble.',
    introEn: 'A headstrong Tokyoite takes a post teaching mathematics at a middle school in Shikoku. Redshirt, Clown, Porcupine, Hubbard Squash: he hands out nicknames, and then collides with every one of them, telling the whole thing himself at speed.\n\nBecause it is all in one voice from beginning to end, it suits narration unusually well. Lines that run away with you on the page turn comic when they are spoken. Watching that cast of nicknames line up in bubbles is its own pleasure.',
    title: '坊っちゃん',
    author: '夏目漱石',
    kind: 'aozora',
    year: '1906年',
    source: '青空文庫（底本「ちくま日本文学全集 夏目漱石」筑摩書房 1992年／入力 真先芳秋／校正 柳沢成雄）',
    sourceEn:
      'Aozora Bunko; base text published by Chikuma Shobō, 1992. The volunteers who ' +
      'transcribed and proofread it are credited on the Japanese page',
    lead: '親譲りの無鉄砲で小供の時から損ばかりしている。',
    intro:
      '無鉄砲な江戸っ子が、四国の中学校へ数学教師として赴任します。' +
      '赤シャツ、野だいこ、山嵐、うらなり。' +
      '勝手にあだ名をつけた同僚たちとの衝突が、一人称でまくし立てられていきます。\n\n' +
      '最初から最後まで「坊っちゃん」の声で語られる作品なので、' +
      '読み上げとの相性がとてもよいです。' +
      '書き言葉で読むと勢いに押される箇所が、声になるとかえって' +
      'おかしみに変わります。あだ名で呼ばれる面々が吹き出しで並ぶのも、' +
      'この作品らしい眺めだと思います。',
  },
  {
    slug: 'butai-no-kotoba',
    id: 'pub_1784798976969',
    titleEn: 'Words of the Stage',
    authorEn: 'Kunio Kishida',
    leadEn: '',
    introEn: 'The playwright Kunio Kishida on the words that are spoken on a stage: what happens to a written line once it passes through an actor, and how the speech of a play differs from the speech of a room.\n\nThis is not fiction. It is an essay about language itself, which makes it an odd and slightly pointed thing to find on a site that puts lines in bubbles and reads them aloud. Come to it after a few of the stories and it reads differently.',
    title: '舞台の言葉',
    author: '岸田國士',
    kind: 'aozora',
    year: '',
    source: '青空文庫（底本「日本の名随筆70 語」作品社 1988年／入力 大野晋／校正 多羅尾伴内）',
    sourceEn:
      'Aozora Bunko; base text published by Sakuhinsha, 1988. The volunteers who ' +
      'transcribed and proofread it are credited on the Japanese page',
    lead: '',
    intro:
      '劇作家・岸田國士が、舞台の上で話される言葉について書いた一編です。' +
      '書かれた台詞が俳優の口を通ったとき何が起こるのか、' +
      '日常の言葉と舞台の言葉はどう違うのか。\n\n' +
      '小説ではなく、言葉そのものを論じた文章です。' +
      'ただ、台詞を吹き出しで見せ、声で読ませるアニノベルにとっては、' +
      'いわば足元を問い直される内容でもあります。' +
      'ほかの作品を何編か読んだあとに手に取ると、' +
      '見え方が変わるかもしれません。',
  },
  {
    slug: 'kido-mukashigatari',
    id: 'pub_1784818723945',
    // titleEn は機械翻訳の "Good old talk." を Claude が差し替えた案。
    // Nobby さんの確認を経ていない。変えるなら、カタログ側の titleEn も
    // 合わせること(/api/catalog の行にも入っている)。
    titleEn: 'Kidō\'s Tales of Times Past',
    authorEn: 'Kidō Okamoto',
    leadEn: '',
    introEn: 'Kidō Okamoto, best known for the Hanshichi detective stories, remembering the Tokyo he grew up in as it turned from Edo into Meiji. The smell of the streets, the noise of the theatres, fires, earthquakes. Not invented: recorded.\n\nIt is the second longest work here, and it rewards dipping in at whatever chapter catches your eye rather than reading straight through. The voice is unhurried, which makes it good listening.',
    title: '綺堂むかし語り',
    author: '岡本綺堂',
    kind: 'aozora',
    year: '',
    source: '青空文庫（底本「綺堂むかし語り」光文社時代小説文庫、光文社 1995年／入力 tatsuki・『鳩よ！』編集部／校正 松永正敏）',
    sourceEn:
      'Aozora Bunko; base text published by Kōbunsha, 1995. The volunteers who transcribed ' +
      'and proofread it are credited on the Japanese page',
    lead: '',
    intro:
      '『半七捕物帳』で知られる岡本綺堂が、' +
      '自分の見聞きした江戸から明治へのうつり変わりを綴った随筆集です。' +
      '町の匂い、芝居小屋のにぎわい、火事、地震。' +
      '作り話ではなく、そこにあったものの記録です。\n\n' +
      '当サイトで二番目に長い作品で、通して読むというより、' +
      '気になった章から拾い読みするのに向いています。' +
      '語り口が穏やかなので、読み上げで聞き流すのもよいと思います。',
  },
  {
    slug: 'ai-to-bi-ni-tsuite',
    id: 'pub_1784820001168',
    titleEn: 'On Love and Beauty',
    authorEn: 'Osamu Dazai',
    leadEn: '',
    introEn: 'Five siblings take turns carrying a single story forward. The eldest brother is solemn and theoretical, the second affects sophistication, the sister tells it her way. The cast stays the same and the tale bends a little further out of shape with every handover. The bending is the point.\n\nWith five narrators, seeing at a glance which one has the floor does a great deal of work. It is also Dazai in a bright and funny mood, which surprises people who only know him by reputation.',
    title: '愛と美について',
    author: '太宰治',
    kind: 'aozora',
    year: '1939年',
    source: '青空文庫（底本「新樹の言葉」新潮文庫、新潮社 1982年／入力 田中久太郎／校正 鈴木厚司）',
    sourceEn:
      'Aozora Bunko; base text published by Shinchōsha, 1982. The volunteers who ' +
      'transcribed and proofread it are credited on the Japanese page',
    lead: '',
    intro:
      '五人きょうだいが、ひとつの物語を順番に語り継いでいきます。' +
      '長男は理屈っぽく、次男は気取り、妹は妹なりに。' +
      '同じ登場人物の話なのに、語り手が替わるたびに話が勝手に捻じ曲がっていく。' +
      'そのずれ方そのものが読みどころです。\n\n' +
      '語り手が五人いる作品ですから、' +
      '誰が語っているかが見た目で分かることの効き目が大きい一編です。' +
      '太宰にしては明るく、ユーモアのある作品でもあります。',
  }
];

/** 作品名、または id で紹介文を探す。 */
export function findNote(work) {
  if (!work) return null;
  for (const n of WORK_NOTES) {
    if (n.id && work.id && n.id === work.id) return n;
  }
  for (const n of WORK_NOTES) {
    if (n.title && work.title && n.title === work.title) return n;
  }
  return null;
}

/** スラッグから紹介文を探す。 */
export function noteBySlug(slug) {
  return WORK_NOTES.find((n) => n.slug === slug) || null;
}

/** 中身が書けている紹介文だけ。空のものはページを作らない。 */
export function readyNotes() {
  return WORK_NOTES.filter((n) => n.intro && n.intro.trim().length > 0);
}
