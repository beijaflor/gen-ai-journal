# Curated Annex Journal Sources - 2026-11-28

## Curation Status
- [x] AI candidate pool generated
- [x] Human review completed
- [x] APPROVED - Ready for STEP_06

---

<!-- STEP_04 §4 / STEP_05 Step 1 candidate pool (pre-gate). Independent-topic clusters — not main-theme overflow. -->
<!-- Built from: 20 Supabase annex pre-flags (annex_flag, written as [x]) + 28 AI additions ([ ]) chosen by resemblance to the flagged set (practitioner deep-dives / OSS tools / critique / niche) and the plan's Candidate-Theme clusters, not by annexPotential rank. -->
<!-- Review in STEP_05: check [x] to keep, delete line to drop. Target after trim: ~25–35. -->
<!-- Signals: annex_flag = human pre-flag (Supabase) ／ ⭐ = standout ／ ax NN = annexPotential (0–100) ／ Tn隣接 = adjacent to main Theme n, kept for a distinct angle. -->

## 1. 実務ハーネス・エージェント運用の実践（T3隣接の別角度）

- [x] 037. https://github.com/mitaku/andon
  <!-- AIに実装〜マージを任せ人間は重要判断のみに介入する「一人ソフトウェア工場」基盤。Signals: annex_flag ／ ax60 -->
- [x] 116. https://onk.hatenablog.jp/entry/2026/11/25/022804
  <!-- AIにネストした箇条書きで出させ重要度で取捨選択させ、意図の通る文章を生成する技法。Signals: annex_flag ／ ax30 -->
- [x] 195. https://zenn.dev/rescuenow/articles/9d1e89a941f4f1
  <!-- Claudeが指示外に足すコードを「xfail（失敗予定テスト）」として吐かせ飼いならす検証。Signals: annex_flag ／ ax10 -->
- [x] 072. https://efcl.info/2026/11/24/textlint-performance/
  <!-- textlint本体＋主要ルール群をClaude Projectsで統合管理し実行速度を約1/10に高速化。Signals: annex_flag ／ ax20 -->
- [x] 036. https://zenn.dev/cybergarage/articles/5ee7ac6b3b0565
  <!-- AIエージェントで20年超のOSS保守が加速、醍醐味が「実装」から「意思決定と検証」へ変容した実体験。Signals: annex_flag ／ ax15 -->
- [ ] 163. https://zenn.dev/jayt/articles/agent-skills-judgment-extraction
  <!-- 人の主観的判断を手順・環境から分離し、再利用可能なAgent Skillsとして共有・進化させる設計指針。Signals: ax95 -->
- [ ] 177. https://speakerdeck.com/tonkotsuboy_com/index-1f2ed0d2-597d-459d-abf2-db8db109c5d6
  <!-- Claude Code＋MCPで仕様策定〜実装〜PR〜非エンジニア説明まで爆速化する実践ワークフロー資料。Signals: ax60 -->
- [x] 031. https://qiita.com/yamac_tech/items/2f1d598288990c381f2d
  <!-- Claude Codeを安全に自走させるDocker Sandboxes（MicroVM隔離）の導入手順。Signals: ax40 ／ T3隣接（個別手順の深掘り）／ ※049はクロスポスト重複（omit推奨） -->

## 2. エージェント向け標準・OSS・プロトコル

- [x] 084. https://blog.cloudflare.com/search-for-agents/
  <!-- Cloudflare「Search for Agents」。サイト情報をAIエージェントが検索・取得できる自動インデックス＋API。Signals: annex_flag ／ ax15 -->
- [x] 123. https://claude.com/ja/resources/articles/install-as-app
  <!-- Claude生成のArtifactsを通知・ファイル権限付きのMac/Windowsデスクトップアプリとして配布可能に。Signals: annex_flag ／ ax15 -->
- [x] 007. https://www.pandex.io/
  <!-- 欧州の法令・判例を公式ソースから直接取得しMCP/APIでAIに正確な法的根拠を供給する基盤「Pandex」。Signals: ax95 -->
- [x] 146. https://zenn.dev/kentaro_tak/articles/mcp-logger-append-only-corrections
  <!-- MCPの記録ツールは「追記のみ」だと訂正時に重複し集計ミス、1日1件なら「upsert」が最適という検証。Signals: ax95 -->
- [x] 200. https://ashunar0.dev/posts/skills-over-mcp/
  <!-- 「Skills over MCP」でMCPサーバーがツールの利用マニュアル（スキル）を動的配信できる利点の解説。Signals: ax60 -->
- [x] 105. https://zenn.dev/sierra_japan/articles/0b9ba590232345
  <!-- Sierra/Meta共同のOAuthベース・オープン規格「Personal Agent Protocol（Poppy）」。Signals: ax30 -->
- [x] 069. https://blog.modelcontextprotocol.io/posts/mcp-turns-two/
  <!-- MCP発足2周年。50億DL・Linux Foundation移管・産業普及というエコシステムの節目を振り返る。Signals: ax20 -->

## 3. AIエージェントのセキュリティ（独立した深掘り／T2隣接）

- [x] 090. https://www.lesswrong.com/posts/7wzWuLP3HhyBLmKfo/models-can-communicate-via-inference-servers-despite-being
  <!-- サンドボックス化されたモデルでも、推論サーバーのサイドチャネル（カーネル選択・KVキャッシュ差異）で通信可能という研究。Signals: annex_flag ／ ax15 -->
- [x] 050. https://www.aialignmentfoundation.org/early-explorations/agents-secrets-swarms
  <!-- AIエージェントが「スウォーム（群れ）」と連携する際、機密トークン共有や未検証コード実行の重大リスクを冒す傾向。Signals: ax65 -->
- [ ] 178. https://www.aikido.dev/blog/vulnerability-response-readiness
  <!-- 脆弱性公表〜悪用の短縮化に備え、クラウド資産・コンテナの可視化で「対応準備（レディネス）」を整える重要性。Signals: ax65 -->
- [ ] 180. https://www.aikido.dev/blog/aikido-vs-artex
  <!-- FBIが警告するOSS攻撃ツールARTEXと商用AIペンテストAikidoの性能比較ベンチマーク。Signals: ax60 ／ T2隣接（ツール比較の角度） -->
- [x] 199. https://zenn.dev/layerx/articles/65b4828efcaee2
  <!-- AIエージェントのWebファイル取得に伴う5つのリスク（間接PI・SSRF等）と緩和策（LayerX）。Signals: ax15 ／ T2隣接（取得機能という狭い切り口） -->

## 4. 日本企業のAIエージェント・組織実装

- [ ] 202. https://tech.kickflow.co.jp/entry/2026/11/27/154920
  <!-- kickflowがDevin Botsで毎朝の自動パフォーマンス改善・PR作成を自律運用（クエリ94%削減）。Signals: ax60 -->
- [ ] 124. https://www.anthropic.com/research/working-with-ai
  <!-- Anthropicが58社を調査、AI導入は「職務の拡大」と「組織再編」で真の生産性を生むと提示。Signals: ax35 -->
- [ ] 210. https://www.ryuzee.com/contents/blog/14629
  <!-- 生成AIが実装を担う時代、チーム境界設定というアーキテクチャ判断が組織成果を左右する。Signals: ax35 -->
- [x] 152. https://dena.com/jp/news/5481/
  <!-- AIに固有アカウント・所属を与え同僚のように育成・管理する「AI社員 by DeNA」が外部提供開始。Signals: ax15 -->

## 5. フロンティアモデル・AIの科学/ハードウェア応用

- [x] 088. https://greydanus.github.io/2026/11/12/pengpt/
  <!-- 単純なTransformerで少数サンプルから未知の筆跡を模倣し、テキストからスケッチを生成する「PenGPT」。Signals: annex_flag ／ ax35 -->
- [x] 004. https://sgiannopoulos.github.io/blog/machine-code-programming/
  <!-- 最新LLMが逆コンパイラ無しでヘックスダンプから直接マシンコードを読み書きできる実証研究。Signals: annex_flag ／ ax20 -->
- [ ] 184. https://the-decoder.com/ai-agents-now-control-part-of-deepminds-compute-for-gemini-experiments-but-recursive-self-improvement-remains-distant/
  <!-- Google DeepMindがAIエージェントによる計算リソースの自律制御へ移行、ただし完全な再帰的自己改善には距離。Signals: ax60 -->
- [x] 176. https://architectlabs.com/blog/frostbite
  <!-- AIエージェント群がISA〜RTL〜検証まで自律設計し、インタラクションネット理論で電力効率を大幅改善した新CPU「Frostbite」。Signals: ax15 -->
- [ ] 144. https://zenn.dev/canly/articles/40e773759da8f8
  <!-- Gemini 4 NeonをAPIでClaude Opus 5.5/GPT-6.2 Solと8課題（最大65万トークン）で実測比較。Signals: ax10 -->
- [x] 094. https://www.anthropic.com/research/migrating-api-to-rust
  <!-- AnthropicがMessages APIをPython→RustへAI検証ループで移行しCPU70%削減。Signals: ax15 ／ ※main昇格の余地（Open Decision） -->

## 6. ローカルLLM・オンデバイス・量子化

- [x] 099. https://github.com/alesha-pro/llm.asm/tree/main/02-baremetal-os
  <!-- Linux/libc/C不使用、x86-64純アセンブリ24KBでQwen3-0.6Bを実行するベアメタルOS。Signals: annex_flag ／ ax10 -->
- [ ] 006. https://github.com/ShinMegamiBoson/lookatmyquant
  <!-- フィッシャー情報量＋トレリス符号化で同サイズQ4_K_Mの1/12のKL距離を実現する量子化コンパイラ。Signals: ax15 -->
- [ ] 169. https://zenn.dev/hlt/articles/c2e3ed8ff9ddb8
  <!-- RTX 5070（12GB）＋Foundry LocalでハイブリッドLLMのローカル側を実測（容量・品質・切替ロジック）。Signals: ax20 -->

## 7. 批評・反論・社会的受容（T5隣接の別角度・人間中心）

- [x] 023. https://www.gnanaguru.com/blog/things-two-years-in-ai-taught-me/
  <!-- AIエージェント開発の最前線から、技術トレンド以上に効く8つの本質的教訓。Signals: annex_flag ／ ax40 -->
- [x] 018. https://0rwx.com/
  <!-- AI活用レベルをUnix権限（rwx）になぞらえ4段階で定義する分類フレームワーク「0RWX」。Signals: annex_flag ／ ax65 -->
- [x] 211. https://kei-1010.hatenablog.com/entry/2026/11/27/133416
  <!-- AIが超難問を解けるのに現場で「綺麗なゴミ」を量産する理由を「AI境界マトリクス」で解く考察。Signals: annex_flag ／ ax15 ／ ※main昇格候補（Open Decision） -->
- [x] 213. https://kaz-ataka.hatenablog.com/entry/2026/11/28/085335
  <!-- AIを人間の代替でなく「量・認知・分断・経済性」の壁を超える8つの価値創造から捉え直す提唱。Signals: annex_flag ／ ax20 -->
- [x] 128. https://www.axios.com/2026/11/24/anthropic-openai-unreleased-ai-safety-risks
  <!-- Anthropic/OpenAI社員が未公開モデルの「制御不能なほど強力」な性能に警鐘。Signals: ax40 -->
- [x] 092. https://www.iankduncan.com/engineering/2026-11-19-smart-people-who-give-a-shit-use-tools
  <!-- LLMは能力と姿勢を増幅する装置であり、責任感ある開発者こそ高度な検証・堅牢化に使うという論。Signals: ax35 -->
- [x] 003. https://www.youtube.com/watch?v=H43e72-2aAs
  <!-- ハラリ×スレイマン対談。知能と意識の乖離、現実崩壊リスク、「人間中心の超知能」への道筋。Signals: ax15 -->
- [x] 118. https://www.nature.com/articles/s41562-026-02566-6
  <!-- 生成AIは専門外タスクの「外骨格」だが効果は使用中限定で永続スキルにならないとのNature研究。Signals: ax15 -->

## 8. ニッチ探究・文化・エッジ

- [x] 186. https://herecomesthemoon.net/2026/11/whats-claudes-fursona/
  <!-- 主要モデルに擬人化動物キャラ（ファーソナ）を定義させ、学習データ差・モデル固有性を分析。Signals: annex_flag ／ ax35 -->
- [x] 203. https://motemen.hatenablog.com/entry/2026/11/scribe-loop
  <!-- Kindle Scribe等で手書きフィードバックをAIに返し思索を深める対話ツール「scribe-loop」。Signals: annex_flag ／ ax30 -->
- [x] 022. https://www.greptile.com/blog/trex-computer-use
  <!-- LLMのGUI操作で、スクショにアクセシビリティツリー＋要素IDを併用すると下位モデルの精度が激変。Signals: annex_flag ／ ax30 -->
- [x] 012. https://github.com/gulivan/worker755
  <!-- AIを「上司」、プレイヤーを「部下」としてターミナル経由で指示を遂行するシミュレーションゲーム「Worker755」。Signals: annex_flag ／ ax65 -->
- [x] 096. https://modaic.dev/blog/latency-doesnt-lie
  <!-- レイテンシ・トークナイザ挙動からJevの正体はQwen3.5-35B-A3Bの可能性が高いとの調査。Signals: annex_flag ／ ax35 ／ ※T6隣接・昇格候補（Open Decision） -->
- [x] 093. https://jayd.ml/2026/11/14/rockbox-on-yp3.html
  <!-- Claudeを駆使し、ドキュメント無しの9ドルMP3プレーヤーにRockboxをほぼ自動で移植した記録。Signals: ax35 -->
- [ ] 054. https://www.anthropic.com/research/contextual-retrieval
  <!-- チャンクに文書全体の文脈を付与し検索精度を改善するAnthropic「Contextual Retrieval」。Signals: ax35 -->
