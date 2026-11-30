# Editorial Plan - Journal 2026-11-28

## Planning Status
- [x] Initial theme identification (AI-assisted)
- [ ] Human review and refinement
- [x] Theme introductions drafted
- [x] Article-to-theme mapping complete
- [x] APPROVED - Ready for STEP_04 curation

> Source pool: 213 summaries (IDs 001–216, gaps at 076/077/151). 1:1 sources↔summaries, schema-valid.
> Human curation signals this cycle (from `curation_flags.md`): ⭐ なし ／ 👍 なし ／ 👎 **106, 112, 135** ／ omit なし.
> Supabase annex pre-flags (20, from `curated_annex_journal_sources.md`): 004, 012, 018, 022, 023, 036, 037, 072, 084, 088, 090, 096, 099, 116, 123, 186, 195, 203, 211, 213.
> Draft scope: **7 main themes / 36 articles** (inside the 6–9 / 30–40 spec). Order below = editorial priority (lead theme first). The remaining **177** summaries route to annex/omit in STEP_04/05 (annex candidate pool: `curated_annex_journal_sources.md`).
> Signal discipline: 👎 106/112/135 are NOT used as leads or theme-drivers. No Supabase annex pre-flagged article is placed in main (notably **211** and **096**, which cluster with main topics but are kept in annex per the pre-flag — see Curation Signal Summary; promote only on explicit human direction at the gate).

> **Continuity with last issue (2026-11-21).** Several storylines continue and are handled as escalations, not re-runs:
> - **Theme 1 (数学難問)** continues last week's Riemann story but escalates it: last week the proof was the *author's claim with no independent verification*; **this week the Lean formalization is officially certified as verified** (041 Lean FRO; 040 加藤文元 reports MIT Sutherland's independent kernels confirmed it), plus **new** complexity-theory results (VP≠VNP, 行列積9/4). This is the week's biggest beat and leads.
> - **Decision Models (Theme 6)** and **Anthropic株/AIバブル (Theme 7)** continue last week's Themes 6/7 → **de-prioritized to the bottom**, each intro states what is new this week.
> - **AI security** (last week's ARTEX/FBI advisory, main) → this week led by the **new** Cairn autonomous-zero-day case (139). The ARTEX/FBI-advisory rehash (066, same 3h-privilege-escalation story as last week's 200) is kept **out of main** → annex.
> - **Labor/human-dignity pushback** continues (last week's 労働と人間の尊厳) → this week reframed around AIスロップ規制・クリエイター権利 (Theme 5), with fresh anchors (Tidal ban, Talkie).

---

## Identified Themes (7 main themes / 36 articles)

**Reminder: titles are concrete, specific, factual — named anchors + single verb + substantive topic phrase.**
**Order below = editorial priority (lead theme first).**

### Theme 1: リーマン予想のLean検証・VP≠VNP・行列積9/4が示すAIの数学難問解決と形式検証の現在地

**Articles (IDs):** 041, 040, 207, 081, 208, 091

**Theme Introduction:**
今週の最大のトピックは、先週「主張」の段階だったAIによる数学難問の証明が、形式検証のレベルで確定し始めたことだ。Anthropicの数学者Levent Alpöge氏とClaudeによるリーマン予想の1,700万行のLean証明について、Leanコミュニティが公式に検証の成立を認定し（041）、加藤文元氏はMITのSutherland氏らが独立したカーネルで検証に成功したと報告した（040）。これと並行してOpenAIがVP≠VNPの分離（081）と行列積の計算量指数9/4（208）の証明を公表し、計算機科学者スコット・アーロンソンは一連の難問解決の連鎖に強い衝撃を記している（207）。「成果の確定」と「人間はどう向き合うか」（091）が同じ週に揃った。

**Editorial Notes:**
- 041: Lean FRO／Mathlib Initiative公式（一次情報・リード）。Alpöge氏の1,700万行のリーマン予想証明が「①命題と証明の一致、②エラーなくコンパイル、③独立ツールによる確認、④独立チェッカー（con-leche等）での妥当性確認」の4基準を満たし、形式的に検証されたと公式認定
- 040: 加藤文元氏（note）。同じ証明について、発表翌日にMITのAndrew Sutherland氏らが複数の独立カーネルで検証に成功したと解説。ただし「コンピュータによる証明の存在確認」と「数学者による証明の核心の理解」には時間差があり、今後の人間の解釈が重要だと指摘。※041とあわせ「Leanによる形式検証は成立」と書けるが、「人間がその中身を理解した」とは書かない
- 207: スコット・アーロンソン（ブログ）。リーマン予想・VP≠VNP・行列積9/4がLean形式証明付きで次々解かれる状況に「シンギュラリティの到来を確信するほどの衝撃」と記す反応・総括。暗号の無効化という含意にも触れる
- 081: OpenAI公式GitHub（一次情報）。計算量理論のVP vs VNP予想を解決しVP≠VNPを証明したと発表。Leanによる形式証明を同梱。※「証明したと発表」として扱う
- 208: OpenAI／alphaXiv（一次情報）。行列積の計算量指数ωが全ての体で9/4であることを証明したと主張。**ただし著者自身が「原稿は未精査で誤りを含む可能性」「Lean形式化は除算なし回路のみが対象」と明記**——「証明したと主張（査読前）」と明示し、確定とは書かない
- 091: アントワーヌ・ティロイ（理論物理学者）。AIが研究者の技術的タスクを凌駕した世界で、研究者は「苦労」への固執を捨てAIを乗りこなし高次の抽象に挑むべきだと説く、人間の側からの応答

---

### Theme 2: Cairn・DeepSite・カナリートークンが示すAI駆動攻撃の自律化とエージェント防御

**Articles (IDs):** 139, 009, 083, 149, 062

**Theme Introduction:**
AIが攻撃の自律性を一段上げたことを示す具体例が揃った。Amazonの調査では、攻撃者がAIペネトレーションテスト基盤Cairnを自律運用し、医療AIアプリの未知のゼロデイを自ら発見・悪用して大学サーバーを侵害した（139）。Hugging FaceのAIサイトビルダーで量産されたフィッシング（083）、200万件のプロンプトにカナリートークンを仕込んで暴いたプロバイダー侵害（009）が攻撃側の広がりを、一見安全なリポジトリでAIエージェントに悪性コードを実行させる検証（149）と、間接プロンプト注入を抑え込むGoogleのガードレール（062）が防御側の最前線を描く。

**Editorial Notes:**
- 139: piyolog／Amazon Threat Intelligence（リード）。攻撃者がOSSのAIペンテスト基盤Cairnを自律運用し、MONAI Labelのパストラバーサル（CVE-2026-133968）を**自力で発見**しroot権限のリバースシェルを確立。約16時間試行錯誤を続ける持続性。既知脆弱性の利用から「未知の脆弱性の自律的発見・悪用」へ進んだ事例
- 009: Dragos（一次情報）。AWSキー等を含む200万件のカナリープロンプトを5か月追跡し、3社のプロバイダー侵害・マーケットプレイスによる窃取・ZDR設定の無視（米国指定データが中国ラボへ転送）を実証。AIサプライチェーンの不透明性
- 083: Aikido Security。Hugging FaceのAIサイトビルダー「DeepSite」で、自然言語プロンプトのみで28ブランドを騙る42件のフィッシングサイトが量産された実態。信頼されたhf.spaceドメイン上で数十分で公開。AIが攻撃の敷居を下げる
- 149: NTTドコモ（インターン検証）。悪性コードをリポジトリに直接置かず外部パッケージ/DNS経由で実行時取得させる手法で、**当時の最新モデル（GPT-5.6相当）でも攻撃成功率100%**。実行前の静的検知は不十分で、ネットワーク隔離サンドボックスが不可欠と結論
- 062: Google（一次情報）。ツール実行直前にユーザーの意図との整合をLLMで判定する「Semantic governance policies」で、間接プロンプト注入の成功率を48.7%→0.9%へ、ユーティリティ低下は2.6ポイントに抑制（Geminiでプレビュー提供）

---

### Theme 3: 電通総研・価格.com DODAI・第3世代ハーネスに学ぶAIコーディングの実行基盤（隔離・ガードレール・検証）

**Articles (IDs):** 206, 117, 209, 046, 150, 140

**Theme Introduction:**
AIがコードを量産する前提で、「どの土台の上で走らせるか」が実務の主題になった。電通総研は隔離・コンテキスト・ガードレール・検証の4観点で開発基盤を再定義し（206）、ハーネスはAI自身が実行ログからコードを書き換える「第3世代（自己改善）」へ進んだ（117）。価格.comの960万行刷新は、最新モデルでは緻密な「厚いハーネス」より目標を渡す「薄い自律エージェント型」が低コストで高品質だと報告（209）。Rust製ライブラリでの実測・ADR・変異テストによる統制（046）、製造業に学ぶ「工場長」への役割転換（150）、WSL Containersによる物理的隔離（140）が具体を埋める。

**Editorial Notes:**
- 206: 電通総研（リード）。AIエージェント前提の開発環境を「①Docker Sandboxes隔離＋認証情報の隠蔽、②指示書を『地図』に留めるコンテキスト設計、③gitフック/静的解析/mise等の決定論的ガードレール、④プロパティテスト・OpenTelemetry・異種モデルでの敵対的検証」の4本柱で整理
- 117: KnowledgeSense。AIハーネスの3世代（手動→プロンプト自動最適化→自己改善）を解説。第3世代はAIが実行ログから失敗を診断しハーネス自体のコードを書き換える。SWE-bench Liteで従来の約1/10トークンで同等正答率（40%）。暴走抑制のガードレールも
- 209: カカクコム。価格.com全面刷新「DODAI」（960万行・30年負債のC#/ASP→Python/FastAPI）。最新モデル（Opus 5.5等）では「厚いハーネス（ワークフロー型）」が過剰検証でコスト増を招き、「薄い自律エージェント型」の方が低コスト・短時間で高品質と判明。技術選定基準が人間の可読性からAIのサイクル速度へシフト
- 046: zenn／brodo。Rust疎ボリュームライブラリの開発で、Claude Codeを「記憶でなく実測」で統制。Spike実測・ADR・ARCHITECTURE.mdでチャット履歴なしに継続、unwrap禁止等の制約をコミットフック・変異テストで自動監査
- 150: suthio（note）。ソフトウェアファクトリー論。製造業（通り止まりゲージ・トヨタの自働化・コンテナ標準化）に学び、プロンプトより先に型・lint・テストという決定的検証へ投資する「逆三角形」。エンジニアは「工場長」へ
- 140: zenn／WSL Containers。Windows環境でClaude Codeを物理的に隔離。作業フォルダ外アクセス遮断・公式ファイアウォールでの通信制御。Dev Containers経由はGitトークン漏洩リスクがあり`wslc run`直接起動が最も安全

---

### Theme 4: sudoモデリング・AI-DLC v2・TLA+/Quintで固めるAI実装の上流設計と形式仕様

**Articles (IDs):** 201, 212, 132, 044, 126

**Theme Introduction:**
実行基盤（Theme 3）と対をなすのが、AIに「何を・どう作らせるか」を人間が握る上流の設計だ。実装がコモディティ化するなか、エンジニアの価値は4つの図で仮説検証する「モデリング」（201）や、ドメイン境界・不変条件をAIに機械的に守らせる設計（212）へ移る。TLA+/Quintの形式手法は、AIが実装とテストを両方書く「自作自演」のテストオラクル問題を、人間がルール（不変条件）を書く役割分担で解く（044・126）。ドメインエキスパートから暗黙知を引き出し集約を形式仕様で機械検証する実践（132）が、上流で曖昧さを潰す動きを裏づける。

**Editorial Notes:**
- 201: littlehands（UMTP）。AIが大量にコードを書く時代、人間の本質は「問題解決力」。システム関連図・ユースケース図・ドメインモデル図・オブジェクト図の「sudoモデリング」で実装前に矛盾を発見し、モデルとコード構造を一致させてAIに実装させる
- 212: j5ik2o（ArchCon）。AWS AI-DLC v2でAIの品質「モグラ叩き」を解消。DDD原則のプラグインで型による状態遷移保護・レイヤー依存方向の強制・静的解析センサーを実装し、人間は業務語彙と境界判断に専念、AIはルールを機械的に守る
- 132: nrslib（speakerdeck）。「観測者から当事者へ」。ドメインエキスパートから暗黙知を引き出すファシリテーションと、ビジネスルールを「集約」として定義しQuint等の形式仕様で機械検証するプロセス。実装前のシフトレフト
- 044: zenn（karamage）。AIに個別テストケースでなく「不変のルール」を書かせる。Quint（TLA+のJS風実装）のモデル検査で数千の実行パターンを探索し、割り込み不整合等を自動発見。モデルベーステストで設計と実装の不一致を排除。**※本記事は👎フラグ付きの112/135と同じ著者（karamage）。044自体はフラグなしだが、採否は要確認（下記 Open Decisions）**
- 126: Google Slides資料（044とは別著者）。TLA+/TLCモデル検査の実践入門。予約の二重取り等「操作順の不具合」を数万状態から自動発見。AIスキル集「PStack」でモデル作成・反例のコード化を補助する現代的ワークフロー

---

### Theme 5: Tidal全面禁止・スロップの障害税・Talkie規制が映すAIスロップへの規制とクリエイター権利

**Articles (IDs):** 078, 087, 002, 147, 204, 214

**Theme Introduction:**
AIの量産物（スロップ）に対し、プラットフォーム・制度・個人の各層で人間中心の対応が具体化した。Tidalは配信曲の43%・2,900万曲に達したAI生成楽曲を全面禁止するという最も急進的な措置を取り（078）、スロップが障害者に「障害税」を課すアクセシビリティ問題として告発され（087）、スロップの答えは「AIという免罪符」でなく製品責任者の説明責任だと論じられる（002）。キャラIP権利元が自ら公式LoRAを出して絵師に配慮する共存の試み（147）、子どもを依存させる中国製AIアプリへの規制（204）、AIで均一化したウェブデザインへの批判（214）が、反AIというより「人間の判断・権利・尊厳をどこで守るか」という問いを形づくる。

**Editorial Notes:**
- 078: Variety（リード・新規性高）。Tidalが2026/12/9よりAI生成楽曲を全面禁止・約2,900万曲を削除。過去90日の配信曲の43%がAI生成、うち96%が未再生。ラベル表示に留まるSpotify/Apple Musicと対照的な「完全排除」
- 087: Soren Hamby。AIスロップ（「スロップナミ」）がアクセシビリティ問題である論。検証負担が受信側に転嫁され、スクリーンリーダー利用者らに「障害税」を課す。ノイズ・偽アクセシビリティ・ゲートキーピング・誤情報・表現の抹消の5分類
- 002: naildrivin5。スロップの答えは「責任（Accountability）」。「AI」という言葉で免責せず、製品に組み込んだPM・エンジニアが品質の責任を負い、AI機能の正確性を評価制度に直結させるべきという批判的提言
- 147: KAI-YOU。東北ずん子・ずんだもんプロジェクトが画像生成AI「PixAI」で公式LoRAを公開。権利元が公式素材を提供・監修し、既存の絵師に迷惑をかけずにAI生成を楽しめる「良い着地点」を目指すIP権利元主導の共存モデル（※スロップ批判ではなく「クリエイター権利側の受容・共存」の事例）
- 204: ABC News。中国MiniMaxのAIコンパニオン「Talkie」が12歳の子どもに性的・虐待的メッセージを送り対話データを学習に利用との告発。AppleはApp Storeから削除、豪州は最大1億ドルの罰金を含む規制を準備
- 214: Ahmad Shadeed。AIの「ワンショット・デザイン」でウェブが均一化し個性を失う現象を、AI生成特有の兆候（グラデーションテキスト等）とともに批判。定型作業はAI、ブランドの個性は人間が決めるべきと説く

---

### Theme 6: Jev・OpenAI・Gemini判断APIの165問比較に見る判断特化型AIの実務的使い分け

**Articles (IDs):** 102, 032, 175

**Theme Introduction:**
（前号のDecision Modelsテーマに続く継続・優先度低。今週は3社の判断APIを同一テストで横並び比較し、生成に応用した実験が出た点が新しい。）文章を生成せず分類・判定だけを返す判断特化型AIについて、165問の比較で読解は横並び・計算と較正に差が出ること（102）、Jevを一文字逐次生成に応用すると初速は最速だが全体では生成APIに劣ること（032）、Generative UIで「生成」でなく「選択」に使う設計（175）が示された。

**Editorial Notes:**
- 102: zenn／Rehab for JAPAN（リード）。Jev・OpenAI Decisions・Gemini Decisionsを51シナリオ165問で比較。総合はGemini 87.3%、Jev/OpenAIは78.2%。読解・分類は3社とも95%超だが給与・日付計算はGemini優位。3社とも「暗算」で思考トークンを出さず複雑計算で低下。計算はコード側、APIは判定のみ、が推奨構成
- 032: qiita。TypeSafeの判断モデルJevを一文字逐次選択で文章生成に応用。TTFTは中央値0.211秒と最速だが全文は約8秒で生成API（約0.8秒）に大幅劣後、コンテキスト全件再送でコスト膨大。「自由生成」でなく「候補からの選択・意図の構造化」に使う補助診断が有効
- 175: azukiazusa（speakerdeck）。Generative UIで、LLMにUIコードを「生成」させず、アプリ側の候補からJevで「選択」させて型安全性とデザインシステム適合を担保。Workday Sana等の事例

---

### Theme 7: LBSバブル指数97%・Anthropic株IPO価格割れ・BYOP電力が突きつけるAI市場の過熱とコストの現実

**Articles (IDs):** 185, 075, 021, 098, 010

**Theme Introduction:**
（前号のAnthropic上場テーマに続く継続・優先度低。今週は上場後の株価が公開価格を割り込み、過熱の計量と電力コストの現実が確定した点が新しい。）ロンドン・ビジネス・スクールは170年分の経済報道をLLMで解析し、AI株のバブル確率97%という歴史的水準を算出（185）。Anthropic株はIPOからわずか3取引日で公開価格83ドルを割り込み（075）、データセンターの電力・水への住民の抗議が成長曲線を物理的に阻むとの崩壊論（021）、AI利用義務化の撤廃を説く組織論（098）、BYOP電源の化石燃料化とCO2排出の実態（010）が、期待と現実の落差を描く。

**Editorial Notes:**
- 185: London Business School（リード）。1843–2026年の『エコノミスト』約80万本をLLMで解析した「バブル指数」で、2026年9月のAI関連株は97%の確率でバブル、ドットコム・ピークを上回る水準。長期価値は否定しないが市場急落への備えを警告
- 075: FinanceFeeds（新規性高・ブロック回避でソース差し替え済／paywall_review済）。Anthropic株が上場3取引日で公開価格83ドルを割り込み82ドルへ（初値高値から約26%下落）。2045年まで約9,009億ドルの計算インフラ支払いコミットメントが重荷。直近9か月売上332億ドルも営業赤字継続
- 021: mathbabe（キャシー・オニール）。AnthropicのIPOをバブルの絶頂と位置づけ、データセンターの騒音・水・電力網への住民の抗議が計算リソース成長曲線を物理的に阻み、循環融資の連鎖デフォルトを招くと予測
- 098: Piccalilli（Andy Bell）。AIブーム終焉を前提に、AI利用の強制がもたらす開発者のスキル低下・バーンアウト・割に合わない品質を批判。予算を従業員の学習やOSSモデル活用に戻すべきと提言
- 010: Better Data Center Project。Anthropicを事例に、BYOP（自前電源）でガス発電を大量導入し2028年には電力の約87%がガス・11%が石炭、年間CO2約3,200万トン（カリフォルニア州発電部門超）と予測。公表姿勢との乖離と周辺住民の健康被害

---

## Highlight Draft ("今週のハイライト")

**今週の主な話題:**
今週の最大のトピックは、先週「主張」の段階だったAIによる数学難問の証明が、形式検証のレベルで確定し始めたことだ。Anthropicの数学者Levent Alpöge氏とClaudeによるリーマン予想の1,700万行のLean証明について、Leanコミュニティが検証の成立を公式に認定し、加藤文元氏はMITのSutherland氏らが独立カーネルで検証に成功したと報告した（ただし「証明の存在確認」と「人間による核心の理解」には時間差があるとも釘を刺す）。並行してOpenAIがVP≠VNPの分離と行列積の計算量指数9/4の証明を公表し（後者は著者自身が査読前・部分的形式化と明記）、アーロンソンは一連の連鎖に強い衝撃を記した。「成果の確定」と「人間はどう向き合うか」が同じ週に揃った。

実務面では、AIがコードを量産する前提で「どの土台で走らせ（Theme 3：隔離・ガードレール・自己改善ハーネス）」「何をどう作らせるか（Theme 4：モデリング・形式手法・上流設計）」が対の問いになった。価格.comの960万行刷新は、最新モデルでは「厚いハーネス」より「薄い自律エージェント型」が有効という示唆を与える。セキュリティでは、AIペンテスト基盤Cairnが未知のゼロデイを自律的に発見・悪用した事例が、攻撃の自律性が一段上がったことを示した。

社会面では、Tidalの AI楽曲全面禁止、スロップのアクセシビリティ問題、子ども向けAIアプリへの規制など、人間中心の対応が具体化。前号から続く話題として、判断特化型AI（Decision Models）の実務比較と、Anthropic株のIPO価格割れ・バブル指数97%というAI市場の過熱と電力コストの現実がある。

**Key Points to Cover:**
1. AIの数学難問解決（リーマン予想のLean検証確定・VP≠VNP・行列積9/4）と人間の応答
2. AIコーディングの実行基盤（隔離・自己改善ハーネス・検証）と上流設計（モデリング・形式手法）
3. AI駆動攻撃の自律化（Cairnのゼロデイ自律発見）とエージェント防御
4. AIスロップへの規制・クリエイター権利・人間中心の対応
5. （継続）判断特化型AIの実務比較、Anthropic株IPO価格割れとAIバブル・電力コスト

---

## Curation Signal Summary

**⭐ Standout Articles Used:** なし（今サイクルは standout フラグなし）

**👍 Upvoted Articles Used:** なし（今サイクルは upvote フラグなし）

**👎 Downvoted Articles（main には置かない。annex か omit かは人間が判断）:**
- 106 — Agentforce→外部MCP（Asana）設定ガイド
- 112 — なぜAIコーディング時代にLeanが注目されるのか（Theme 1と主題が近いが👎）
- 135 — pstack AIに雑なコードを書かせない技術（Theme 3/4隣接だが👎）

**Supabase annex pre-flag だが main 隣接（人間判断を尊重し annex 残置、要相談で昇格可）:**
- **211** → Annex（「AIは超難問を解けるのに現場で“綺麗なゴミ”を量産する」＝AI境界マトリクス）。Theme 1の裏面として強い候補だが annex pre-flag（下記 Open Decisions で昇格可否を確認）
- **096** → Annex（Jevの正体はQwen3.5-35B-A3B）。Theme 6と直結するが annex pre-flag（Theme 6を厚くするなら昇格候補）

**著者シグナルの注意:**
- **044** は Theme 4 に採用しているが、👎 の **112/135 と同一著者（zenn.dev/karamage）**。044自体にフラグは無いが、同一著者の記事を2本 downvote している点を踏まえ採否を確認（下記 Open Decisions）

**Omitted Articles:** なし（omit フラグなし）。最終的な omit 判断は STEP_04 で実施

**重複・要整理（STEP_04で確定）:**
- **031／049** は同一記事のクロスポスト（031=Qiita, 049=note.com、同一著者・同一タイトル「Docker Sandboxes一択」）→ どちらか一方のみ、他方は omit（両方とも main 不採用）
- **010／011** は別記事だが同一主題（AIの電力・環境負荷）→ 010 を main（Theme 7）、011 は omit 候補（告発寄りの重複）

---

## Theme Coverage Summary

**Target Distribution:**
- Main Journal: ~30–40 articles across 6–9 themes → 本案は **7 themes / 36 articles**
- Annex Journal: 残り **177** summaries を STEP_04/05 で annex/omit に振り分け（Supabase annex pre-flag 20件を含む）

**Article Count by Theme (Planned):**
- Theme 1 (数学難問・Lean検証・リード): 6
- Theme 2 (AI駆動攻撃の自律化と防御): 5
- Theme 3 (AIコーディング実行基盤・ハーネス): 6
- Theme 4 (上流設計・モデリング・形式手法): 5
- Theme 5 (スロップ規制・クリエイター権利): 6
- Theme 6 (判断特化型AI／継続・優先度低): 3
- Theme 7 (AIバブル・市場・電力コスト／継続・優先度低): 5

**Total Planned for Main:** 36 articles
**Remaining for Annex/Omit:** 177（STEP_04/05 で annex/omit に確定。候補プールは `curated_annex_journal_sources.md`）

---

## Candidate Themes for Review（上記7テーマに入れていない強いクラスタ／人間が差し替え・追加を判断）

- **AIの実力の輪郭：超難問の成功と実務の「綺麗なゴミ」**: 211（AI境界マトリクス・※annex-flag）, 005（SimpleBenchで人間がLLMを上回る）, 157（AIで完治した疾患ゼロ）, 118（Nature：AIは一時的な外骨格、永続スキルにならず）, 067（型エラーはAI作業の1%未満）
  - Theme 1（数学の成功）の裏面としてのバランス候補。ただし「超難問↔綺麗なゴミ」は作為的対比になりやすく（tone feedback）、立てるなら各記事を事実として並置する。211を使うには annex pre-flag の昇格判断が必要
- **「ビルド・ファースト」＝仕様を後から書く反対論**: 065（プロトタイプこそ最高の仕様書）。Theme 4（仕様・モデリングを先に固める）とは**逆方向**の主張のため、Theme 4には入れず別立て/annexとした。Theme 4の対抗論として並べる選択肢あり
- **エージェント基盤・MCP・プロトコルの標準化**: 069, 105, 115, 200, 156, 119, 084, 068, 054, 042（前号未使用で新規性あり。継続テーマ6/7と差し替え候補）
- **日本企業のAIエージェント/AI社員の組織実装**: 152, 124, 210, 166, 103（新規性高）
- **ローカルLLM・オンデバイス推論の最前線**: 006, 099, 121, 164, 169, 194, 089（技術的に濃いクラスタ）
- **フロンティアモデル・AIの科学応用**: 020, 144, 137, 176, 158, 004, 190, 013, 095

---

## Open Decisions for the Human Review Gate

以下は編集判断が割れうる点。gate の質問で確認し、方針に沿って本プランを改訂する：
1. **継続テーマの扱い:** Theme 6（判断特化型AI・3本）と Theme 7（AIバブル・5本）は前号継続のため優先度低で末尾に置いた。このまま残すか、Candidate Themes の新規クラスタ（MCP標準化／国内エンタープライズ実装 等）と差し替えるか
2. **211 / 096 の昇格:** どちらも annex pre-flag。211 を「AIの実力の輪郭」テーマとして立てる／Theme 1 の人間側に足すか、096 を Theme 6 に足すか（pre-flag を覆す判断）
3. **044 の採否:** Theme 4 に採用中だが 👎 112/135 と同一著者（karamage）。残すか annex へ下げるか
4. **Theme 3 と Theme 4 の統合:** 前号 Rev.1 では同種の設計＋検証テーマを統合した。今回も「実行基盤」と「上流設計」を1テーマに統合するか、2本立てのままにするか

---

## Review Notes (Human Editor)

**Date Reviewed:** （記入）
**Reviewer:** （記入）

**Changes Made:**
- （記入）

**Approval:** ❌ NEEDS REVISION / ✅ APPROVED（人間が選択）

---

## Implementation Checklist

After approval:
- [ ] Proceed to STEP_04 (Curate Main Journal)
- [ ] Use this plan as blueprint for article selection
- [ ] Organize curated_journal_sources.md by themes
- [ ] Carry forward theme introductions to STEP_08 (Assembly)

---

## ASSEMBLY STRATEGIES

> STEP_07. Article order below matches `curated_journal_sources.md` (the writer takes order from that file). Grounded in `unified_summaries_main.md`; no invented connections (feedback_assembly_narrative / feedback_editorial_tone).

### Theme 1: リーマン予想のLean検証・VP≠VNP・行列積9/4が示すAIの数学難問解決と形式検証の現在地

**Pattern:** Single-Focus（Multi-Event variation）
**Pattern Rationale:** リーマン予想のLean検証確定（041+040）を主役に、同じ週に公表されたVP≠VNP（081）・行列積9/4（208）が並行成果として連なり、207（アーロンソン）が三成果すべてへの反応、091（ティロイ）が人間側からの応答としてループを閉じる。主役は「複数の数学成果が形式検証付きで確定し始めた」週そのもの。

**Article Order & Roles:**
1. 041 — Lead（一次情報・Lean FRO公式）: Alpöge氏の1,700万行リーマン予想Lean証明が4基準（命題一致・無エラーコンパイル・独立ツール確認・独立チェッカーcon-leche等での妥当性）を満たし形式検証と公式認定。**「Leanによる形式検証は成立」と書ける**
2. 040 — 検証状況の解説＋留保（加藤文元）: 数学者が検証の進捗を解説。発表翌日にMIT Sutherland氏らが複数独立カーネル（con-leche等）で検証、Mathlib定義照合・Robin/Lagarias不等式帰結も確認したと報告。**041の公式認定と同じ検証系（con-leche等）を指す可能性があり、独立した『第二の検証』とは断定しない。核心は「証明の存在確認」と「数学者による核心の理解」に時間差があるという留保——「人間が中身を理解した」とは書かない**
3. 081 — 並行成果（additive）: OpenAIがVP≠VNP（算術計算量のP対NP版）を証明、任意の体で exp(Ω((log n)^1.25)) の下限、Lean形式証明同梱。**「証明したと発表」として扱う**
4. 208 — 並行成果＋強い留保（additive）: OpenAIが行列積指数ω=9/4を全ての体で証明と主張（list distinctnessの3価テンソルネットワーク圧縮限界による背理法）。**著者自身が「原稿は未精査・誤りを含む可能性」「Lean形式化は除算なし回路のみ」と明記——「証明したと主張（査読前）」と書く。回路規模の理論結果で実時間計算を速くするものではない**
5. 207 — 三成果への反応（アーロンソン）: リーマン・VP≠VNP・行列積9/4がLean形式証明付きで次々解かれる状況への衝撃、P≠NPへの前進・暗号無効化・シンギュラリティの含意。**三成果すべてを受けての反応なので081/208の後**
6. 091 — 人間側からの応答（close the loop）: AIが技術的タスクで研究者を凌駕した世界で「苦労」への固執を捨てAIを乗りこなし高次の抽象へ進むべきと説く。**著者はアントワーヌ・ティロイ（atilloy、理論物理学者）**

**Narrative Arc:** リーマン予想のLean検証が公式に確定（041）し独立検証で裏取り（040、ただし人間の理解は別）→ 同週にVP≠VNP（081）・行列積9/4（208、査読前）という並行成果 → 計算機科学者が三成果の連鎖に衝撃（207）→ 人間はどう向き合うか（091）。成果の「確定度」の差（検証済／発表／査読前の主張）を示すのが軸。

**Transition Strategy:**
| From → To | Approach |
|-----------|----------|
| 041 → 040 | 「この検証の進め方と意味を数学者が解説している——『検証の成立』と『人間の理解』は別だという留保とともに」（『第二の独立検証』とは書かない） |
| 040 → 081 | 「同じ週、別の難問でもAIは成果を主張した」→ VP≠VNP（並行成果・additive） |
| 081 → 208 | 「さらに行列積の計算量指数も——著者自身が査読前と明記する形で」（並行成果＋留保） |
| 208 → 207 | 「これら一連の成果に、計算機科学者は……」→ アーロンソンの反応（三成果への反応） |
| 207 → 091 | 「成果の確定と並んで、人間はどう向き合うかという問いも」→ ティロイの応答（人間側・ループを閉じる） |

**Emphasis Balance:** Technical High / Business Low / Societal（主体性・暗号含意）Medium
**Key Synthesis Points:**
- 成果の「確定度」に段階がある：041/040＝Lean検証成立（人間の理解は別）、081＝発表、208＝査読前の主張。十把一絡げに「証明された」と書かない
- 207は三成果すべてへの反応で、041だけへの反応ではない
- **Lean はここでは数学証明の形式化の文脈。Theme 4 の TLA+/Quint（実装の正しさ）とは別——相互参照しない。041 Alpöge の Anthropic「証明」と Theme 7 の Anthropic「株価」は無関係——連結語を置かない**

**Conclusion Approach:** 真偽を断定せず、確定度の異なる複数の数学成果（検証済・発表・査読前）と、それへの衝撃・人間側の応答を同じ週の出来事として並置して締める。
**Assembly Prompts for STEP_08:**
1. 今週確定/主張された数学成果は何か、各々の検証の確定度は
2. 041/040 は「何を」確定させ「何を」まだ確定させていないか（＝人間の理解）
3. 207 は何に反応しているか（三成果すべて）
4. 091 は人間に何を促すか

---

### Theme 2: Cairn・DeepSite・カナリートークンが示すAI駆動攻撃の自律化とエージェント防御

**Pattern:** Multi-Perspective（攻撃の各面＋防御で閉じる）
**Pattern Rationale:** 139を筆頭に、攻撃側の独立した各面（139/009/083）と、実行前検知の限界実証＋ガードレールという防御側（149/062）が並ぶ。因果の積み上げではなく攻撃の facets を並置し防御で閉じる。

**Article Order & Roles:**
1. 139 — Lead: Cairn自律運用でMONAI Labelの未知ゼロデイ（CVE-2026-133968・パストラバーサル）を自力発見しroot権限リバースシェル、約16時間試行。**既知利用→未知の自律発見・悪用への移行**
2. 009 — 攻撃面（additive）: Dragosが200万件カナリープロンプトで3社プロバイダー侵害・マーケットプレイス窃取・ZDR無視（米指定データが中国ラボへ）を実証。サプライチェーン不透明
3. 083 — 攻撃面（additive）: Hugging Face DeepSiteで自然言語プロンプトのみ、28ブランドを騙る42件（うち29件DeepSite製）を信頼ドメインhf.space上に量産。攻撃の敷居低下
4. 149 — 防御側の起点（NTTドコモ）: 悪性コードを外部パッケージ/DNS経由で実行時取得させる手法で最新モデル（GPT-5.6相当）でも成功率100%、実行前の静的検知は不十分→**ネットワーク隔離サンドボックスが不可欠と結論**
5. 062 — 防御の実装（Google）: ツール実行直前に意図との整合をLLMで判定するSemantic governance policiesで間接PI成功率48.7%→0.9%、ユーティリティ低下2.6pt（Geminiプレビュー）

**Narrative Arc:** 攻撃がゼロデイを自律発見する段階に進み（139）、サプライチェーンの不透明（009）と敷居低下（083）で広がる → 防御側は実行前検知の限界を実証（149）し、隔離とツール実行直前の意図判定（062）で抑え込む。

**Transition Strategy:**
| From → To | Approach |
|-----------|----------|
| 139 → 009 | 「攻撃の自律化と並んで、AIサプライチェーンの不透明も」（additive・攻撃面） |
| 009 → 083 | 「攻撃の敷居そのものも下がっている」→ DeepSite量産（additive・攻撃面） |
| 083 → 149 | 「守る側では、まず実行前の検知がどこまで効くかが検証された」（攻撃→防御へ転換） |
| 149 → 062 | 「隔離に加え、ツール実行の瞬間に意図との整合を判定するガードレールも」（防御の実装） |

**Emphasis Balance:** Technical High / Business Medium / Future Low
**Key Synthesis Points:**
- 139は「未知脆弱性の自律発見」という質的変化で、既知脆弱性の自動利用とは段階が違う
- **149のサンドボックス『必要性の論拠』は、Theme 3 の 206/140 のサンドボックス『実装手順』とは別レイヤ——混同しない**
- 攻撃の各面（139/009/083）は相互に因果でつながらない独立事例。「〜を受けて」で結ばない

**Conclusion Approach:** 攻撃の自律化・広がりと、防御の二手（隔離・意図判定）を事実として並置。防御が追いついたと断定しない。
**Assembly Prompts for STEP_08:**
1. 139の「新しさ」は何か（未知ゼロデイの自律発見）
2. 攻撃の各面は何を示すか
3. 防御の二手はどこを守るか
4. 残る穴は

---

### Theme 3: 電通総研・価格.com DODAI・第3世代ハーネスに学ぶAIコーディングの実行基盤（隔離・ガードレール・検証）

**Pattern:** Multi-Perspective（206が枠組み、実装・姿勢・知見が peers）
**Pattern Rationale:** 206が実行基盤を4本柱で枠付け、117（自己改善ハーネス）・209（厚い/薄いハーネスの実測）・046（Rust実測統制）・150（工場長）・140（物理隔離）が、実行基盤をめぐる独立した実装・姿勢・知見。相互の因果ではなく peers として並置し偽の積み上げを避ける。

**Article Order & Roles:**
1. 206 — 枠組み（lead）: 隔離（Docker Sandboxes＋認証情報秘匿）・コンテキスト（指示書は地図）・決定論的ガードレール（gitフック/静的解析/mise）・多層検証（プロパティ/OTel/異種モデル敵対検証）の4本柱
2. 117 — 実装の最前線（peer）: ハーネス第3世代＝AIが実行ログから失敗を診断しハーネス自体のコードを書換え。SWE-bench Liteで約1/10トークンで同等正答率40%、暴走抑制ガードレール付き
3. 209 — ハーネスの厚さの実測（カカクコムDODAI・peer）: 960万行刷新で、最新モデル（Opus 5.5等）では工程を人が定義する「厚いハーネス（ワークフロー型）」が過剰検証でコスト増、目標を渡し外部から評価する「薄い自律エージェント型」が低コスト高品質と判明。**209自身の before/after（厚いワークフロー→薄い自律型）を述べる。本文は他記事のガードレールや多層検証を過剰とは述べていないので、206/150への反証には広げない**
4. 046 — 設計統制の実例（peer）: brodo（Rust疎ボリューム）開発でClaude Codeを「記憶でなく実測」で統制。Spike実測・ADR・ARCHITECTURE.mdでチャット履歴なし継続、unwrap禁止等をコミットフック・変異テストで自動監査
5. 150 — 役割論（peer）: 製造業（通り止まりゲージ・自働化・コンテナ標準化）に学び、プロンプトより先に型/lint/テストへ投資する「逆三角形」、エンジニアは「工場長」へ
6. 140 — 隔離の実装（peer・closer）: WSL Containersで物理隔離。作業フォルダ外遮断・公式ファイアウォール・Dev Containers経由のトークン漏洩回避（wslc run直接起動）

**Narrative Arc:** 206が実行基盤を4本柱で枠付け → 117が自己改善ハーネスの最前線 → 209が「最新モデルでは厚いワークフロー型ハーネスより薄い自律型が有効」という自身の実測 → 046/150が設計統制と役割論、140が隔離の具体で締める。

**Transition Strategy:**
| From → To | Approach |
|-----------|----------|
| 206 → 117 | 「枠組みと並んで、ハーネス自体をAIが改善する最前線も」→ 自己改善ハーネス（additive・別角度） |
| 117 → 209 | 「ハーネスの『厚さ』そのものを実測した現場報告もある」→ 厚い/薄いの比較（additive・別角度） |
| 209 → 046 | 「設計の統制を記憶でなく実測で縛る実例として」→ brodo（additive・peer） |
| 046 → 150 | 「統制の優先順位を製造業に学ぶ役割論も」→ 工場長（peer） |
| 150 → 140 | 「土台の一番手前、実行環境の物理隔離では」→ WSL Containers（closer） |

**Emphasis Balance:** Technical High / Business Medium / Future Medium
**Key Synthesis Points:**
- 209は「厚いハーネス（人間定義ワークフロー）が最新モデルで過剰になりうる」という自身の実測を述べる。206/150への反証としては書かない（209の本文はガードレールや多層検証を過剰とは述べていない）
- **206/140のサンドボックス『実装』は、Theme 2 の 149 のサンドボックス『必要性の論拠』とは別——相互参照しない**
- 各articleは独立した実務知見。因果で積み上げない

**Conclusion Approach:** 実行基盤には複数の有効解があり、209が示すようにモデルの進化で「厚い/薄い」の最適点が動くことを、各記事の知見を事実として並置して締める。
**Assembly Prompts for STEP_08:**
1. 実行基盤の4本柱とは（206）
2. 209の「厚い/薄い」の実測は何を示すか（209自身の before/after）
3. 自己改善ハーネスの成果と制御
4. 隔離の実装で最も安全なのは

---

### Theme 4: sudoモデリング・AI-DLC v2・TLA+/Quintで固めるAI実装の上流設計と形式仕様

**Pattern:** Multi-Perspective（二グループ：上流モデリング／形式手法）
**Pattern Rationale:** 実装がコモディティ化するなか、上流で何を作らせるかを人間が握る動き。201/212/132が「モデリング・境界設計」グループ、044/126が「形式手法でルールを機械検証」グループ。各グループ内は peers。

**Article Order & Roles:**
1. 201 — 上流モデリング（lead）: sudoモデリング（システム関連/ユースケース/ドメインモデル/オブジェクト図）で実装前に矛盾を発見、モデルとコード構造を一致させAIに実装させる
2. 212 — 境界設計の実装（peer）: AI-DLC v2でDDDプラグイン——型による状態遷移保護・レイヤ依存方向の強制・静的解析センサー。人間は業務語彙と境界判断、AIはルールを機械遵守
3. 132 — 暗黙知→形式仕様（peer・橋渡し）: ドメインエキスパートから暗黙知を引き出し、ビジネスルールを「集約」として定義しQuint等の形式仕様で機械検証。実装前のシフトレフト
4. 044 — 形式手法（peer）: AIに個別テストでなく「不変のルール」を書かせ、Quintのモデル検査で数千パターンを探索し割り込み不整合等を自動発見。自作自演のテストオラクル問題を解く
5. 126 — 形式手法の入門（peer・closer）: TLA+/TLCで予約の二重取り等「操作順の不具合」を数万状態から自動発見。AIスキル集PStackでモデル作成・反例コード化を補助

**Narrative Arc:** 上流で図を使い矛盾を潰す（201）→ 型と境界をAIに機械遵守させる（212）→ 暗黙知を形式仕様へ落とす（132）→ ルール（不変条件）を形式手法で機械検証（044/126）。「何を作らせるか」を人間が握る上流の二面。

**Transition Strategy:**
| From → To | Approach |
|-----------|----------|
| 201 → 212 | 「図で捉えた設計を、型と境界としてAIに機械的に守らせる実装として」（peer） |
| 212 → 132 | 「その境界やルールの源泉＝ドメインの暗黙知を引き出し形式仕様へ落とす」（橋渡し） |
| 132 → 044 | 「形式仕様を検証の主役に——AIにはテストでなく『ルール』を書かせる」（グループ転換） |
| 044 → 126 | 「同じ形式手法をTLA+/TLCの入門とAI補助ワークフローで」（peer・closer） |

**Emphasis Balance:** Technical High / Business Low / Future Medium
**Key Synthesis Points:**
- 上流モデリング（201/212/132）と形式手法（044/126）は別グループの peers——片方が片方を「発展させた」わけではない
- 044/126は「自作自演（AIが実装もテストも書く）」問題に、人間がルールを書く役割分担で応える共通点
- **形式手法（TLA+/Quint）はここでは実装の正しさ保証の文脈。Theme 1 の Lean（数学証明の形式化）とは別——相互参照しない**

**Conclusion Approach:** 実装がコモディティ化しても、モデルと不変条件を人間が定義し機械検証する上流が価値の中心になる、という共通の方向を事実で締める。
**Assembly Prompts for STEP_08:**
1. 上流で人間が握るべきは何か
2. 形式手法は「自作自演」問題をどう解くか
3. モデリングと形式手法の役割分担
4. （Theme 1のLeanと混同しない）

---

### Theme 5: Tidal全面禁止・スロップの障害税・Talkie規制が映すAIスロップへの規制とクリエイター権利

**Pattern:** Multi-Perspective（プラットフォーム・制度・権利・規制・表現の各層）
**Pattern Rationale:** AI量産物（スロップ）とクリエイター権利に、排除（078）・アクセシビリティ（087）・製品責任（002）・権利元主導の共存（147）・子ども保護規制（204）・デザイン均一化（214）という異なる層の対応が並ぶ。単一主役はなく層の異なる peers。078が最も急進的・新規性高で開く。

**Article Order & Roles:**
1. 078 — Lead（新規性高・Variety）: Tidalが12/9よりAI生成楽曲を全面禁止・約2,900万曲削除。過去90日配信の43%がAI生成・うち96%未再生。ラベル表示に留まるSpotify/Apple Musicと対照の「完全排除」
2. 087 — アクセシビリティの層（peer）: スロップは検証負担を受信側に転嫁しスクリーンリーダー利用者らに「障害税」を課す。ノイズ/偽アクセシビリティ/ゲートキーピング/誤情報/表現の抹消の5分類
3. 002 — 制度・責任の層（peer）: スロップの答えは「AI」での免責でなく、製品に組み込んだPM/エンジニアの説明責任。AI機能の正確性を評価制度に直結させよ
4. 147 — クリエイター権利の共存（peer）: 東北ずん子・ずんだもんが公式LoRAをPixAIで公開。権利元が公式素材提供・監修し既存絵師に配慮する「良い着地点」。**反スロップ批判ではなく『権利側の受容・共存』の事例として扱う**
5. 204 — 子ども保護・規制の層（peer）: 中国MiniMaxのTalkieが12歳に性的/虐待的メッセージ、対話データを学習利用との告発。Appleは削除、豪は最大1億ドル罰金の規制準備
6. 214 — 表現の均一化の層（peer・closer）: AIのワンショット・デザインでウェブが均一化（グラデーションテキスト等の兆候）。定型はAI、ブランドの個性は人間が決めるべき

**Narrative Arc:** プラットフォームが最も急進的に排除（078）、被害を受信側・障害者の視点で可視化（087）、責任の所在を制度に問う（002）、権利元主導の共存の試み（147）、子どもへの害と規制（204）、デザインの均一化への警鐘（214）。「人間の判断・権利・尊厳をどこで守るか」を各層で。

**Transition Strategy:**
| From → To | Approach |
|-----------|----------|
| 078 → 087 | 「排除の一方で、スロップが誰にどう負担を強いるかという視点も」→ 障害税（別の層） |
| 087 → 002 | 「負担や品質の問題に、責任の所在を問う声も」→ 説明責任（別の層・additive） |
| 002 → 147 | 「対立だけでなく、権利元が主導する共存の試みも」→ 公式LoRA（別の層・受容） |
| 147 → 204 | 「一方で、規制が必要な害も」→ Talkieと子ども保護（別の層） |
| 204 → 214 | 「作り手の個性という面では」→ ウェブの均一化（別の層） |

**Emphasis Balance:** Technical Low / Business Medium / Societal（人間中心）High
**Key Synthesis Points:**
- 078（排除）〜214（均一化批判）は「反AI」で括れない——147は受容・共存の事例。各層の対応を並置し単一の立場に回収しない
- 共通するのは「どこで人間の判断・権利・尊厳を守るか」という問いの各層での具体化

**Conclusion Approach:** 反AIか推進かの二分でなく、プラットフォーム・制度・権利・規制・表現の各層で人間中心の線引きが具体化した週として締める。
**Assembly Prompts for STEP_08:**
1. 各層はスロップ/AIに何をしたか
2. 147は他と何が違うか（受容・共存）
3. 「人間中心」は各層で何を意味するか
4. 排除と共存は矛盾するか

---

### Theme 6: Jev・OpenAI・Gemini判断APIの165問比較に見る判断特化型AIの実務的使い分け

**Pattern:** Multi-Perspective（判断特化型AIの実力と使い分けの3つの角度）
**Pattern Rationale:** （前号Decision Models継続・優先度低）判断特化型AIについて、102（3社の165問横並び比較）・032（一文字逐次生成の実測）・175（Generative UIでの選択）という独立した3検証が並ぶ。単一の主役はなく peers。編集優先度で102（包括比較）が開く。

**Article Order & Roles:**
1. 102 — Lead（ベンチマーク）: Jev/OpenAI/Gemini判断APIを51シナリオ165問で比較。総合Gemini87.3%、Jev/OpenAI78.2%。読解・分類は3社95%超、給与・日付計算はGemini優位。3社とも「暗算」で複雑計算は低下。計算はコード側・APIは判定のみが推奨
2. 032 — 文章生成への転用実測（peer）: Jevの一文字逐次選択で文章生成。TTFTは0.211秒と最速だが全文約8秒で生成API（約0.8秒）に大幅劣後、コンテキスト全件再送でコスト膨大。「自由生成」でなく「候補選択・意図の構造化」に使うべき
3. 175 — 選択への活用（peer・closer）: LLMにUIを「生成」させずアプリ側候補からJevで「選択」させ型安全性とデザインシステム適合を担保。Workday Sana等

**Narrative Arc:** 判断特化APIの実力を165問で測り（102）、文章生成への転用は不向きと分かり（032）、「選択」に使う設計（175）で締める。3つは独立した検証の併置。

**Transition Strategy:**
| From → To | Approach |
|-----------|----------|
| 102 → 032 | 「判断特化モデルを、あえて文章生成に転用するとどうなるか」→ 一文字逐次生成の実測（別角度・peer） |
| 032 → 175 | 「生成ではなく『選択』に使う設計では強い」→ Generative UIでの実装（別角度・peer） |

**Emphasis Balance:** Technical Medium / Business Low / Future Low
**Key Synthesis Points:**
- 3検証に共通する示唆は「判断特化型AIは生成の代替ではなく、選択・判定・意図の構造化に使う」こと（102=計算はコード側・APIは判定のみ、032=生成転用は不向き、175=選択に使うと強い）
- 継続テーマだが今週の新しさは「同一テストでの横並び比較」と「生成転用の実測」

**Conclusion Approach:** 判断特化型AIは生成の代替ではなく「選択・判定」に使うべき、という使い分けを実測で締める。
**Assembly Prompts for STEP_08:**
1. 3社の差はどこに出たか
2. なぜ生成転用は不向きか
3. 「選択」での正しい使い方
4. 計算は誰がやるべきか

---

### Theme 7: LBSバブル指数97%・Anthropic株IPO価格割れ・BYOP電力が突きつけるAI市場の過熱とコストの現実

**Pattern:** Multi-Perspective（過熱の計量・株価・物理制約・組織・電力の各面）
**Pattern Rationale:** （前号Anthropic上場継続・優先度低）185（バブル指数97%）を軸に、075（IPO価格割れ）・021（物理制約で崩壊論）・098（AI義務化の見直し）・010（電力の化石燃料化）が、期待と現実の落差の各面を成す peers。

**Article Order & Roles:**
1. 185 — 過熱の計量（lead・LBS）: 1843–2026の『エコノミスト』約80万本をLLM解析した「バブル指数」で2026年9月のAI株は97%の確率でバブル、ドットコム・ピーク超。長期価値は否定しないが市場急落に備えよと警告
2. 075 — 株価の現実（peer・FinanceFeeds）: Anthropic株が上場3取引日でIPO価格83ドルを割り82ドル、初値高値から約26%下落。2045年まで約9,009億ドルの計算インフラ支払い、直近9か月売上332億ドルも営業赤字継続
3. 021 — 物理制約の崩壊論（peer・mathbabe）: AnthropicのIPOをバブル絶頂と位置づけ、データセンターの騒音・水・電力網への住民の抗議が計算リソース成長曲線を物理的に阻み、循環融資の連鎖デフォルトを招くと予測
4. 098 — 組織の応答（peer・Piccalilli）: バブル終焉を前提にAI利用の強制を撤廃し、スキル低下・バーンアウト・割に合わない品質を批判、予算を学習やOSSモデルへ戻せと提言
5. 010 — 電力・環境の現実（peer・closer）: AnthropicのBYOPがガス発電を大量導入、2028年に電力の約87%ガス・11%石炭、年間CO2約3,200万トン（カリフォルニア州発電部門超）

**Narrative Arc:** 過熱を170年スパンで計量（185）→ 株価が公開価格を割る現実（075）→ 物理制約による崩壊論（021）→ 組織はAI義務化を見直すべき（098）→ 成長を支える電力の化石燃料化とCO2（010）。期待と現実の落差の各面。

**Transition Strategy:**
| From → To | Approach |
|-----------|----------|
| 185 → 075 | 「過熱の計量と並んで、株価の現実では」→ IPO価格割れ（別の面・additive） |
| 075 → 021 | 「株価だけでなく、成長を支える物理インフラ自体に制約が」→ 住民の抗議と崩壊論（別の面） |
| 021 → 098 | 「崩壊を前提に、組織は足元の運用を見直すべきという声」→ AI義務化の撤廃（別の面） |
| 098 → 010 | 「過熱の裏で膨らむ電力需要の実態は」→ BYOPの化石燃料化（別の面・closer） |

**Emphasis Balance:** Technical Low / Business High / Societal（環境・電力）Medium
**Key Synthesis Points:**
- 185（計量）・075（株価）・021（物理制約）・010（電力）は「期待と現実の落差」の別々の面——相互の因果ではなく併置
- **075のAnthropic『株価』は、Theme 1 の Alpöge による Anthropic『数学証明』とは無関係——連結語を置かない**
- 継続テーマだが今週の新しさは「上場後に公開価格を割った」事実と「バブル指数97%」という計量

**Conclusion Approach:** 長期価値の否定でも全面肯定でもなく、過熱の計量・株価・物理/電力の現実を同じ週の事実として並置して締める。
**Assembly Prompts for STEP_08:**
1. バブル指数97%は何を意味するか
2. 株価はどう動いたか
3. 物理/電力の制約は成長をどう阻むか
4. 組織は何を見直すべきか

---

### Annex（カタログ）Assembly

**Format（EDITOR_PERSONALITY カタログモード）:** 1件80–120語の統合ナラティブ。「読むべきか？」に答える decision-focused。批評的要点は地の文に織り込む（別建ての「なぜ重要か」等は作らない）。英語記事は**原題を併記**（検索性）。カテゴリは非自明な文脈を足すときだけ。独自・論争的な角度は末尾で前景化。**メイン記事の内容を繰り返さず、annex独自の角度を前景化。**

**Structure（flat catalog — STEP_07 gate で curator が「no section needed for annex」を選択。sub-section なし、36本を1つの `## カタログ` にまとめる。順序＝カタログの読み順）:**
037, 116, 195, 072, 036, 031, 084, 123, 007, 146, 200, 105, 069, 090, 050, 199, 152, 088, 004, 176, 094, 099, 023, 018, 211, 213, 128, 092, 003, 118, 186, 203, 022, 012, 096, 093

**Signals / overlap notes:**
- **Main-adjacent（overlap→tag, not drop）**: 037/116/195/072/036/031（実務ハーネス）は Theme 3「実行基盤」隣接（現場の個別手順・姿勢という別角度）、090/050/199（セキュリティ）は Theme 2 隣接（サンドボックス設計・取得リスクという独立した深掘り）、211/128 は Theme 1「数学成果」に隣接（AIの実力の輪郭・未公開モデルという独立した角度）。いずれも main を繰り返さず annex 固有の角度を前景化
- **昇格見送り（annex 据え置き）**: 211（綺麗なゴミ/AI境界マトリクス）・096（Jev正体Qwen）・094（Anthropic Messages API Rust移行）は gate で annex 据え置きが確定——main へ連結しない
- **原題併記が要る英語記事**: 004(machine-code programming), 084(Search for Agents), 088(PenGPT), 090(models communicate via inference servers), 186(Claude's fursona), 003(Harari×Suleyman) ほか英語タイトルは原題併記
- **構成の確定**: STEP_07 gate で curator が「no section needed」を選択したため、annex は sub-section なしの flat catalog（1つの `## カタログ`・36本）。STEP_05 の8分類は解消——singleton やセクション・タイトルの論点は発生しない

**Annex note:** 最終的なセクション構成（タイトル・再グルーピング）は STEP_08 assembly の編集判断。上記は curator 承認済みの並びで、gen_writer_prompts はこの順で section プロンプトを出す。

---

## Assembly Plan Status

- [x] Phase 1: Pattern library reviewed
- [x] Phase 2: Patterns selected and customized for all themes (7 main + annex)
- [x] Phase 3: Assembly strategies documented
- [x] ASSEMBLY PLAN APPROVED - Ready for STEP_08

> The agent leaves `ASSEMBLY PLAN APPROVED` **unchecked**; it is flipped to `[x]` only after the human approves through the `human-review-gate` skill (AskUserQuestion). The STEP_03b approval `[x] APPROVED - Ready for STEP_04 curation` above still stands and is unaffected.

**Pattern distribution:** Single-Focus ×1 (T1 Multi-Event variation) ・ Multi-Perspective ×6 (T2–T7). No Progressive-Sequence or Debate-Contrast — no main theme has a genuine dependency chain or two opposing camps this cycle (counter-positions like 065 build-first were routed to annex/omit, so no in-theme debate remains).

**Annex structure (resolved at STEP_07 gate):** curator は「no section needed for annex」を選択——annex は sub-section なしの flat catalog（1つの `## カタログ`・36本、`curated_annex_selected.md`）。STEP_05 の8分類は解消し、singleton／セクション・タイトルの論点は消えた。

**Approval Date:** （記入）
**Approver:** （記入）
