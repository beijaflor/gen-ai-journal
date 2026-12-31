# Curated Annex Journal Sources - 2026-12-19

## Curation Status
- [x] AI candidate pool generated
- [x] Human review completed
- [x] APPROVED - Ready for STEP_06

---

<!--
Annex rationale (criteria/annex_curation_criteria.md, Principle 6 — coverage-gap rescue).
This week's 8 main themes: team-scale dev process / 判定器(Decision)モデル / 形式検証・数学証明 /
AIエージェントの攻撃面 / Eval・リサーチの信頼性 / 超知能の安全性・ガバナンス / 労働・人間性 / フロンティア投入.
The annex rescues strong work from the domains those themes do NOT cover.

Curation-gate revisions applied (advisor stand-in, 2026-12-19), by rule not by count:
- Removed vendor marketing launches (zero-hype rule): 142 Lyria 4, 078 Gemini Titanium,
  092 Gemini Helium robotics, 146 Perplexity browser-API, 147 Nubank feature. Kept 234
  (Grafana — open-weight model, public artifact) and 123 (Claude Conjectures — public
  discovery catalog + grant), which ship usable/inspectable artifacts, not just an announcement.
- Dropped 053: it is the GitHub repo that main-journal 066 (Meta code-proof) open-sources —
  the same release under a second URL.
- Restored (build-log / method / case pieces, each annex-worthy on its own): 011 (SkyOne
  clone build-log, promised in the T8 plan), 083 (invariant engineering), 186 (Figma Data OS),
  076 (Ollama app build-log), 062 (alaya MCP), 031 (Bedrock AgentCore case).
- Consolidated 13 candidate sections → 10 coherent sections (these become the STEP_08 scaffold).

Signals: Supabase export_curation_flags.py returned 0 flags this cycle (no human pre-curation
signal), so each note carries AI scores: ap=annexPotential, uq=uniqueness, mj=mainJournal (0-100).
mj is high across the board because the pool is exceptionally strong — coverage-gap rescues, not
weak leftovers. 47 selected. Per past human feedback the annex only ever expanded (36→49); size
is set by the rule, not a target.
-->

## 1. フロントエンド・デザイン・UXの現在地

- [x] 209. https://speakerdeck.com/azukiazusa1/slide-d6333a95-4249-47fb-846d-f5f7147c4460
  <!-- AI時代にフロントエンドの専門性が「実装」から「検証環境整備・UXの審美眼」へ移る論。主テーマが扱わないフロント領域の核。ap=30 uq=5 mj=92 -->
- [x] 208. https://speakerdeck.com/ypresto/coding-agent-and-frontend-ops
  <!-- 激増するCIコスト・品質管理を"Frontend Ops"という役割で受け止める運用論。209と対で読める。ap=30 uq=5 mj=90 -->
- [x] 189. https://cocoda.design/itomakiko/p/p025d4c96b7b4
  <!-- DMM電子書籍チームの「無人ユーザビリティテスト」とコードベースUI生成の実装事例。具体的・再現性高い。ap=15 uq=5 mj=92 -->
- [x] 226. https://blog.lai.so/llm-ui-smells/
  <!-- AI生成Webデザイン特有の「AI臭さ(LLM UI Smells)」を分解し回避策まで示す。他にない切り口。ap=35 uq=5 mj=85 -->
- [x] 197. https://www.smashingmagazine.com/2026/12/accessibility-debt-vibe-coding/
  <!-- vibe-codingが生むアクセシビリティ負債という品質面の死角。T4(安全)とは別軸の「品質負債」。ap=15 uq=5 mj=85 -->
- [x] 102. https://developer.chrome.com/blog/devtools-agents-context-comments
  <!-- Chrome DevToolsの要素・ネットワークに直接コメントしてエージェントに精密指示する新機能。実務ツール。ap=10 uq=5 mj=95 -->

## 2. ローカルLLM・オンデバイス・推論効率

- [x] 028. https://nowokay.hatenablog.com/entry/2026/12/18/030822
  <!-- 2026年ローカルLLMの総括(月別)。この領域のアンカー的レビュー。ap=30 uq=5 mj=90 -->
- [x] 230. https://pc.watch.impress.co.jp/docs/column/nishikawa/2164305.html
  <!-- 同じQwen4-35Bでも推論エンジン5本で速度13倍差を実測。効率の一次データ。ap=25 uq=5 mj=90 -->
- [x] 149. https://sebastianraschka.com/llm-architecture-gallery/memory-calculator/
  <!-- Raschka氏のLLMメモリ/速度シミュレータ。手を動かす人の定番ツール。ap=30 uq=5 mj=95 -->
- [x] 080. https://developer.chrome.com/blog/mwg-technical-deep-dive
  <!-- コーディングエージェント向けローカルベクトル検索を507MB→7MBへ。効率の好例。ap=35 uq=5 mj=95 -->
- [x] 165. https://github.com/51bodila/all-uncensored-ai
  <!-- スペック自動検知で「検閲なし」ローカルLLM環境をワンコマンド構築するOSS。edgyだが実在ツール。ap=50 uq=4 mj=88 -->
- [x] 076. https://zenn.dev/972697325291316/articles/ce108d386849af
  <!-- Ollamaローカルアプリ開発でLLM Gateway・自動検証・エージェントループを設計した実運用 build-log。ap=15 uq=4 mj=95 -->

## 3. 音声・音楽・映像の生成

- [x] 070. https://huggingface.co/Aratako/Irodori-TTS-v5-Small
  <!-- 日本語TTS Irodori v5の大型更新(Rectified Flow DiT, タグ制御)。オープンウェイト公開=国産音声合成の最前線。ap=60 uq=5 mj=88 -->
- [x] 262. https://zenn.dev/mkj/articles/b706cbd972e44c
  <!-- 中間表現を差し替えて再学習なしに読みを制御するTTS手法SpeechSplice。070とは別角度(制御手法)。ap=15 uq=5 mj=92 -->
- [x] 237. https://blog.craftz.dog/how-i-auto-generate-narrated-feature-videos-for-my-app-with-remotion-and-claude-code/
  <!-- Claude Code+Remotionで機能説明動画を音声付き自動生成。個人開発者の実務ワークフロー build-log。ap=8 uq=5 mj=92 -->

## 4. データ基盤とオブザーバビリティ

- [x] 073. https://speakerdeck.com/gappy50/kurashiru-data-ontology
  <!-- AI時代のデータ基盤=「業務を動かすオントロジー」。データエンジニアの役割進化。この領域のアンカー。ap=75 uq=5 mj=92 -->
- [x] 234. https://grafana.com/press/2026/12/10/grafana-labs-introduces-specialized-open-weight-and-decision-models/
  <!-- Grafanaの可観測性特化モデルO11y-1 Flash(オープンウェイト)+評価モデルGavel-1。特化型モデルの実例(weights公開あり)。ap=75 uq=5 mj=95 -->
- [x] 088. https://netflixtechblog.com/how-netflix-sees-inside-genai-requests-09a835d6335a
  <!-- Netflixがサービスメッシュ(Envoy)でGenAIリクエストを低遅延観測する基盤。大規模運用の裏側 build-log。ap=40 uq=4 mj=90 -->
- [x] 253. https://zenn.dev/layerx/articles/be5fd4f2b8914d
  <!-- Datadog Bits AIにアラート調査をほぼ委譲するまで(LayerX)。SRE運用自動化の実践。ap=30 uq=4 mj=90 -->
- [x] 186. https://www.figma.com/blog/how-we-built-a-data-ecosystem-for-ai-agents/
  <!-- Figma社内のAIエージェント向けデータ基盤「Data OS」構築事例。build-log。ap=30 uq=5 mj=95 -->

## 5. AI運用のコスト構造と事故

- [x] 140. https://www.thepricer.org/ai-was-cheap-until-we-couldnt-work-without-it/
  <!-- 定額使い放題から従量・制限へ。依存を背景にした実質値上げの実態分析。anti-hype。ap=95 uq=5 mj=85 -->
- [x] 269. https://zenn.dev/timetree/articles/ci-llm-cost-weekend-loop
  <!-- Renovate×自作Actionの無限ループで週末25hにVertex AI料金15万円。コスト事故の一次記録。ap=5 uq=5 mj=95 -->
- [x] 274. https://qiita.com/ko-kawakami/items/a6b2cff27bc557f4e20c
  <!-- Claude Code上限回避の節約術25種を実測検証。現場の運用知。ap=15 uq=5 mj=95 -->
- [x] 264. https://zenn.dev/kobao/articles/f94bc10f92f0ef
  <!-- Claude Code製の投資bot300体を検証不足で運用し1週間で1,000万円損失。失敗からの教訓。ap=30 uq=5 mj=92 -->

## 6. エージェントの接続基盤・MCP・公共サービス

- [x] 099. https://developers.googleblog.com/connecting-the-agentic-web-with-ard-and-ai-catalog/
  <!-- Google/AWS/MSが暗号学的信頼に基づくエージェント発見規格ARD+AI Catalogで連携。接続層の標準化(複数社の規格、単独ベンダ発表ではない)。ap=80 uq=4 mj=95 -->
- [x] 176. https://www.apollographql.com/blog/why-ai-agents-need-your-apis
  <!-- エージェントにはAPIを「ガバナンス付きグラフ層」として統合すべきという設計論。接続の概念整理。ap=70 uq=4 mj=90 -->
- [x] 062. https://tech-blog.tabelog.com/entry/advent-calendar-20261216
  <!-- 阿頼耶識MCP「alaya」=エージェント間/組織でコンテキストを共有・蓄積するリモートMCPサーバの開発と実証。OSS/build。ap=8 uq=5 mj=92 -->
- [x] 031. https://tech.layerx.co.jp/entry/agentcore-mcp-platform
  <!-- Amazon Bedrock AgentCoreで認証/認可/クレデンシャルを一元化したエージェント共通基盤の構築事例。ap=30 uq=4 mj=90 -->
- [x] 005. https://www.digital.go.jp/assets/contents/node/basic_page/field_ref_resources/e2a06143-ed29-4f1d-9c31-0f06fca67afc/d6556305/20261217_resources_standard_guidelines_guideline_01.pdf
  <!-- デジタル庁「AI駆動開発実践ガイドブック」。政府システムへのAI導入ルールの一次資料(PDF)。ap=20 uq=4 mj=95 -->
<!-- (062/031 URLs corrected to the real sources.md entries during gate revision) -->
- [x] 104. https://digital-agency-news.digital.go.jp/articles/2026-12-16-1
  <!-- 行政とAIをつなぐMCP。補助金検索/マイナポータル案内を自然言語で。公共×MCPの政策面。ap=35 uq=5 mj=92 -->
- [x] 105. https://digital-agency-news.digital.go.jp/articles/2026-12-16-2
  <!-- 奈良市がガバメントクラウドで個人情報を守りつつ生成AI実証。自治体の実装事例。ap=30 uq=4 mj=92 -->

## 7. ロボティクス・身体性とAIによる科学的発見

- [x] 141. https://blog.comma.ai/openpilot1.0/
  <!-- openpilot 1.0=E2Eで運転を統合制御(OSS)。身体性AIのアンカー。ap=15 uq=5 mj=92 -->
- [x] 270. https://zenn.dev/nttdata_tech/articles/2bb03e9ae0b0c6
  <!-- LLMとVLA(SmolVLA)の推論構造をローカル実測比較。Token生成→Action生成の解剖。ap=35 uq=5 mj=90 -->
- [x] 123. https://www.anthropic.com/conjectures
  <!-- Claude Conjectures=公開ゲノムから生物学的発見候補を大量生成した公開カタログ+1億ドル検証助成。AI科学の象徴(検証可能な成果物あり)。ap=15 uq=5 mj=95 -->
- [x] 042. https://arxiv.org/abs/2605.26087
  <!-- DiscoverPhysics=未知の物理法則をゼロから「発見」する能力のベンチマーク。想起でなく発見を測る。ap=15 uq=5 mj=92 -->

## 8. 検証・ガードレール・堅牢化と研究

- [x] 017. https://claude.dev/blog/rethinking-claude-code-best-practices/
  <!-- Claude Code運用を「プロンプト」から「サンドボックス+自動承認+検証フック」へ。基盤構築の再考。ap=5 uq=5 mj=95 -->
- [x] 249. https://zenn.dev/yy_ha/articles/aws-agent-guardrails-practice
  <!-- AIにAWSを触らせる前にIAM Denyと踏み台で権限・課金を設計せよ。実践ガードレール。ap=50 uq=4 mj=92 -->
- [x] 256. https://zenn.dev/levtech/articles/c022b2c9d5c019
  <!-- E2EをAIに丸投げする前に型とリントでテスト層を自動検証。保守性の担保。ap=35 uq=5 mj=92 -->
- [x] 083. https://www.oreilly.com/radar/invariant-engineering-fixing-the-boundary-between-ai-and-deterministic-code/
  <!-- 確率的なAI出力を決定論的コード(不変条件)で検証・制限する「インバリアント・エンジニアリング」。堅牢化を概念面から補完。ap=15 uq=5 mj=92 -->
- [x] 111. https://modulovalue.com/blog/bugs-in-a-verified-parser/
  <!-- Anthropicの検証済みパーサー「Rattle」(main 037)に潜む3つのバグを第三者が指摘。"形式検証済み"の主張へのリアリティチェック=037の直接的な批判的補完(Principle 2)。 -->

- [x] 038. https://engineers.ntt.com/entry/202612-cognium-world-model/entry
  <!-- NTTドコモビジネスの世界モデルCognium=決定論的計算でエージェントの「知ったかぶり」を排除。信頼性研究。ap=35 uq=5 mj=92 -->
- [x] 026. https://agentic.tracebit.com/agents-play-games/
  <!-- 攻撃型AIを「報酬」ミニゲームで誘惑・停滞させる防御研究。エージェント挙動の実験報告。ap=10 uq=5 mj=95 -->

## 9. AIプロダクトの倫理・カルチャー・振り返り

- [x] 181. https://uxdesign.cc/ai-isnt-to-blame-the-people-who-own-it-are-919b53be234f
  <!-- 「AIは悪くない、所有する人間が問題」。10年AI製品に携わったデザイナーの責任論。ap=35 uq=5 mj=92 -->
- [x] 184. https://uxdesign.cc/the-safe-ai-choice-means-paying-a-premium-to-fall-behind-e933231a3cce
  <!-- 「責任回避のための有名ブランドAI選び」が企業の停滞を招くという逆説。導入論の盲点。ap=40 uq=5 mj=90 -->
- [x] 183. https://uxdesign.cc/keeping-a-conversation-honest-1b4a7708dd29
  <!-- ハルシネーションを防ぐ「意図的な摩擦」のUX原則(Yale Signal Archive)。信頼性を設計で担保する側。ap=35 uq=5 mj=92 -->
- [x] 287. https://qiita.com/haruty/items/3830526195519a1b8c76
  <!-- AI専用SNS「Moltbook」のその後。AI集団の行動が人間より昆虫のスティグマジーに近いという考察。ap=15 uq=5 mj=98 -->
- [x] 002. https://blacklight.science/posts/papers-report-rng-data/
  <!-- 500超の論文で乱数が「実測データ」として捏造・流用。研究不正の衝撃的な一次調査。ap=5 uq=5 mj=95 -->
- [x] 231. https://nyosegawa.com/posts/simulacra/
  <!-- AIパートナーとの永続共生を掲げるSimulacra再始動。個人の起業宣言という異色の一本。ap=10 uq=5 mj=92 -->
- [x] 303. https://qiita.com/Ryo-Nakano/items/40ca338659ae49be344f
  <!-- SF小説のガジェットをAIで3Dモデル化し読書体験を拡張。創作×AIの遊び心ある一本。ap=75 uq=5 mj=85 -->

## 10. フロンティア製品のハンズオンとクローン

- [x] 118. https://github.com/web-casa/divemakeup
  <!-- Go製・約30MBの軽量/高セキュリティなOSS版Skydive代替。T8のOpenAI Skydive(047)を実装側から補完。ap=12 uq=5 mj=88 -->
- [x] 011. https://www.techno-edge.net/article/2026/12/17/6042.html
  <!-- Skydive登場後のOSSクローン乱立を概観しつつ、筆者が自作デスクトップエージェント「SkyOne」を開発した build-log。ap=30 uq=5 mj=90 -->
- [x] 266. https://zenn.dev/acntechjp/articles/689f7c122b0669
  <!-- Claude Duet(T8/206)の依頼をWeb版Claude Codeに数分で自動実行させる仕組み。使い込みの実践。ap=30 uq=5 mj=95 -->
- [x] 025. https://zenn.dev/altiveil/articles/bb2c8ab5a2922b
  <!-- Metaの常駐AIエージェント「Muse」Windows版のOS権限/サンドボックスの構造的限界を59項目で棚卸し。ベンダ製品(T8のMuse系)の運用リアル。ap=70 uq=5 mj=95 -->
- [x] 293. https://qiita.com/john-Q/items/819c3c343439caf19cc0
  <!-- 常駐型「Muse」をGit構成管理とシェルで企業システムのように統治する設定集。運用の極北。ap=10 uq=5 mj=95 -->

---

## Added 2026-12-31 on human direction (+16)

User-supplied list (omitted→annex). Coverage-gap rescue + main-theme complements:
frontend/design craft, verification implementations, reflective/retrospective and
ethics pieces, plus vendor open-model / frontier items flagged zero-hype with their
claims attributed. See criteria/annex_curation_criteria.md (Principle 6 coverage-gap).
NOTE: this reverses two earlier gate calls recorded in the rationale block above — 053 (dropped then as the same release as main-journal 066; re-added as the installable repo, framed distinctly from 066's blog) and the vendor-launch exclusion (now admitting 020 Muse Video 2 / 121 Mistral 5 / 223 GPT-6.3 Astra, each a distinct URL, zero-hype with claims attributed) — on explicit human direction 2026-12-31.

- [x] 032. https://note.com/kgsi/n/n39ef074ef515
  <!-- AIデザイン品質を仕組み化する『デザインハーネス』7パターンと導入の移行パス（フロントエンド craft） -->
- [x] 046. https://qiita.com/Pulsar-K/items/8e34d397088a9caf2d05
  <!-- AI駆動開発で『ビルドなし・Vanilla JS』へ回帰する構成論。LLMとの相性と依存の引き算（フロントエンド craft） -->
- [x] 079. https://developer.chrome.com/blog/cross-browser-by-default
  <!-- Chrome発Modern Web Guidance 1.0。BaselineでエージェントのフォールバックをAI自動選択（Web標準 craft） -->
- [x] 243. https://www.mitsue.co.jp/knowledge/blog/a11y/202612/16_1748.html
  <!-- 視覚障害エンジニアが2026のAI活用変化を振り返る。スクリーンリーダーAI・Computer Use・地図連携と土台の重要性（アクセシビリティ/振り返り） -->
- [x] 121. https://mistral.ai/news/mistral-5/
  <!-- Mistral 5 Nano/Flash（NemoChonks）プレビュー。95B(7B)/422B(24B)オープンウェイト、ベンダ主張のベンチ（オープンモデル） -->
- [x] 020. https://research.meta.ai/blog/muse-video2-and-image2
  <!-- Meta Muse Video 2/Image 2発表。最大30秒生成・3D→映像編集、API料金明示（映像生成の最新動向、ベンダ発表） -->
- [x] 089. https://netflixtechblog.com/isolating-observing-and-controlling-ai-agents-c8f6e4c505e7
  <!-- NetflixのAgent Sandbox。bubblewrap/seatbelt＋MITMで隔離・観察、学習モード断念の運用教訓（オブザーバビリティ/LLMOps） -->
- [x] 191. https://blog.github.com/ai-and-ml/how-github-copilot-fusion-picks-a-model-and-other-questions-from-github-copilot-day/
  <!-- GitHub Copilot Fusionのモデル選択（single/cascade/critique）解説。41%/58%減は対Opus5.5Max・推計値（エージェント基盤） -->
- [x] 018. https://aws.amazon.com/jp/blogs/news/announce-aidm-ets/
  <!-- AWSのE2E Testing Skill。エージェントがPlaywright探索→EARS/Gherkin提案→人がレビュー→決定論的テスト生成（検証テーマの実装寄り） -->
- [x] 053. https://github.com/facebookresearch/code-proof
  <!-- Metaのcode-proofリポジトリ。breeze/flight/certの3レーンでLean4バグ検出とCの形式証明（主テーマ3=メイン066の実装補完、Apache-2.0） -->
- [x] 074. https://speakerdeck.com/izumin5210/beyond-the-software-factory-toward-an-open-kitchen
  <!-- 『ソフトウェア工場』の限界を突き『オープンキッチン』を提唱する開発プロセス論（主テーマ1への別角度の補完） -->
- [x] 012. https://shuymn.me/posts/2026-12-17-rethinking-software-factory
  <!-- Software Factory・形式検証への傾倒に異を唱え、Naur『Theory Building』で本質的複雑さへ回帰する論考（主テーマ1/3への批判的補完） -->
- [x] 035. https://speakerdeck.com/oikon48/claude-code-2026-2027
  <!-- Claude Code中心に2026振り返り・2027展望。検証がボトルネック化、ハーネスと基礎への投資（振り返り） -->
- [x] 114. https://news.ycombinator.com/item?id=50954030
  <!-- Ask HN発、AI時代のライセンスの意義を巡る議論まとめ。侵害かフェアユースか、非対称性、制度案（倫理/IP、コメント発） -->
- [x] 223. https://ascii.jp/elem/000/004/460/4460479/
  <!-- ASCIIによるGPT-6.3 Astra作例紹介。公表ベンチ＋Xの第三者作例（裏取りなし）、ハイプは記事の筆致（フロンティア作例） -->
- [x] 057. https://speakerdeck.com/diggymo/claude-projects-ga-benri-sugi-te-claude-code-agent-view-kara-norikaeta-hanashi
  <!-- VS Code Agent ViewからClaude Projectsへ乗り換えた実践。自動スレッド/共有/クラウド常駐（ツール運用の実務） -->
