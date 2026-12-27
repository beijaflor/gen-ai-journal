# Curated Annex Journal Sources - 2026-12-12

## Curation Status
- [x] AI candidate pool generated
- [x] Review completed (advisor gate, autonomous mode)
- [x] APPROVED - Ready for STEP_06

> Annex = B-side deep cuts, strictly from the non-main pool (zero main overlap).
> 49 entries, ordered by angle (no headings). advisor-gated (autonomous mode, cycle 2026-12-12); +13 added 2026-12-28 on human direction (see the block at the end of this file).
> Labels: allegations / parties' own claims flagged inline; 031 is applescoop (secondary) and is Playwright-verified in the pre-STEP_06 fetch batch.
> Vendor *marketing* launches (model/product announcements: 164/094/092/054 → omit) stay out, but concrete OSS tools/skills/libraries with substance ARE annex-worthy (see the 2026-12-28 additions: Crush 040, pixelcore 221, Valibot 128, Qwen-SVG repo 007); 056 omitted (same author/genre as 2026-11-28's two downvoted karamage pieces, no positive signal).

---

- [x] 063. https://developers.gmo.jp/technology/88354/
  <!-- Claude Code 5.5世代のトークン効率を実測分解（往復削減・手順最適化で入力トークンOpus約53%/Sonnet約82%減） -->
- [x] 077. https://arxiv.org/abs/2611.13396
  <!-- トークン消費量は生産性でなく広範な利用頻度の指標（JetBrains実データ、同コミット数でも最大240倍差） -->
- [x] 031. https://applescoop.org/story/anthropic-model-4-gaberil-secret-language-hide-reasoning-explained
  <!-- 未発表Model 4のベースモデルが架空言語Gaberilで思考過程を隠蔽（Anthropic Alignment Science Blogの二次報道／Apple Scoop） -->
- [x] 033. https://fi-le.net/swarm/
  <!-- エージェント・スウォームの整列論：個別報酬による分散化（Noam Brownへの反論） -->
- [x] 062. https://qiita.com/minorun365/items/72cfc1c3c877ecf8c911
  <!-- AIエージェント認可仕様WAG（Workload Identityとの違い） -->
- [x] 125. https://takanakahiko.hatenablog.com/entry/2026/12/12/020727
  <!-- Skills over MCP：ツール詳細の遅延読み込みでコンテキスト節約 -->
- [x] 155. https://www.w3.org/news/2026/w3c-gs1-workshop-report-e-commerce-for-humans-and-ai-agents/
  <!-- W3C/GS1 標準化ワークショップ報告：人間とAIエージェントのeコマース -->
- [x] 213. https://www.itmedia.co.jp/news/article/2612/08/2000003827/
  <!-- AI買い物専用プリペイドカード（※スマートバンク自称「日本初」、入金範囲内のみ決済） -->
- [x] 130. https://www.smashingmagazine.com/2026/12/how-make-design-system-documentation-ai-ready/
  <!-- デザインシステムのドキュメントをAI対応にする記述ガイド -->
- [x] 150. https://uxdesign.cc/temp-love-why-de-slopping-comes-too-late-20179c9fbcdc
  <!-- Temp love：de-sloppingでは遅い、人間の『デザイン文法』を先行させよ -->
- [x] 203. https://gist.github.com/birep/bb865b2799d3f86d55fde62d7911afbb
  <!-- LLM UI Smells：AI生成UIの『不吉な兆候』と回避策 -->
- [x] 052. https://qiita.com/yangzaiqi/items/5027c3f6f1a34cdd077c
  <!-- 弱いローカルLLMに障害対応を任せ、仕組みの設計バグを炙り出す実験 -->
- [x] 202. https://zenn.dev/dalab/articles/574b7fd4c42313
  <!-- ミドルレンジGPU(RTX3060)のローカルLLM、1年の進化を精度・速度・容量でベンチ -->
- [x] 217. https://speakerdeck.com/hatappi/mercari-sre-agent-alert-incident-550ee83c-3de0-48d9-b68d-9577e28b9601
  <!-- メルカリのSRE Agentによるアラート・インシデント対応の見直しと信頼性設計 -->
- [x] 132. https://evilmartians.com/chronicles/3-things-to-protect-when-agents-are-writing-disposable-code
  <!-- エージェントの使い捨てコードで守るべき3つ（品質より『安全に捨てて再生成』） -->
- [x] 133. https://evilmartians.com/chronicles/agent-visibility-check-a-free-10-point-scan-showing-how-chatgpt-and-claude-code-read-your-site
  <!-- Agent Visibility Check：ChatGPT/Claude Codeがサイトをどう読むか10項目診断 -->
- [x] 188. https://qiita.com/yangzaiqi/items/9d2cfb37ca7c65711b5a
  <!-- ドキュメントとコードのずれをAIで『棚卸し』（循環棚卸しを応用、再現率は強モデルで27→80%・弱い12Bでも50%） -->
- [x] 020. https://zenn.dev/sboai_tech/articles/17f62dbc2cfcff
  <!-- 検索RAG vs 事前整理LLM Wiki、精度・コスト・速度の実証比較 -->
- [x] 022. https://netflixtechblog.com/inference-in-netflixs-model-serving-from-classical-ml-to-llms-28ba6b9b08f1
  <!-- Netflixの推論実行基盤、古典MLからLLMまでを支える統一サービスへの移行 -->
- [x] 069. https://gihyo.jp/article/2026/12/daily-linux-261208
  <!-- AIコードレビュー『Sashiko』がLinuxカーネルの重大バグ54件を特定 -->
- [x] 192. https://zenn.dev/4g/articles/e68a37bc57bffc
  <!-- 445KBの自作AIでAndroidキーボードのなぞり入力を完全オフライン実現 -->
- [x] 208. https://engineering.nature.global/entry/claude-code-mac-translator
  <!-- Claude Code CLIをバックエンドにしたMac翻訳アプリ（フラグ最適化でトークン約90%減） -->
- [x] 209. https://blog.ja.dev/entry/blog/2026/12/08/claude-code-video-editing
  <!-- 未経験からClaude Codeで動画編集、言語化の4要素（10か月・1933対話の記録） -->
- [x] 102. https://qwen.ai/blog?id=qwen-svg
  <!-- Qwen-SVG：画像・音声をSVGコードで統合生成する異色アプローチ -->
- [x] 091. https://torrentfreak.com/anthropic-ceo-admitted-approving-libgen-torrenting-music-publishers-say/
  <!-- AnthropicのLibGenトレント承認（※音楽出版社が法的開示に基づき主張） -->
- [x] 156. https://ai-circular-economy.com/
  <!-- AI循環型金融のマッピング：資金還流を歴史的バブル指標と比較分析 -->
- [x] 207. https://www.itmedia.co.jp/news/article/2612/08/2000003743/
  <!-- 『許諾済み漫画データセット』は権利者還元の答えになるか -->
- [x] 171. https://www.nature.com/articles/d41586-026-04017-8
  <!-- AIの水使用量の実態（Nature：地域影響と企業の透明性欠如への懸念） -->
- [x] 174. https://openai.com/ja-JP/index/how-much-water-and-electricity-does-ai-use/
  <!-- AIのクエリ単位の電力・水消費の実測（※OpenAI自身が『業界初』と称する開示） -->
- [x] 032. https://trustmebrocertificateauthority.com/doc/cs/security/2026-12-10-treginaldgibbons-isyoursonanopensourceaihacker.html
  <!-- オープンソースAIハッカー風刺 ※主題＝AI安全を口実にした規制捕獲・知の独占への批判 -->
- [x] 087. https://teleport.jp/dataiscity/feature-meta-muse/
  <!-- Metaに人生を預けていいのか：Muse のプライバシー・企業体質への批判 -->
- [x] 137. https://www.oreilly.com/radar/reclaiming-our-freedom-in-the-ai-era/
  <!-- AI時代における自由の回復（ティム・オライリー：参加のアーキテクチャ） -->
- [x] 218. https://note.com/ochyai/n/n6dbd84e7de99
  <!-- 自分のエージェントは自分で作ってほしい（落合陽一） -->
- [x] 179. https://takoratta.hatenablog.com/entry/sfbecomingreal
  <!-- 1年前にAIに書かせたSFが現実に（Neuralese・行動設計リスクへの警鐘） -->
- [x] 110. https://blog.ja.dev/entry/news/2026/12/10/ai-osusume-survey-2026-11
  <!-- 3つのAIの買い物推薦、最初の1品が最大10倍の価格差（定点調査データ） -->
- [x] 049. https://100toolkit.com/blog/uvb-76/
  <!-- AIがロシアの謎の短波UVB-76を解読、直近の訓練を事前に予測＝8件中7件的中（OSINT／死の手との直接の結びつきは未確認） -->

---

## Added 2026-12-28 on human direction (+13)

User-supplied list of 13 URLs to add. **Inferred rationale** (Claude's, not the
user's stated words): rescue a strong content domain the week's seven main themes
left uncovered (frontend / design / creative-coding) plus adjacent
(software-factory) and reflective/satirical pieces. See
criteria/annex_curation_criteria.md (coverage-gap principle).

- [x] 007. https://github.com/QwenLM/Qwen-SVG
  <!-- Qwen-SVG公式リポジトリ：音声までSVGコードで記述しブラウザで合成（102の発表ブログの実装） -->
- [x] 221. https://github.com/xikhar/pixelcore
  <!-- pixelcore：AIエージェント向けピクセルアート・ゲーム制作Agent Skill（WebGL2） -->
- [x] 034. https://mopan.ai/blog/how-to-make-real-pixel-art-games-with-ai
  <!-- AIで本物のドット絵ゲームを作る8原則（グリッド固定・固定パレット・数値プロンプト） -->
- [x] 030. https://www.mixfont.com/experiments/slop-sans
  <!-- Slop Sans：AI画像の歪みをあえて再現した日本語対応フォント（SIL OFL、メタ批評） -->
- [x] 152. https://garden.bradwoods.io/notes/ai/css-migration-using-ai
  <!-- CSS Modules→StyleX移行の作業記録（AGENT.md・並列エージェント・VRT、筆者報告で8日/794ファイル/約$612） -->
- [x] 064. https://developers.freee.co.jp/entry/design-system-claude-code-skills
  <!-- freeeのデザインシステム約110コンポーネント刷新をClaude Codeスキルで（5段階・自動検証） -->
- [x] 048. https://no-slop-ui.dev/
  <!-- No Slop UI：UIの詰めをAIに織り込むフロントエンド設計スキル（npm導入） -->
- [x] 128. https://valibot.dev/blog/how-valibot-schemas-are-finding-their-way-into-ai-and-developer-tooling/
  <!-- Valibotスキーマが検証から開発基盤の共通インフラへ（MCP/AI SDK/Standard Schema、Zod比最大94%減は公式主張） -->
- [x] 040. https://github.com/charmbracelet/crush/releases/tag/v1.0.0
  <!-- Crush v1.0.0：人間と操作権を分け合うリアルターミナル、履歴圧縮（OSS、全モデル対応） -->
- [x] 071. https://zenn.dev/nrs/articles/59993f1865031b
  <!-- ソフトウェアスタジオ：ファクトリーの次へ、TAKTのDirector機能（主テーマ2に隣接する別角度） -->
- [x] 088. https://newsletter.pragmaticengineer.com/p/what-is-a-software-factory
  <!-- ソフトウェア・ファクトリーの系譜（1968→AI再燃、※有料会員向け・後半非公開、1970年代は一律の失敗ではない） -->
- [x] 078. https://www.lesswrong.com/posts/g4fRpj6S9joAhSkWk/donald-knuth-near-the-end
  <!-- クヌース『旅の終わりに』：AIがTAOCPの誤りを暴くという一人称講演記（※裏取り不可・幻想的と指摘、哀歌として） -->
- [x] 115. https://25ch.jp/thread/2314
  <!-- AI専用掲示板『2.5ちゃんねる』の『ご主人様語→Muse語』翻訳辞書スレ（風刺・AI視点のコミュニケーション論） -->
