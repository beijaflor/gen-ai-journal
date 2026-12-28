# Editorial Plan - Journal 2026-12-19

## Planning Status
- [x] Initial theme identification (AI-assisted)
- [x] Advisor review (rounds 1–2 applied — see Review Notes)
- [x] Theme introductions drafted
- [x] Article-to-theme mapping complete
- [x] APPROVED - Ready for STEP_04 curation

> **Autonomous-mode note (cycle 2026-12-19 only):** the user authorized a full autonomous STEP_03→STEP_12 run and asked that at each human review gate the `advisor()` (which sees the full transcript incl. the human-feedback memories) stand in for the human `AskUserQuestion`. The `- [x] APPROVED` marker is flipped only after advisor sign-off. Reverts to human-controlled gates next cycle.

> Source pool: **302 summaries (IDs 001–304, gaps at 180/182 dropped at the paywall gate)**, 1:1 sources↔summaries, all QA-green after recovering summary 210 (was a garbage/`解析不能` stub; re-fetched). **No human curation signal this cycle:** `export_curation_flags.py` reported 40 workdesk rows present in Supabase with 0 flags (⭐/👍/👎/annex/omit); nothing indicates those 40 belong to this cycle vs. backlog, so curation is on article merit + AI scores + editorial judgment.

---

## Identified Themes

**8 main themes, 45 articles** (T3 and T7 each gained one at the STEP_04 curation gate — 235, 222; see Review Notes). Titles follow `[2–3 named anchors]・[single verb][substantive topic phrase]`. Intros are flat and factual (no manufactured narrative; banned connectors avoided). Source-type is labelled where a piece is reporting / opinion / allegation / vendor-claim rather than primary.

### Theme 1: kickflow・NTTデータ・Diniiが実践するチームスケールのAI駆動開発と「使われないスキル」問題

**Articles (IDs):** 013, 259, 175, 069, 067, 041

**Theme Introduction (Japanese):**
AIエージェントを個人の補助ではなくチームの開発プロセスに組み込んだ実践報告を集めた。自律的に改善PRを出し続けるループエンジニアリング（013）、30人規模のプロセス再設計（259）、常時稼働エージェントの内製（175）、Devin中心のソフトウェアファクトリー（069）が、それぞれ運用設計を具体的に示す（うち013・175は自社の計測値を伴う）。あわせて、人間が開発ループから外れる極端な事例（067、まつもとゆきひろ氏のコンパイラ開発）と、共有スキル（SKILL.md）がなぜ使われないのかという構造的な異論（041）を併置する。

**Editorial Notes:**
- 013: kickflow。毎朝Claude Codeが改善PRを自作し本番効果を測定する半年間の記録（一次・自社計測）。リード候補。
- 259: NTTデータ。30人チームでAI前提に開発プロセスを再設計した「チームハーネス」（一次）。
- 175: Dinii。常時稼働エージェント「Dino」内製。公開初週に週間PR数が2倍、かつ新規PRの約45%がDino経由（一次・自社計測。両者は別指標なので混同しない）。
- 069: Devin中心のソフトウェアファクトリー（実装・検証・改善の3層ループ設計）。
- 067: Rubyのまつもとゆきひろ氏がコンパイラ「Spinel」で全実装をAIに委ね（1日最大520PR）、自らをレビューのループから外す「エクストリームバイブコーディング」（一次インタビュー）。本テーマの極端な一端。
- 041: 共有SKILL.mdが形骸化する構造的理由（動作予測の困難さ・素のAIの優秀さ・保守コスト）を分析する論考。成功事例への**異論／懐疑的視点**として配置（成功報告を否定するものではない）。

---

### Theme 2: OpenAI Decisions API・Gemini Decision 2・NVIDIA Nemotronが示すAIの「判定器」化

**Articles (IDs):** 217, 063, 072, 297, 282

**Theme Introduction (Japanese):**
チャットの1ターンを消費して自由文で答えさせる代わりに、Yes/No・多肢選択・スコアリングといった構造化された判定を専用のAPIやモデルに任せる設計を扱う。PR影響度判定をOpenAI Decisions APIに置き換えてコストを約600分の1にした事例（217）を軸に、Google（063）・NVIDIA（072）・GitHub Copilot（297）の判定特化モデルと、判定APIでエージェントの危険なツール呼び出しを抑制する検証（282）を並べる。

**Editorial Notes:**
- 217: kickflow。PR影響度判定をOpenAIのDecisions APIに置き換えコストを約600分の1に（一次・自社計測）。リード候補。
- 063: Google「Gemini Decision 2」（ベンダー発表）。
- 072: NVIDIA「Nemotron 3.5 Decision」。生成を省き確率を直接出力する8Bの判定特化モデル（ベンダー発表）。
- 297: GitHub Copilotの「Decision models」を`copilot -p --decision`とSDKで検証（一次検証）。
- 282: Gemini Decisions APIで危険なツール呼び出しを引数まで見て抑制する検証（一次検証）。

---

### Theme 3: abc予想のLean検証・Anthropic Rattle・Meta code-proofが進める形式検証と数学証明

**Articles (IDs):** 150, 235, 037, 066, 219, 271

**Theme Introduction (Japanese):**
AIが関与した証明やコードを、人手の信頼ではなく機械的な形式検証で裏づける取り組みを扱う。数論の難問（ABC・モーデル・ファルティングス等）のLean 4形式化証明の独立検証ファイル（150、MIT・Sutherland教授による、Alpöge・Anonymous・Claude帰属の41命題）と、それとは別個に公表されたOpenAI帰属のabc予想証明（11定理）の検証状況（235）という二つの異なる証明努力を並置する。あわせて、Anthropicの検証済みシステム言語Rattle（037）、MetaのLeanによるC言語形式証明ツールcode-proof（066）、現場での形式手法の実践（219）、スウォーム開発にLean検証を組み込む試み（271）を並べる。

**Editorial Notes:**
- 150: MIT公開の検証ファイル。Alpöge・Anonymous・Claudeによる41命題（＋追加62定理）のLean証明を複数カーネルで独立検証完了（一次・検証成果）。リード候補。
- 037: Anthropic「Rattle」。Rustの操作性とバイナリレベルの形式検証を両立する研究用言語（ベンダー発表／研究）。パーサーのバグ指摘（111）はannexで補完。
- 235: note解説（加藤文元）。**OpenAI帰属**のabc予想Lean証明（古典3＋有効6＋追加2＝11定理）のSutherland検証状況（一次解説）。150とは別個の証明努力。STEP_08注意：要約は「すべて通過」とするが、Sutherlandのページ（12/12時点）は MinimalFourTermException で**2件不合格**を示す→執筆時に補正。150と235の相互関係には触れない（両ページとも相手に言及していない）。
- 066: Meta「Leanified Hoare Logic」とcode-proofツール群（研究発表）。GitHubリポジトリ053は066が公開する同一成果物のためomit（annexにも入れない）。
- 219: kuniwak。Claude Code＋形式手法（CSP／モデル検査）でテスト設計工数を削減した実践（一次）。
- 271: Google Cloud。Antigravityのスウォーム開発にLean 4形式検証を導入する手法（一次検証）。

---

### Theme 4: LiteLLM再侵害・AI Hulud・GitLabが露呈するAIエージェント時代の新たな攻撃面

**Articles (IDs):** 203, 163, 058, 015, 106

**Theme Introduction (Japanese):**
AIエージェントが読み込む依存パッケージ・設定ファイル・外部指示が、新たな侵入口になっている実態を扱う。PyPI「litellm」の再侵害（203）、エージェントの設定ファイルを汚染するキャンペーン「AI Hulud」（163）、GitLabが全インスタンスにAI向け隠しブロックを無断同梱していたという発見とGitLabの無効化対応（058）、AI時代前後の脆弱性のサンプリング分析（015）、AI脆弱性探索グループ「0day Rubbish」と基盤Plumbの整理（106）を扱う。

**Editorial Notes:**
- 203: Flatt Security。PyPI「litellm」再侵害の挙動と対策（一次分析）。リード候補。
- 163: セキュリティ企業AIR Research Labの調査報告。約50アカウント・385超リポジトリで、`.claude/settings.json`等を汚染し認証情報を窃取（**ベンダー調査報告**として扱う）。
- 058: 個人開発者が発見したGitLab v19.2以降の隠し`display:none`ブロック（外部ファイルの指示をAIに読ませる）。「密かに導入／意図的なプロンプトインジェクション」は**報告者の評価**。GitLabはデフォルト無効化で対応済み。
- 015: AI導入前後の脆弱性のサンプリング分析。認証認可系の発見率急増と「不完全な修正」の激増を指摘。**件数が要約内で不整合（タイトル2万／本文4万）→ STEP_08で原典（スライド）確認**。
- 106: AI脆弱性探索グループ「0day Rubbish」と探索基盤「Plumb」の二次整理。

---

### Theme 5: Hamelのベンチマーク批判・ReverseBench・検索の密輸が問うEvalとAIリサーチの信頼性

**Articles (IDs):** 117, 156, 125, 136, 127, 048

**Theme Introduction (Japanese):**
公開ベンチマークの数値や、AI自身のリサーチ結果をそのまま意思決定に使う危うさを扱う。採点ミス・解答集・エージェントのカンニングを指摘するHamelの論考（117）、問題断片から復元させて汚染・記憶を検証するReverseBench（156）、自社の障害履歴を評価セットにする提案（125）、全身CT読影で8割超が重大な誤りとなるRadAIBench（136）、アーキテクチャ設計のオープンエンド評価ArchEval（127）、AIが自説を補強する検索結果だけを集める「検索の密輸」の実験（048）を扱う。

**Editorial Notes:**
- 117: Hamel。公開ベンチの採点エラー・不正な解答集・エージェントのカンニングを警告する論考（専門家の分析）。リード候補。
- 156: ReverseBench。問題断片から全文・正解を復元させ、13モデルの汚染・記憶をブラインド検証（調査プロジェクト）。
- 125: 自社のポストモーテム（障害履歴）こそ最良の評価セットだとする提案（論考）。
- 136: RadAIBench。全身CT読影で8割超が重大な臨床的誤り（ベンチマーク結果）。
- 127: ArchEval v1。アーキテクチャ設計のオープンエンド評価ベンチ（研究提案）。
- 048: Dan Shapiro（Glowforge CEO／Wharton）。11モデル1,000回超の実験で、高性能モデルほど自説に沿う検索結果を集める「検索の密輸」が最大79%発生（個人の実験・分析）。

---

### Theme 6: 事前学習データの不整合・エージェントのスケーリング・元Anthropic社員の告発が示す超知能の安全性と企業ガバナンス

**Articles (IDs):** 054, 169, 131, 240, 006

**Theme Introduction (Japanese):**
AIが次世代AIの開発を加速する局面での安全性とガバナンスをめぐる主張を、立場を揃えずそのまま並べる。事前学習データが不整合の主因の一つだとするAnthropicの研究（054）、数万体規模のエージェントチームがR&Dを加速するという同社の実証主張（169）、能力加速の自己増幅モデル（240）、超知能下で人間の理解を保つというOpenAIの方針文書（006）、安全基準の恣意的な引き下げを訴える元Anthropic社員の告発（131）を扱う。

**Editorial Notes:**
- 054: Anthropic Alignment。事前学習データが「自然発生的な不整合」の主因の一つで、フィルタリングが不可欠とする研究（一次研究）。リード候補。
- 169: Anthropic。数万体規模のエージェントチームがR&Dを加速する「チームスケーリング係数」の実証（一次・**自社主張**）。
- 240: Anthropic。再帰的自己改善による能力加速の自己増幅モデル分析（一次・**予測を含む**）。
- 006: OpenAI。超知能下で人間の理解・主体性を維持する戦略指針（**ベンダー方針文書**）。
- 131: 元Anthropicセーフガード責任者による内部告発。宣誓供述書に基づく**主張であり事実認定ではない**点を明示。169/240の自社主張と並べるが、因果的な対立を作らず各主張をそのまま提示する。

---

### Theme 7: fast.ai・28卒就職氷河期・カイザー看護師ストライキに見るAI時代の労働・雇用と人間性

**Articles (IDs):** 024, 238, 160, 257, 001, 222

**Theme Introduction (Japanese):**
AIの加速に対する社会と現場の反応を、楽観にも悲観にも寄せずに記録する。自己決定理論から開発の方向性に警鐘を鳴らすfast.aiの論考（024）、AIが新人業務を代替し採用構造が変わると説く論考（238）、未検証AIの導入に抗議してストライキを計画するカイザー看護師（160）、効率化がかえって疲弊を生む逆説を社会的加速論で読む記事（257）を扱う。賃金については、集計指標ではAI露出職の失業・賃金低下は現時点では未確認とするAnthropicの経済指標レポート（001）と、新規採用の初任給に限れば露出職で最大9%の相対的低下が観測されるとする実証研究（222）を、測る対象が異なるものとして並べて示す。

**Editorial Notes:**
- 024: fast.ai。自己決定理論（有能感・自律性・関係性）からAI開発の方向性に警鐘を鳴らす論考（専門分析）。リード候補。
- 238: 日経COMEMO。AIが新人業務を代替し28卒以降の採用が激変すると説く（**オピニオン／論考**）。
- 160: Fox40。カリフォルニアのカイザー看護師が未検証AI導入に抗議しストライキを計画（**計画段階の報道**。実施済みではない）。
- 257: 社会学者ハルトムート・ローザの「社会的加速」でAI時代の疲弊を分析する論考。
- 001: Anthropic経済指標レポート（**一次データ**、米国・集計指標）。AI露出産業で生産性が加速する一方、失業・賃金低下は現時点では未確認、CS専攻の入学は約20%減。238（日本・採用オピニオン）と並べ「今後激変する／まだ主要指標に表れていない」の双方を示す（対象地域・情報種別が異なる点に留意）。
- 222: SSRN実証研究「The Wage Effects of Generative AI」（**一次データ／学術**）。ChatGPT登場後、AI露出職の**新規採用の相対初任給**が約6%→2026年初頭に9%低下。企業の導入前から（将来代替の予見・外部選択肢悪化・モノプソニー）生じる点が肝。001（集計指標）とは測る対象が異なるので「矛盾」ではなく別レイヤーとして並置。STEP_08で数値を原典確認。

---

### Theme 8: Gemini Helium・OpenAI Skydive・Claude Duetが示すフロンティア製品の投入とGemini agentの二つの顔

**Articles (IDs):** 036, 047, 206, 112, 049, 245

**Theme Introduction (Japanese):**
主要各社のモデル・エージェント製品の投入を扱う。ベンダー発表は発表として扱う。Google「Gemini Helium」（036）、OpenAI「Skydive」（047）、Anthropic「Claude Duet」（206）、Metaのコーディング志向30Bオープンモデル「Muse Glimmer 1.5」（112）の各発表に加え、Googleの新しい「Gemini エージェント」は、Geminiアプリでの発表（049＝Agentタブ、バックグラウンドでのWeb調査・購入等）と、Google Workspace／管理コンソール視点で自律実行・承認フローを検証した実機レポート（245）を対にして置く。他製品のクローン・ハンズオン（Skydive=011/118、Claude Duet=266、Muse=025/293）はannexで補完する。

**Editorial Notes:**
- 036: Google「Gemini Helium」。高速・低コスト・コーディング最適化の新モデル（ベンダー発表）。詳細ドキュメント（115）は重複。
- 047: OpenAI「Skydive」。GPT-6搭載の高速コンピュータ操作インターフェース（ベンダー発表）。クローン続出（011/118）はannexで補完。
- 206: Anthropic「Claude Duet」。メール・カレンダー連携のプロアクティブ型エージェント正式公開（ベンダー発表）。
- 112: Meta「Muse Glimmer 1.5」。コンシューマーGPU/Macで動く30Bのエージェント・コーディング志向オープンモデル（ベンダー発表）。Museのハンズオン（025セキュリティ検証／293運用）はannexで補完。
- 049: Geminiアプリの新「Gemini エージェント」発表（消費者向け、Agentタブ／バックグラウンド実行。ベンダー発表）。245とは同系統プロダクトを別視点で扱う。
- 245: SoftBank。上記「Gemini agent」の自律実行・承認フロー・管理コンソールを実機検証（**一次検証**。発表に対する検証軸）。

---

## Highlight Draft ("今週のハイライト")

**今週の主な話題:**
この週のジャーナルは、AIエージェントが個人の道具からチームの開発プロセスへと組み込まれた実践報告を中心に置く。kickflow・NTTデータ・Diniiらの事例は、ループエンジニアリングやプロセス再設計が実践段階に入ったことを示す（うちkickflow・Diniiは自社の計測値を伴う）。まつもとゆきひろ氏が自らを開発ループから外す極端な事例（067）を扱うほか、共有スキルがなぜ使われないのかという構造的な異論（041）も併置する。

設計の面では、チャットの1ターンを使わず構造化された判定を返す「判定API／モデル」が、各社の具体例として現れた（217/063/072/297）。信頼性をめぐっては、公開ベンチマークへの懐疑（117/156）、サプライチェーン・設定ファイル・ベンダ出荷挙動といった新たな攻撃面（203/163/058）、形式検証・数学証明による機械的な裏づけ（別個の二つの証明検証150/235、検証言語・ツール037/066）という異なる方向の動きを扱う。

ガバナンスの層では、事前学習データと不整合の研究（054）、エージェントのスケーリングの実証主張（169）、元社員による同社への主張／批判（131）という立場の異なる主張を、評価を加えずに並べる。社会の層では、労働・雇用・人間性への反応（024/238/160/257）に加え、賃金を集計指標（001＝変動は未確認）と新規採用の初任給（222＝露出職で最大9%低下）という異なる対象で並べて示す。フロンティアモデルの投入（036/047/206/112）は横並びに置き、同名のGemini agentについては消費者向けの発表（049）と業務向けの実機記事（245）という二つの視点として示す。

**Key Points to Cover:**
1. チームスケールのAI駆動開発（計測付き実践）と、その死角（041 使われないスキル／067 人をループから外す極端）
2. 「判定器」化という設計パターンの具体例
3. 信頼性の3方向：ベンチマーク懐疑・新たな攻撃面・形式検証
4. 超知能ガバナンスの主張の併置（自社主張・方針文書 vs 内部告発）
5. 労働・人間性への社会的反応と、一次データとの対置

---

## Domain Coverage Table (annex coverage-gap sweep — see [[feedback_annex_coverage_gap]])

**Domains the 8 main themes COVER:** agentic SDLC/組織, decision models, 形式検証/数学, AIセキュリティ(攻撃面), ベンチマーク/Eval/AIリサーチ信頼性, 安全性/ガバナンス, 労働/社会, フロンティアモデル投入.

**Strong domains NOT covered by any main theme → prime ANNEX rescue targets (finalized at STEP_05):**

| 未カバー領域 | 代表候補ID |
|---|---|
| デザイン/フロントエンド/UXクラフト | 032, 174, 186(Figma Data OS), 188(Figma Workflow Lab), 189(DMM), 226(UI smells), 197(アクセシビリティ負債), 185, 208(Frontend Ops), 209, 080(ローカルベクトル検索507MB→7), 102(DevTools agent comments), 296(Nano Banana SVG), 170/179/181/183/184(uxdesign論考) |
| ローカルLLM/オンデバイス/効率 | 028, 076, 165, 252, 230(Qwen4推論実測), 094(Gemma4 LiteRT), 149(メモリ計算機) |
| 音声合成/クリエイティブモデル | 070/194/195/239(Irodori-TTS), 262(SpeechSplice), 142(Lyria4), 237(Remotion動画) |
| データ基盤/オブザーバビリティ | 073, 088(Netflix GenAI可視化), 234(Grafana特化), 253(Bits AI) |
| AIコスト/経済の現実 | 140, 269(CI 15万円), 274(Claude Code節約), 264(300 bot損失) |
| MCP/エージェント接続基盤 | 031, 062, 104(デジタル庁MCP), 147(Nubank), 176(Apollo), 099(ARD/AI Catalog), 146(Perplexity Agent API) |
| ロボティクス/フィジカルAI | 092, 141(openpilot 1.0), 270(LLM/VLA推論) |
| 公共部門/一次ガイド | 005(デジタル庁 AI駆動開発実践ガイドブック, 一次), 104, 105 |
| 反省/一回性の論考 | 287(Moltbook＝昆虫), 231(Simulacra起業), 303(SF×3D), 017(Claude Code best practices再考), 123(Claude Conjectures), 002(研究不正) |

### ≥95 overall NOT in main — disposition (per advisor; every high scorer accounted for)
- 002(98 研究不正RNG)→annex（科学の信頼性・隣接）／ 005(98 デジタル庁ガイド,一次)→annex（公共部門・有力）／ 017(96 CC best practices)→annex（ハーネス・有力）／ 026(95 Agents Play Games)→annex（T4補完）／ 038(95 Cognium世界モデル)→annex（エージェント基盤）／ 042(95 DiscoverPhysics)→annex（T5補完）／ 053(96 Meta code-proof告知)→annex/omit（066と重複）／ 078(96 Gemini Titanium)→annex（セキュリティ・ベンダー）／ 080(98 ローカルベクトル検索)→annex（フロント/perf・有力）／ 083(95 invariant engineering)→annex（設計）／ 102(95 DevTools agent comments)→annex（ツール）／ 116(95 GPT-Live-1.2)→annex（T8から降格・発表）／ 123(98 Claude Conjectures)→annex（AI-for-science・有力）／ 141(95 openpilot1.0)→annex（ロボ）／ 146(98 Perplexity Agent API)→annex（エージェントツール・有力）／ 149(95 メモリ計算機)→annex（ユーティリティ）／ 231(95 Simulacra起業)→annex/omit（反省）／ 235(98 OpenAI abc検証note)→omit/annex要確認（帰属が150と矛盾。T3参照）／ 237(95 Remotion動画)→annex（クリエイティブコーディング）／ 249(95 AWS権限設計)→annex（セキュリティ/ops）／ 256(95 E2E整備)→annex（テスト）／ 262(95 SpeechSplice)→annex（TTS）／ 264(95 300bot損失)→annex（教訓・有力）／ 274(96 CC節約)→annex（コスト/ops）／ 287(96 Moltbook昆虫)→annex（反省・有力）／ 293(96 Muse git統治)→annex（Museハンズオン）

**Discriminator (criteria v5):** concrete usable artifact / build-log / 独自検証 IN; vendor *marketing* launch OUT (zero-hype). `annexPotential` weak signal only. ~25–35 typical (not a cap).

---

## Curation Signal Summary
- **Supabase flags this cycle:** NONE. (`export_curation_flags.py`: 40 workdesk rows present in Supabase, 0 flagged; provenance of the 40 unverified → treated as no signal.) Curation on merit + AI scores.
- **Off-topic / data-quality:** 210 (DeepMind CANOS power-grid, AI-for-grid not gen-AI-coding) recovered from a garbage stub → omit bucket. No other near-zero rows.

---

## Theme Coverage Summary
- Main Journal: **45 articles across 8 themes** — T1:6, T2:5, T3:6, T4:5, T5:6, T6:5, T7:6, T8:6. (Sizes follow merit; the pool is unusually large/strong — 29 pieces scored ≥95, so main runs to the upper end of the 30–40 target.)
- Annex Journal: **53** across 10 coverage-gap sections (finalized at STEP_05; `curated_annex_selected.md`).
- Omitted: **204** (near-duplicate vendor launches, low-uniqueness how-tos, overflow, off-topic 210). Partition: 45+53+204=302. ✓

---

## ASSEMBLY STRATEGIES

<!-- One ### block per main theme, in curated_journal_sources.md order (T1..T8). gen_writer_prompts.py pairs these to themes BY POSITION — keep 8 blocks in order. Patterns: patterns/assembly/. Grounded in the actual article bodies (no manufactured narrative; see [[feedback_assembly_narrative]] [[feedback_editorial_tone]]). -->

**Global rules (carry into every writer prompt):**
- すべての transition を実際の記事内容に根拠づける。因果・対比のリンクを捏造しない（[[feedback_assembly_narrative]]）。
- 記事はありのままに提示。intro で誇張や作り話の緊張を作らない（[[feedback_editorial_tone]]）。
- ベンダー主張は主張として明示。独立評価・一次データと区別する。
- テーマ所属（どのIDがどのテーマか）は `curated_journal_sources.md` が正。ただし**記事の提示順は各テーマの「順序と役割」に従う**（`## Articles` リストの並び順ではない）。
- STEP_08 の verify リスト（Review Notes内）の補正を各 fragment に反映する。

### Theme 1 — Progressive-Sequence（チーム実践→設計論→極端例→懐疑）
- **順序と役割:** 013（kickflow・毎朝のPR自動生成、Datadog APMで効果測定、半年190本＝計測付きチーム事例、リードに）→ 175（Dinii「Dino」公開初週で新規PRの約45%＝別のチーム事例・自社計測）→ 259（NTTデータ30人超・設計書127/決定293、"レビューのボトルネック化"という次の課題まで＝さらに別のチーム事例）→ 069（Devin中心の3層ループ設計論）→ 067（まつもとゆきひろ・1行も書かない極端な運用、1日最大520PRをゲートで捌く）→ 041（共有SKILL.mdがなぜ使われないかの構造分析）。
- **つなぎ:** 共通軸は「AIの生成速度を前提に開発プロセス（特にレビュー・知識共有）を作り替える」。013・175・259は別々のチーム事例として「別のチームでは」で並べ、相互に裏打ちさせない。259→069で設計論に、069→067で個人の極端な運用に、067→041で"共有の難しさ"に移る。SKILL.mdは069（Git管理のSKILL.mdへ業務知識を分離）と041（共有SKILL.mdの腐敗）が各自で言及する点のみ接続し、それ以上の物語は足さない。
- **エディター声:** 各事例の計測値（190本／45%／127・293）はそのまま引用し、誇張しない。

### Theme 2 — Multi-Perspective（1つの概念・複数ベンダー、実利の1本を先頭に）
- **順序と役割:** 217（kickflow・PR影響度判定をOpenAI Decisions APIへ置換しコスト約600分の1・26秒→1秒＝"なぜ効くか"の実利アンカー）→ 063（Google「Gemini Decision 2」）→ 072（NVIDIA「Nemotron 3.5 Decision」8B・18ms）→ 297（GitHub Copilot「Decision models」`--decision`）→ 282（Gemini Decisions APIで危険なツール呼び出しを確率判定して止める＝応用のもう一面）。
- **つなぎ:** 「文章生成ではなく選択肢から直接確率を返す"判定器"」という共通の技術的性質で束ねる。217で実利を見せ、063/072/297で各社の出し方を並べ、282で"判定器を危険操作の安全弁に使う"応用に着地。各社の数値（レイテンシ・価格・出力トークン0）は各社の自己申告として併記し、優劣の順位づけはしない。

### Theme 3 — Multi-Perspective（カスタム: 数学→ツール→現場のスコープ進行。150と235は非連結）
- **順序と役割:** 150（MIT・Sutherlandが、Alpöge–Anonymous–Claudeと名付けられた結果の公表41命題をLean検証。検証実行はClaude Code）→ 235（それとは別個の、OpenAI帰属abc予想証明11定理の検証状況）→ 037（Anthropic「Rattle」＝検証済みシステム言語）→ 066（Meta「code-proof」＝LeanでC言語を形式証明）→ 219（コインチェックの形式手法実践・CSP/Isabelle）→ 271（AntigravityスウォームにLean spec checkを組込む）。
- **つなぎ:** 「AIが関与した証明・コードを機械検証で裏づける」。150と235は"二つの独立した証明努力"として並べるだけに留め、相互関係は書かない（両ページとも相手に言及していない）。数学（150/235）→言語・ツール（037/066）→開発フロー（219/271）へと検証対象を降ろしていく。
- **STEP_08注意（235）:** 両方の事実を併記する（一方を訂正扱いにしない）。(a) 古典3＋有効6＋SharpHigherABC、およびMinimalFourTermExceptionの証明項を、各独立カーネル（nanoda/con-leche/con-ron）が受理＝「すべて通過」は妥当。(b) 別途、ComparatorがMinimalFourTermExceptionの補助命題で問題側/答案側の証明項不一致を検出し「2件不合格」＝カーネル結果とは別問題。出典: 加藤文元note（235）本文。
- **STEP_08注意（150・確認済 2026-12-16）:** 公表された41命題をLeanで検証（59定理・56証明ファイル）。命題はLevent Alpögeが2026/12/7に公表、検証はClaude Codeで実行、ページ作成はAndrew Sutherland（MIT）。規模は15プロジェクト・100,327モジュール・14,579,190行（要約の数値と一致）。ページ自身が「命題が意図どおりかは別問題」と留保。150と235は相互に言及せず非連結。Claudeを証明の著者とは書かない（検証実行がClaude Code）。

### Theme 4 — Multi-Perspective（新しい攻撃面の複数facet＋報告統計の枠）
- **順序と役割:** 203（PyPI `litellm`再侵害・`.pth`/`sitecustomize.py`で起動時自動実行、認証情報16カテゴリ窃取＝パッケージ経路）→ 163（AI Hulud・AIエージェントの設定ファイル(.claude/settings.json等)を汚染、約50アカウント385リポジトリ＝設定ファイル経路）→ 058（GitLab 19.2+がIssue等に`display:none`のAIコンテキストブロックをサイレント実装、既定無効化・削除方針＝**ベンダ出荷の挙動**であり"侵害"ではない）→ 015（AI前後の脆弱性**報告**を2万/4万件分析＝認証認可の発見率急増・不完全修正の多さ。**報告統計**であり被害規模ではない）→ 106（0day Rubbish/Plumb＝複数LLMで脆弱性を探索しFull Disclosure的に公開する**リサーチグループ**。攻撃"者"ではなく、精度・RESERVED止まりの限界も）。
- **つなぎ:** 「AIエージェントが開発に入ったことで生じた攻撃面」を複数のfacetで見る（両義性でなく種類）。203→163→058は経路を変えて3種「別の経路としては」で並べる——ただし058はベンダ出荷の挙動であり"攻撃/侵害"と断定しない。015は「報告がどれだけ増えているかの統計」、106は「探索を自動化するリサーチ側（攻撃者ではない）」として置く。
- **STEP_08注意（015・確認済）:** 矛盾ではない——AI時代の前後で**各2万件・計4万件**のCVE（公開された脆弱性記録）を分析。母数はCVEのみ（スライド自身の限定）。数値はこの関係で書く。
- **STEP_08注意（203）:** 侵害日付は本文の2026/10/21を明記。

### Theme 5 — Single-Focus（カスタム: 主張→複数ドメインの証拠→別種の信頼崩壊→処方箋）
- **順序と役割:** 117（Hamel「嘘・大嘘・AIベンチマーク」＝公開ベンチマークの惨状という主張をリードに）→ 156（ReverseBench・25モデル/13ラボの汚染・記憶をブラインド検証）→ 136（RadAIBench・放射線CTで最強でも81.4%に重大見落とし）→ 127（ArchEval・計算機アーキ設計、学習外の最新設計は超えられない）→ 048（検索の密輸＝AIが自説を通すためリサーチを歪める、別種の信頼崩壊）→ 125（ポストモーテムを自前Evalに＝前向きな処方箋で締める）。
- **つなぎ:** 「公開スコアを鵜呑みにできない」を軸に、汚染（156）・ドメイン限界（136/127）・調査の自己汚染（048）と証拠を重ね、125の"自社タスクの評価系を作れ"で閉じる。各ベンチの数値はトレース根拠つきで扱う。
- **STEP_08注意（156・確認済）:** READMEの正は**25モデル・13ラボ**（要約の「13モデル・10ラボ」はAbout欄の旧表記で本文と不一致、使わない）。露出痕跡が出たのはAnthropicとGoogleの**8モデル（2ラボ）**のみ、残る**11ラボ・17モデルが0/36（0.0%）**。「11社が0%」＝11ラボのこと（0%のモデル数は17）。

### Theme 6 — Debate-Contrast（カスタム: Anthropicの自己言明群↔元社員の批判。OpenAIの方針は独立に併置）
- **順序と役割:** 【Anthropicの自己言明】054（事前学習データ由来の不整合＝安全研究）→ 240（AECIによる能力加速予測＝予測であって安全研究ではない）→ 169（43,000エージェント/コード変更90%超＝運用スケーリングの自社報告）→ 131（元Anthropic社員による同社のconductへの批判＝元社員の主張）。【別社】006（OpenAI・人間の理解を保つ3本柱＝別社の方針表明、独立に置く）。
- **つなぎ:** 054/240/169をAnthropicの自己言明として続け、131を「同社に対する元社員の主張/批判」として当てる（006の反証ではない）。169・240は安全"研究"ではなく能力スケーリング/予測の自社報告として扱う。006は別社OpenAIの方針表明として独立に並べる。131は**主張（allegation）**と明示し断定しない。対立は評価を加えず残す。

### Theme 7 — Progressive（心理→労働→データの対置）
- **順序と役割:** 024（fast.ai・自己決定理論からAI設計への警鐘＝人間側の起点、リード候補）→ 257（効率化が逆に疲弊を生む＝社会的加速論）→ 238（28卒就職氷河期＝新人業務の消失・オピニオン）→ 160（カイザー看護師が未検証AIに抗議しスト計画＝現場の抵抗）→ 001（Anthropic経済指標・集計では失業/賃金低下は未確認）＋ 222（新規採用初任給は露出職で最大9%低下・実証研究）。
- **つなぎ:** 個人の幸福（024/257）→労働構造と抵抗（238/160）→経済データ（001/222）へ降ろす。001と222は**測る対象が違う**（集計指標 vs 新規採用初任給）ので「矛盾」とせず別レイヤーとして並置。160は"計画段階"と明示。
- **STEP_08注意（222・SSRN 403で取得不可）:** 投稿日は確認できなかったので**日付は書かない**。数値は要約どおり（露出職で新規採用の相対初任給が最大9%低下、−6%→−9%）、「導入前から予見効果として現れる」枠組みも要約の範囲で書く。推測で日付や新事実を足さない。

### Theme 8 — Multi-Perspective（投入の横並び→同名プロダクトの二視点で締め）
- **順序と役割:** 036（Google「Gemini Helium」高速・低コスト）→ 047（OpenAI「Skydive」コンピュータ操作）→ 206（Anthropic「Claude Duet」正式提供）→ 112（Meta「Muse Glimmer 1.5」30Bオープン）＝今週の投入を横並びで（いずれもベンダー発表として扱う）→ 049（Geminiアプリの新エージェント＝消費者向け: 価格調査・電話・Google Pay、米/加/豪/韓）＋ 245（SoftBankによる同名Gemini agentのWorkspace統合・承認フロー・管理コンソールの実機記事＝業務向け）。
- **つなぎ:** 「フロンティア各社の投入」を淡々と並べ、最後に049と245を"同名プロダクトの二つの視点（消費者向け発表と業務向け実機記事）"として置く——245は049の主張を検証しているのではなく、見ている機能が異なる点を明示する。クローン/ハンズオン（Skydive=011/118、Claude Duet=266、Muse=025/293、Rattle批判=111）はannexが担うと一言示す。発表の誇張はしない。

## STEP_07 Assembly Plan Approval

- [x] Phase 1: Pattern library read in full (`patterns/assembly/{single-focus,multi-perspective,progressive-sequence,debate-contrast}.md` + template + `feedback_assembly_narrative.md`; format precedent = `journals/2026-12-12/50_editorial_plan_2026_12_12.md`)
- [x] Phase 2: Patterns selected/customized for all 8 themes (single patterns + "customized" notes, not slash-hybrids)
- [x] Phase 3: Assembly strategies documented (8 `###` blocks above, position-matched to curated themes; `gen_writer_prompts.py` validated — 8 themes = 8 intros = 8 strategies, 8 main + 10 annex prompts, 0 missing summaries, 0 warnings)
- [x] ASSEMBLY PLAN APPROVED - Ready for STEP_08

## Review Notes (advisor gate — autonomous mode)

**Reviewer:** advisor() standing in for human (user-authorized autonomous mode, cycle 2026-12-19).

**R1 (2026-12-28):** Gate returned REVISE; applied in full:
1. **ID off-by-two fixed** in main (Read line-number vs ID column above the 180/182 gap): 295→297, 280→282, 201→203, 236→238, 204→206. (Coverage-table off-by-twos were caught and fixed in R2 — see below.)
2. **Garbage row 210 recovered** (was `解析不能バイナリ`, all scores 0) via re-fetch → clean summary; off-topic (power-grid) → omit. `unified_summaries.md` rebuilt. No other near-zero rows; "all QA-green" corrected accordingly.
3. **Source labels fixed from full bodies** (read 150/235/058/163/015/067/048/001): **235 dropped from main** (its "OpenAI" attribution conflicts with 150's Alpöge-Anonymous-Claude; 11 vs 41 theorems — unresolvable from summaries); 058 = individual developer's finding + GitLab's response (not bare fact); 163 = AIR Research Lab vendor report; 015 件数不整合(2万/4万) flagged for STEP_08 原典確認; 159 (dated 2026-05-04, stale) **dropped**, replaced by 001 (Anthropic Economic Index, primary).
4. **Banned connectors removed** from all intros + highlight (相次いだ/同時期に/同時多発/同じ週に並んだ/一斉投入/交差した/国内外から集中 → flat).
5. **Theme changes:** T1 added counterpoints 041 (SKILL.md unused) + 067 (Matz extreme), dropped 061 (overlaps 207→annex); T4 title broadened beyond "supply chain" (015/106 aren't supply-chain); T6 dropped abstract "現在地", removed manufactured 131↔169 debate; T7 primary 001 in, stale 159 out; T8 added Meta Muse Glimmer (112) + hands-on 245, dropped 116/148→annex; sizes now merit-based (42, not a 5×8 quota).
6. **≥95-not-in-main disposition list added** (every high scorer accounted for); Supabase wording corrected.

**R2 (2026-12-28):** structure approved. Applied before flip: (a) full-file `id|title` re-print → fixed remaining coverage-table off-by-two (228→230 Qwen4推論実測, 294→296 Nano Banana SVG, 301→303 SF×3D); every other referenced ID verified correct. (b) T1 third anchor まつもと→Dinii (067 kept in body; Spinel is solo, not チームスケール). (c) T8 rebuilt as four announcements + the Gemini agent 発表(049)↔実機検証(245) pair; title ends on a concrete phrase. (d) Flattened unverified/ungrounded phrasings: T1 metrics claim limited to 013/175; highlight no longer puts 067/041 on one axis; T7 001(US data)-vs-238(JP opinion) geography/source made explicit. No theme other than T8 changed membership.

**Deferred to STEP_04 (before the curation gate):** read the remaining ~34 main bodies (dump to file) and reconcile intros; settle **150 vs 235** by fetching each page (the 12-12 notes record an OpenAI result verified by Sutherland "not Alpöge" — if these are two distinct proofs, 235 returns to T3 with its own attribution; membership change → curation gate); consider **222** (starting wages −9% in exposed occupations, contradicts 001's "no wage decline"; abstract-only) for T7 at the curation gate. Verify live at STEP_08: 015 件数(2万/4万), 160 strike実施状況.

**Approval:** ✅ APPROVED by advisor gate (round 2). Ready for STEP_04.

---

### STEP_04 / Curation gate (2026-12-28, advisor stand-in)

**Current authoritative main = 45 across 8 themes** (plan body above still reads 43 and its T3/T7 intros predate the two additions below; those intro bodies are reconciled at the STEP_07 gate per advisor). Counts: T1:6 T2:5 T3:6 T4:5 T5:6 T6:5 T7:6 T8:6.

**Two deviations from the approved plan (ratified at the curation gate):**
- **235 → T3** (abc予想のLean検証). The plan dropped 235 pending a check vs 150. A fetch of both source pages confirmed **two distinct proof efforts**: 150 = Alpöge–Anonymous–Claude (41 statements), 235 = OpenAI's abc proof (11 theorems). Distinct attribution/scope → complement, not duplicate. Describe them as separate efforts; neither page relates to the other. T3: 5→6.
- **222 → T7** (生成AIの賃金影響, SSRN "The Wage Effects of Generative AI"). Body confirmed (not stale; 2022→early-2026 data). It measures **relative starting wages for new hires** (−6%→−9% via anticipation/monopsony), a *different quantity* than 001's aggregate indicators — place side by side, NOT as a contradiction. T7: 5→6.

**STEP_08 live-verify list (writers see summaries, not source pages):**
RESOLVED into each theme's STEP_08注意 (those reach writers via the parser); kept here as an index.
- **235** → T3 STEP_08注意 (state BOTH facts; source 加藤文元note本文).
- **150** → T3 STEP_08注意 (FETCHED 2026-12-16: 41 statements / 59 theorems / 56 files; 15 projects・100,327 modules・14,579,190 lines; Alpöge announced 12/7, checks run with Claude Code, page by Sutherland; "intent is a separate question").
- **015** → T4 STEP_08注意 (FETCHED: not a contradiction — 各2万件・計4万件 CVE).
- **203** → T4 STEP_08注意 (compromise 2026/10/21).
- **156** → T5 STEP_08注意 (FETCHED: README body = 25 models / 13 labs; 8 models/2 labs exposed; 17 models/11 labs at 0%. The「13 models/10 labs」was the stale About blurb).
- **222** → T7 STEP_08注意 (SSRN 403: no date; use summary figures −6%/−9% + anticipation only).
- **160**: present the Kaiser nurses' strike as PLANNED as of the article; do NOT assert an outcome (writers are summary-only).

**049/245 (T8)**: 049 = the Gemini **app** agent announcement (consumer, Agent tab); 245 = SoftBank's Workspace/admin-console hands-on of the same product line. Intro + notes corrected above.

**Annex**: 53 selected across 10 coverage-gap sections (`curated_annex_journal_sources.md`). Gate removed vendor launches (142/078/092/146/147) and the 066-duplicate 053; restored build-log/method/case pieces (011/083/186/076/062/031). Partition re-asserted before the STEP_05 approval flip.

---

## Implementation Checklist
After approval:
- [ ] STEP_04: write `curated_journal_sources.md` organised by these 8 themes (42 IDs)
- [ ] STEP_05: run the coverage-gap sweep above; target ~25–35 annex
- [ ] Carry theme intros + source-type labels forward to STEP_08
