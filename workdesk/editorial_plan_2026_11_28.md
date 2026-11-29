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
