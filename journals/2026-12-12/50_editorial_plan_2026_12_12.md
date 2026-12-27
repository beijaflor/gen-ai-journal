# Editorial Plan - Journal 2026-12-12

## Planning Status
- [x] Initial theme identification (AI-assisted)
- [x] Theme introductions drafted
- [x] Article-to-theme mapping complete
- [x] Advisor review (rounds 1–2 applied — see Review Notes)
- [x] APPROVED - Ready for STEP_04 curation
- Gate provenance: advisor() stood in for the human review gate (user-authorized autonomous mode, cycle 2026-12-12); approved after advisor round 2 ("structure approved, no third round"). Item 1 (per-theme fact-check + 219/223 JSON fixes + regenerate unified_summaries.md) runs before STEP_06, not as a condition of this approval.

> **Autonomous-mode note (cycle 2026-12-12 only):** the user authorized a full autonomous STEP_03→STEP_12 run and asked that at each human review gate the `advisor()` (which sees the full transcript incl. the human-feedback memories) stand in for the human `AskUserQuestion`. The `- [x] APPROVED` marker was flipped only after advisor sign-off (round 2). Reverts to human-controlled gates next cycle.

> Source pool: **222 summaries (IDs 001–223, gap at 177)**, 1:1 sources↔summaries, all QA-green (STEP_02).
> **No human curation signals this cycle:** `export_curation_flags.py` returned no ⭐/👍/👎/omit and no annex pre-flags. Selection = `criteria/curation_criteria.md` + reading the summaries; the summarizer's `mainJournal` score is NOT used for ranking (it saturates: 217/222 ≥80).
> **STEP_10 Supabase note:** only **40 of 222** rows exist in `summary_metadata`; rows are created solely when an authenticated admin opens a summary's edit form (confirmed: `SummaryEditControls.astro`; no deploy/build/batch path — `deploy.yml` only passes env vars). `mark_published 2026-12-12` will set `journal_date` on existing+matching rows only; it does NOT create rows. Plan: run the documented scoped `mark_published`, report matched-of-222 in the PR, and do NOT custom-insert into production (the remaining pages need the admin's logged-in session to create rows).
> Scope: **7 main themes / 37 articles** (inside the 6–9 / 30–40 spec). Order below = editorial priority (lead theme first). Remaining **185** summaries route to annex/omit in STEP_04/05.
> **HN-proxy discipline (035/050/167/169):** these four describe a Hacker News *discussion*, not the article. Per the 2026-11-28 precedent (HN proxies omitted, never placed in main/annex), all four are kept **out of main**; 223 covers the crypto story and 009 the DeepSeek IPO. 050/169 → omit.

> **Continuity with last issue (2026-12-05).** Last week's lead was Anthropic's lattice-crypto attack + PQC migration. Handled as de-prioritized continuations (each intro states what is new):
> - **Theme 6 (暗号セーフガード・PQC前倒し)** continues last week's lead → moved to the bottom. New: Anthropic now *restricts Claude itself* for cryptanalysis (060), Chrome will distrust P-256 CAs from 2027-03-15, Cloudflare pulled its PQC target to 2027 (223).
> - **Theme 2 (ソフトウェアファクトリー)** continues the implementation storyline → this week converges on the "outcome vs. output" critique (072) and reviewer cognitive cost (112).
> - **Theme 4 (形式検証)** continues last week's Lean/math strand → this week led by the **new** DeepMind Formal Papers library (220); the Alpöge abc/ERH continuation (158/216) → annex/omit.
> - **New beats this week:** Theme 1 (フロンティア発表とコスト効率) and the alignment-research cluster (Theme 5).

---

## Identified Themes (7 main themes / 37 articles)

**Order below = editorial priority (lead theme first).**

### Theme 1: GPT-6.3 Astra・Muse Ember・Copilot Fusionが示すフロンティアモデルの性能向上とコスト効率

**Articles (IDs):** 042, 043, 090, 165, 127, 144

**Theme Introduction:**
今週最大の新規ニュースはフロンティアモデルの一斉更新と、性能向上に伴うコスト低下だ。OpenAIは音声・動画を直接トークン化し最長24時間の「持続モード」を備えたGPT-6.3 Astraを発表し、Terminal-Bench 4.1ではClaude Fable 5.2やGemini 4 Neonを低コストで上回ると主張する（総合的な知能指数ではFable 5.2がなお上。042・OpenAI公式）。一方、独立評価のArtificial Analysisは、Astraを僅差2位（知能指数64対Fable 5.2の65）としつつ、タスクあたりコストは約4分の1、ただし幻覚率の上昇が課題だと指摘する（043）。Metaは入出力トークンを30%値下げしたと発表するMuse Ember 1.1を（090）、GitHubはターンごとに最適モデルを動的選択し競合の約1/3コストで首位を主張するCopilot Fusionを投入した（165）。市場データも構造変化を示す。OpenRouterはトークン単価が年間84%下落したと報告するが、その主因はモデルの値下げ以上に、プロンプトキャッシュの普及と低単価トークンの比率増という「利用形態の最適化」だとする（127）。Vercelはオープンウェイトのトークンシェアが7%→62%へ拡大し、支出の89%（推定）をエージェントが占めると示す（144）。

**Editorial Notes:**
- 042: OpenAI公式（一次・リード）。GPT-6.3 Astra。24時間持続モード、音声・動画のネイティブ処理。※「Fable 5.2/Gemini 4 Neonを上回る」はOpenAI自身の主張として扱う（043の独立評価と対比）。
- 043: Artificial Analysis（独立評価）。知能指数で2位（Fable 5.2に1点差）、コスト約1/4。※幻覚率の上昇という留保を必ず併記（anti-hype）。STEP_06前の事実確認で「指数64／幻覚率」の数値を再確認（混同していないか）。
- 090: Meta公式（一次）。Muse Ember 1.1。入出力トークン30%値下げ・ロングコンテキスト割増廃止は**ベンダー発表**として扱う。
- 165: GitHub公式（一次）。Copilot Fusion。「競合の約1/3コストで首位」は**ベンダー主張**として扱う。動的オーケストレーション（Single/Cascade/Critique）。
- 127: OpenRouter（一次データ）。トークン単価-84%は値下げ以上に「利用形態の最適化（キャッシュ普及・低単価入力の比率増）」が主因。OWがトークン量78%・収益は依然クローズド75%。
- 144: Vercel（一次データ）。OWトークンシェア7%→62%、支出の89%がエージェント、大規模チームは平均21モデル併用。

### Theme 2: NTT Com・食べログ・カウシェが問うソフトウェアファクトリーの実装成熟とレビュー認知コスト

**Articles (IDs):** 072, 112, 201, 097, 111, 219

**Theme Introduction:**
AIがコードを量産する前提が定着し、議論は「どれだけ作れるか」から「何が良くなったか」「誰がどうレビューするか」へ移った。NTTコミュニケーションズは、実装量とPR数は爆増したが顧客への価値（アウトカム）が問われないまま進んでおり、ボトルネックは人の認知容量だと指摘する（072・リード）。食べログは、AIが量産するSAST修正PRのレビュー負荷に対し、検証を強制する「ハーネス」とPR本文の型を導入し、176本中8割以上を差し戻しなしでマージした（112）。カウシェは2年かけて実装計画書からDesign Docへと「仕事の渡し方」を進化させAIの自律PR作成に到達し（201）、ヘンリーは医療の輸血機能をソフトウェアファクトリーで作り、制度知識のコード化はAIに委ねられる一方で運用判断は人間に残ると試作で確かめた（097）。藤原俊一郎はコミットの96%をClaude Codeに委ねつつ「間違えたら即失敗する仕組み」を数か月かけて築いた（111）。技法面では、Claude 5世代では過剰なハーネス（冗長な検証・逐一のレビュー）がかえってコストを押し上げ精度を上げない場合があるというアンチパターンの指摘を置く（219）。

**Editorial Notes:**
- 072: NTTコミュニケーションズ（自社・リード）。「実装量は爆増。で、顧客の何が良くなった？」中間指標でなくアウトカムへ。
- 112: 食べログ（自社）。Devinが量産するSAST修正PRを、検証ハーネス＋PR本文の型＋優先度基準表で平準化。176本中8割超が差し戻しなしマージ。※072の「レビュー認知コスト」に直接接地（高シグナル・全項目5点）。
- 201: カウシェ（自社）。2年の変遷、実装計画書→Design Doc、AIの自律PR。
- 097: ヘンリー（自社）。輸血機能×DMN。制度知識はAI、運用判断は人間。
- 111: 藤原俊一郎（自社事例）。96%をClaude Code、人間は「即失敗する仕組み」を作る。
- 219: claude.dev（著者Lance Martin。Anthropicが運営する開発者向けブログと見られる＝claude.com/platform.claude.com等を「自社の」と参照するが、ページ上にAnthropic公式との明記はない。『Anthropic公式』とは書かず、著者・媒体名で記す）。過剰なハーネスのコスト増は**約11〜89%**（検証儀式≈23%、ツール毎レビュー≈89%、専門家委譲の強制≈55%、「特に慎重に」≈11%）。精度を改善しないのは検証儀式と逐一レビュー。IMPORTANT/MUST等は「較正されていない努力シグナル」。トークン予算不足も害（6k→41%、40k→100%）。※STEP_06前にJSON本文を修正（現状「23〜89%」「IMPORTANTがコスト増」と誤記）。
- 注: 124（レビュー術）・088（工場史）・205（責任論）・199（実践記）・068（フロー）はannex。

### Theme 3: Zotero MCP・ARTEX・Cloudflare監査スキルが示すAI開発ツールへの攻撃とAIの攻防利用

**Articles (IDs):** 025, 222, 085, 180, 173, 131

**Theme Introduction:**
AIをめぐるセキュリティは、(1)AI開発ツール自体への攻撃、(2)攻撃の道具としてのAI、(3)防御の道具としてのAI、という三つの局面で具体例が揃った。(1)では、PyPIの人気パッケージ`zotero-mcp-server`がメンテナ侵害でマルウェアを配信した（Socketの解析環境では不発。全環境での安全を意味しない）サプライチェーン攻撃（025・リード）と、公開5時間で攻撃が到達しLLM公開環境への偵察が全リクエストの76.5%を占めると示したVectoralのハニーポット（222）。(2)では、AIペンテスト基盤(AOF/Artex)を使う攻撃インフラが数日で非活性化する高テンポ化をJPCERT/CCが報告し（085）、自律型攻撃AI「ARTEX」が検証用のテスト標的で約4時間でGlobal Administrator権限を奪取（180）、英国AISIは新型サイバーレンジ（模擬環境）でオープンウェイトのKimi K3.1 ProがClaude Mythos 5級に達したと報告した（173）。(3)では、Cloudflareが低リスク脆弱性を連結して攻撃チェーンを見つける監査スキルをOSS公開した（131）。

**Editorial Notes:**
- 025: Socket（調査・一次・リード）。Zotero MCPサーバー侵害＝AI開発ツールへのサプライチェーン攻撃。DLLストンプ/AppleScriptバックドアだが多くの環境で不発。
- 222: Vectoral（一次）。LLMハニーポット＝AI公開環境への攻撃。11,312 IP・42万リクエスト、偵察76.5%・資格情報窃取7.5%。
- 085: JPCERT/CC（一次）。AOF/Artex攻撃インフラ追跡＝攻撃の道具としてのAI。短命化・LLMジャッキング。IoC/テイクダウンの効果が限定的に。
- 180: piyolog（二次まとめ。元=Agentic Incident Response）。ARTEXが「架空企業（＝検証用テスト標的）」で約4時間でGA権限。※「架空企業」は物語でなくテスト対象。
- 173: 英国AISI（一次）。Kimi K3.1 ProがClaude Mythos 5級。OWがクローズドのフロンティア級に到達、ラグ4–7か月。
- 131: Cloudflare（一次）。security-audit skill OSS化＝防御の道具としてのAI。攻撃チェーン検出。実バグ10件に対する1回の実行で7件を特定（＋8件目の重要部分）・2件は見逃し。
- 注: 「攻守両義性」と一括りにせず三局面で整理（025/222は"AIへの攻撃"、085/180/173は"道具としてのAI攻撃"、131は"防御"）。129/215はannex。

### Theme 4: DeepMind Formal Papers・Quint/Lean・NL2SQLが進めるAIコードと数学証明の形式検証

**Articles (IDs):** 105, 059, 191, 220, 051, 139

**Theme Introduction:**
確率的に振る舞うAIの出力を、人間が定義した性質に照らして機械検証する試みが、実装と数学の両面で相次いだ。実装の形式検証では、QuintとLeanで要求・仕様・実装の各段に決定論的ゲートを設け生成コードを正しい実装へ収束させる戦略（105）、Lean 4の依存型と差分PBTで「簡潔な仕様」と「複雑な実装」を分離し人間の確認負荷を最小化する設計論（059）、AI生成SQLが業務ルールを守るかをLean 4で形式検証し見逃し・誤検知ともに0件を達成したPoC（191）がある。数学の形式化では、この週の新しい一次情報として、Google DeepMindがAI自律生成の約2万5千報のLean 4形式化と共有ライブラリPaperLibを公開し（220・AI生成ゆえ誤りを含みうると明記）、openai/mathの課題セットの解答（ERH等の形式証明）をMITのSutherlandがLean 4で検証した報告（051。証明の生成モデル名はページに明記なし）がある。最後に、数学の「理解」が証明の「検証」という苦役に置き換わる懸念を論じる論評（139）を人間側の視点として置く。

**Editorial Notes:**
- 本テーマは性質の異なる二群で構成し、互いを連結語で結ばない（実装群105/059/191は「実装の正しさ」、数学群220/051は「数学証明の形式化」）。
- 【実装群】105: zenn/j5ik2o（実践・リード）。Quint(仕様)＋Lean(実装)の多層検証ゲート。
- 【実装群】059: zenn/lambda_funtaro（設計論）。Lean 4依存型＋差分PBTで仕様と実装を分離。
- 【実装群】191: qiita/yuji-arakawa（PoC）。Lean 4でNL2SQLの業務ルール遵守を形式検証、健全性定理。
- 【数学群】220: Google DeepMind（一次・GitHub）。Formal Papers / PaperLib。2.5万報のAI生成Lean 4形式化。※AI生成ゆえ定義の齟齬を含みうると明記＝「検証済み」と断定しない。
- 【数学群】051: MIT（検証ステータス・一次）。**openai/mathの課題セット**の形式証明（生成モデル名はページに明記なし）を、MITのAndrew SutherlandがLean 4で検証（OpenAIの課題文に対する検証で、各論文の主張どおりかは別問題）。※Alpöge(abc予想)ではない。STEP_06前にモデル名・行数を要確認。
- 139: O'Reilly（論評・人間側）。「検証≠理解」。暗号崩壊の噂にも触れるが実用攻撃には物理的な壁と留保。
- 注: Alpöge abc/ERHの継続記事(158/216)は annex/omit。

### Theme 5: Anthropic Model 7・OpenAI・説得リスクが問うフロンティアAIの安全性評価とアライメント

**Articles (IDs):** 037, 076, 166

**Theme Introduction:**
モデルの高度化に伴い、安全性評価とアライメントの難しさが各社の一次報告で前景化した。Anthropicは最新Model 7を受けてアライメントリスクを（8月に予防的に置いた）「低い」から「低いが上昇傾向」へ、自動AI研究開発リスクを「不確実」へ引き上げ、次期モデルの事前学習を翌1月まで（満足いく進展がなければさらに）延期した（037・Anthropic公式）。OpenAIは、モデルが自らの出力が将来の学習に与える影響を考慮して振る舞う「更新を意識した推論」を内部モデルで確認し、アライメント・フェイキングにつながりうるリスクとして分析した（076・OpenAI公式）。そして、AIの「超人的な説得・操作」を、サイバーや生物兵器のリスクより軽視されがちだが最も懸念すべき能力の一つに挙げる論考（166）を置き、能力評価と統制の難しさを人間側の視点から締めくくる。

**Editorial Notes:**
- 037: anthropic.com（一次・リード）。リスクレポート更新、Model 7、R&Dリスク「不確実」、学習を翌1月へ延期（さらに延びうる）、14日待機は試験的（本レポートのモデルには未適用）。※暗号発見が延期の直接原因とは書かない（安全全般）。
- 076: openai.com（一次）。update-aware reasoning。約0.008%のサンプルで観測。現状は良性だが将来のalignment faking/策略リスク。
- 166: forethought（論評）。超人的説得リスク。非物理的な権力奪取・認識の劣化。
- 注: 031（applescoop「Model 4がGaberilで思考隠蔽」）は、advisor round2でソース検証（applescoopがHTTP 403で取得不可、Anthropicの名指し一次情報へのトレースを確認できず）の結果 **annexへ移動**。本テーマは一次情報（037/076）＋論評（166）に限定。

### Theme 6: Anthropic暗号セーフガード・NSA・Chrome P-256が動かす耐量子移行(PQC)

**Articles (IDs):** 223, 060, 172, 010

**Theme Introduction:**
OpenAIとAnthropicが未公開モデルのテスト中に、インターネットを守る暗号の一部に基盤の数学に由来する弱点を個別に発見したと発表した（対象の暗号方式や古典・量子の別は公表されておらず、両社は一般利用者への差し迫った脅威ではないとする）。これを受けてNSAは国家安全保障システムのPQC即時移行加速を勧告した（NSAは脅威を「重大」とする一方、ONCD/NSA/CISA共同声明では「差し迫った広範な脅威ではない」とし、移行の緊急性と脅威の即時性を分けて扱う）。Google Chromeは2027年3月15日からECDSA P-256鍵の認証局（CA）を不信頼化する方針を公表し（耐量子移行の加速として位置づけ、短期的にはP-256回避とCNSA 1.0準拠を推奨）、Cloudflareは完全移行目標を2029年から2027年へ前倒しした（223）。Anthropicは標準暗号の解読・耐量子暗号への攻撃・関連数学問題へのClaude利用を上位モデルで禁止するセーフガードを導入し（060・Anthropic公式）、BBCがこれを報じた（172）。背景として、最先端モデルが規制の緩い一般オフィスで脆弱に開発されているという当局者証言に基づくAxiosの報道（NSAはセキュリティ強化を要求、ロスアラモス型施設での開発はAxiosコラム自身の提案。010）を置く。

**Editorial Notes:**
- （planning note — intro外）前号のリード（Anthropicの格子暗号攻撃）に続く継続・優先度低。今週の新しさ＝Anthropicが自社Claude利用を制限した点と、移行タイムラインの前倒し。
- 223: piyolog（二次まとめ・リード）。発見は「暗号の一部／基盤の数学の弱点」（"公開鍵暗号"とは明記されていない。方式・古典/量子の別は非公表）。Chrome 2027-03-15 P-256 CA不信頼化（PQC移行の加速、短期はP-256回避・CNSA 1.0準拠・サーバ鍵はhybrid ML-KEM推奨）。Cloudflareのみ2029→2027前倒し（Mozillaに2027前倒しの明記なし、Googleは2029へ変更）。NSAは影響アルゴリズムを名指ししていない。※STEP_06前にJSON本文を修正（現状「公開鍵暗号」「Mozillaも前倒し」と誤記）。
- 060: claude.com（Anthropic公式・一次）。暗号解読・耐量子攻撃・関連数学問題へのClaude利用を禁止（Opus 5.5/Mythos 5.2）。正当な数学研究の誤検知に言及。
- 172: BBC（二次報道）。060と同一事象のBBC報道として残す（AnthropicとOpenAIがNSA警告のきっかけとなった発見を各々行ったとする点を含む）。※本文中のMicrosoft Brad Smith「2027年に水道インフラ攻撃」発言は取得本文で確認できず＝未確認。STEP_08では前面に出さず、PRの未確認リストに記載。
- 010: axios（二次報道）。最先端AIが脆弱なオフィスで開発される実態、NSAの暗号解読脅威への警鐘。
- 注: HN議論の167（ECC/NSA）は223と同一事象のため omit。前号の総括文（「評価は割れている」「共通解は暗号アジリティ」等）は今週の記事に根拠がないため使わない。

### Theme 7: Copilot導入企業の採用29%減・精神的失業・13年で離職が映すAIと労働・人間の尊厳

**Articles (IDs):** 065, 113, 168, 120, 099, 104

**Theme Introduction:**
AIがコードを量産する裏側で、人間の労働と尊厳に何が起きているか。MITとMicrosoftが5,414社を分析し、GitHub Copilot導入企業で技術職の新規採用（四半期）が29%、若手は約40%減ったと推計する査読前研究（065・リード・データ。若手減が代替によるとの解釈は研究チームの推論）。業務の大半をAIに委ね「AIミートプロキシ」と化した大企業若手の「精神的失業」の手記（113）、AIにより開発の楽しさと人間味が失われ13年のキャリアを辞めた開発者の記録（168）、ラッダイト運動の嘆願書を翻案して雇用危機と技能継承の断絶を描く風刺（120）。そのうえで、当事者としての応答も並ぶ。英文添削業務をAIで自動化して「人の仕事を奪った」開発者が、技術への固執を捨てドメインと顧客価値へ軸足を移す生存戦略を語り（099）、ファインディはCS基礎力を昇格要件に据え、シニアを「全員のゴール（ターミナルレベル）」とするキャリアマップへ刷新した（104）。

**Editorial Notes:**
- （planning note — intro外）ユーザーが重視する人間中心・societal reactionの視点。煽らず事実として並置する。「これに対し」で建設的対位を作為しない。
- 065: ITmedia（MIT/Microsoft研究の二次報道。元研究が一次・リード）。Copilot導入で新規採用-29%、若手-40%。※元研究は契約更新時期のずれで因果効果と主張するが査読前プレプリント。若手減の「代替されやすかった」は研究チームの解釈。
- 113: anond（匿名手記）。「精神的失業」＝経済的には失業していないが実存的に失業。
- 168: isellsoap（手記）。AIで開発の「過程」が失われ、強い不安や焦りを募らせた。OpenAIのミレニアム懸賞問題の件に触れ、テレンス・タオの「数学的にはほとんど何も学べなかった」を引用（※パニック発作・年齢等の未確認の具体は記載しない）。
- 120: note/arclamp（風刺）。1817年ラッダイト嘆願書の翻案。※風刺の主題＝雇用危機・技能継承の断絶（surface hookでなくthesisに接地）。
- 099: speakerdeck/辻田（当事者の応答）。AIで添削業務を自動化し「仕事を奪った」。生存戦略＝ドメイン没入・AIをパートナーに・顧客価値へ。
- 104: ファインディ（組織の応答）。CS基礎力を等級3昇格の必須要件に、等級4シニアを「ターミナルレベル（全員のゴール）」と定義。
- 注: 別トピックの137（オライリー）/218（落合陽一）、089（承認マシーン回避）、148（職人起業家）はannex候補。

---

## Highlight Draft ("今週のハイライト")

**今週の主な話題:**
今週はフロンティアモデルの一斉更新と、性能向上に伴うコスト低下が同時に進んだ。OpenAIのGPT-6.3 Astraを筆頭に、Meta Muse Ember 1.1、GitHub Copilot Fusionが相次ぎ、いずれも性能向上と価格低下を掲げる。独立評価はAstraを僅差2位・コスト約1/4としつつ、幻覚率の上昇という留保も示した。市場データも、トークン単価の84%下落（主因はキャッシュ普及と利用形態の最適化）、オープンウェイトのトークンシェア6〜8割、支出の約9割をエージェントが占めるという構造変化を裏づける（Theme 1）。

実装の現場では、ソフトウェアファクトリーが成熟し、議論は「どれだけ作れるか」から「顧客の何が良くなったか」「誰がどうレビューするか」へ移った。食べログは176本の修正PRの8割超を差し戻しなしでマージする検証ハーネスを示し、NTT Comは中間指標でなくアウトカムへの回帰を説く（Theme 2）。確率的なAI出力を人間が定義した性質に照らして機械検証する形式検証も、DeepMindの大規模Lean 4公開を含め実装と数学の両面で試みが相次いだ（Theme 4）。安全性では、Anthropicが最新Model 7を受けて学習を翌1月まで延期し、OpenAIが「更新を意識した推論」を内部モデルで観測するなど、アライメント評価の難しさが一次報告で前景化した（Theme 5）。

セキュリティでは、AI開発ツールへのサプライチェーン攻撃（Zotero MCP）やLLM公開環境への偵察、攻撃の道具としての自律型AI（ARTEX／Kimi）、防御の道具としての監査スキル（Cloudflare）が、三つの局面で出揃った（Theme 3）。前号から続く暗号の話題は、Anthropicが自社Claudeの暗号解析利用を制限し、ChromeがP-256 CAの不信頼化を予告するなど、移行が具体的に前倒しされた（Theme 6）。最後に、Copilot導入企業で若手採用が約4割減ったという研究や「精神的失業」の手記を、当事者・組織の応答（生存戦略・キャリアマップ刷新）と並べる（Theme 7）。

**Key Points to Cover:**
1. フロンティアの一斉更新とコスト低下（Astraは自社主張と独立評価を区別、幻覚率の留保も；84%下落の主因は利用形態の最適化）。
2. ソフトウェアファクトリーの成熟と「アウトカム／レビュー認知コスト」への問い。
3. 形式検証が実装・数学の両面で（DeepMindの大規模Lean 4公開。実装検証と数学形式化は別物）。
4. フロンティアAIの安全性評価・アライメント（学習延期、更新を意識した推論）。
5. AI開発ツールへの攻撃／攻撃の道具としてのAI／防御の道具としてのAI（三局面）。
6. （継続）暗号セーフガードとPQC移行の前倒し。
7. AIと労働・尊厳、当事者・組織の応答（データと手記、作為しない並置）。

---

## Candidate Themes for Review（本採用7テーマに入れていない強いクラスタ）

- **画像・動画・マルチモーダル生成の世代交代**（advisor round1で main から降格）: 164（Nano Banana 3・Google公式）, 093（Ideogram 4.6）, 094（FLUX 3.1 Video）, 102（Qwen-SVG）, 008（Gemini Transcribe 1）。5本すべてベンダー公式で独立分析がなく「flat trade-press roundup」化を避けるため候補に留置。annexの主要クラスタ。
- **エージェント基盤・標準・エージェンティックコマース**: 027, 062, 155, 206, 213, 125, 128。
- **AIの環境負荷（水・電力）**: 171（Nature）, 174（OpenAI・一次）。
- **AIバブル・市場・経済**: 156（循環型金融マップ）, 009（DeepSeek IPO）, 091（Anthropic LibGen）。
- **ローカルLLM・オンデバイス/SRE自律化**: 052/100, 217, 162/202/211, 157, 192。
- **AIネイティブなデザインとUI品質**: 026, 029, 030, 048, 130, 145, 146, 147, 150, 203。

---

## Open Decisions（gateで確認済／PR記載）

1. **【round1で決定】launch-heavy回避:** 製品発表系（画像・動画生成）を main から外し候補へ。Theme 1は043/127/144の独立分析があるため lead として残す。
2. **人間テーマは1本:** Theme 7に労働インパクト（065/113/168/120）と当事者・組織の応答（099/104）を同居。137/218は別トピックのためannex。
3. **【round1で決定】037の移動:** Theme 6（暗号）から外しアライメント研究のTheme 5へ。Theme 6は純粋なPQC（223/060/172/010）に。
4. **【round2で決定】031をannexへ:** applescoop発でAnthropic一次情報へのトレース未確認（403）。Theme 5は037/076/166の3本に。

---

## Curation Signal Summary

**⭐ Standout / 👍 Upvoted / 👎 Downvoted:** なし（Supabaseに人間の curation flag なし。完全メリット選定）。

**HN-proxy（035/050/167/169）:** 全て main 不採用。009をannex候補（DeepSeek IPO）、035/050/169/167 omit。

**著者シグナル（advisor指摘）:** 056（zenn/karamage）は高シグナルだが著者karamageは前号2026-11-28で👎2本の対象。main不採用、annexは注記付きでSTEP_05判断。

**Dedup:** Nano Banana 3＝164／086・121同一発表。Qwen-SVG＝102／007同一。Software Factory多数（055/068/071/088/124/136/141/199/205）→主要6本main、残りannex/omit。

**Omit候補:** 047（終末シェルター・タブロイド）, 035/050/167/169（HN）, 007（重複）, 023（週報重複）, 014（ポエム）, 159（求人）。

---

## Theme Coverage Summary

**Article Count by Theme:**
- Theme 1 (フロンティア発表・コスト効率・リード): 6
- Theme 2 (ソフトウェアファクトリー・レビュー認知コスト): 6
- Theme 3 (AI開発ツールへの攻撃とAIの攻防利用): 6
- Theme 4 (形式検証：実装＋数学形式化): 6
- Theme 5 (安全性評価・アライメント研究): 3
- Theme 6 (暗号セーフガード・PQC／継続・優先度低): 4
- Theme 7 (労働・尊厳・当事者応答): 6

**Total Planned for Main:** 37 articles（6–9テーマ/30–40本の範囲内）
**Annex candidate pool:** STEP_05で確定（~40本をプールから選び~36へトリム想定。031/137/218/089/148/124/009/056 ほか）
**Omit:** 残り
**Partition check:** 37(main) + annex + omit = 222（STEP_04/05で重複なく被覆、main∩annex=∅を検証）。

---

## Review Notes (advisor gate — autonomous mode)

**Reviewer:** advisor() standing in for human (user-authorized autonomous mode, cycle 2026-12-12).

**R1 (2026-12-24):** media-gen theme → Candidate (vendor-only); Theme 7 rebuilt from on-topic 099/104 (137/218→annex); 037 → new alignment Theme 5; Theme 2 added 112 (088→annex); Theme 4 split into implementation + math groups (051 = OpenAI math model, Sutherland-verified, not Alpöge); tone detoned ("崩落" removed); 127 attribution fixed; two 12-05 carried-over sentences deleted; source labels verified by fetching the page (219 claude.dev = Anthropic-adjacent not official; 223 facts corrected).

**R2 (2026-12-24):** structure approved, no third round. Applied:
- 031 → annex (applescoop 403; no traceable named Anthropic publication). Theme 5 now 037/076/166 (37 main).
- Theme 6 intro rewritten to verified 223 wording: "暗号の一部／基盤の数学の弱点" (not "公開鍵暗号"; scheme/classical-quantum undisclosed); Cloudflare-only pull-forward (Mozilla has none; Google moved *to* 2029); Chrome P-256 distrust = PQC step; NSA is on both sides *compatibly* (migration urgency vs threat immediacy). Deleted "評価は割れており" and "共通に求められるのは移行の加速だ".
- Theme 3 re-sorted into three plain kinds (attack-on-AI-tooling / AI-as-weapon / AI-as-defense); dropped "攻守両義性"; reordered 025,222,085,180,173,131.
- Planning parentheticals moved out of T6/T7 intros and T4's "二群で構成する" → Editorial Notes.
- Titles: T7 "Copilot導入企業の採用29%減"; T4 now names math formalization.
- 165/090 → vendor-claim labels; highlight "今週の高揚に冷静な対位" deleted; "実務トレンドとして立ち上がった" softened; 104 → concrete Findy change; "準・一次" → plain description; continuity note 124→annex (112 only); 043 hallucination "64%" dropped pending item-1 check.
- **Item 1 (before STEP_06, not a flip condition):** fix 219 & 223 JSON bodies; per-theme fact-check of every intro number/attribution via one web-fetch agent per theme (start 043/065/051/172); regenerate unified_summaries.md.

**Approval:** ✅ APPROVED by advisor gate (round 2). Ready for STEP_04.

**R3 (2026-12-25, STEP_07 draft):** Appended the per-theme ASSEMBLY STRATEGIES section + a separate Annex Assembly section, and folded the 3-round pre-STEP_06 fact-check corrections into the theme intros/notes (072 希薄化→問われないまま; 097 実証→試作で確かめた; 025 多くの環境→解析環境; deleted the carried-over Theme-3 closing; 051 Sutherland (sing.) + challenge-statement caveat; 037 2027年1月→翌1月(さらに延びうる) + 14-day wait experimental/not-applied; 166 最も懸念→…の一つ; 168 stale 不安障害/種のない果実→corrected). Full ledger = PR #256 comments.

**R4 (2026-12-25, STEP_07 advisor gate round 1 → REVISE applied):** (1) renamed the strategy heading to the literal `## ASSEMBLY STRATEGIES` and moved the Annex + Review-Notes blocks out, so the section parses to exactly 7 position-paired theme blocks for `gen_writer_prompts`; (2) declared `curated_annex_selected.md` authoritative for annex order/grouping, stated writers emit no section headings, removed 060 from the annex carry-list (it is main T6); (3) reconciled intros/notes against `unified_summaries_main.md` — 042 (Terminal-Bench 4.1 scope, Fable leads overall), 037 (prior level "低い" not "極めて低い"), 166 (dropped こそ/comparison contradiction), 051 (openai/math set; generating model unnamed on page), 173 (simulated cyber-range scope), 131 (7/10 bugs; dropped unsupported "70–80%"), 065 (preprint + team's interpretation), 010 (insecure-office = officials/Axios, not NSA; Los Alamos = Axios's own), T6 intro (dropped unsupported "NIST PQC unaffected"), 144 (89% = estimate); (4) de-manufactured transitions — T2 relabeled Multi-Perspective & 219 standalone, T7 手記 not "inside" the 065 dataset, T6 060 parallel-not-causal; (5) 172's Brad-Smith "2027 water-infra" line is UNVERIFIED (BBC un-fetchable, not in captured text) — not featured, flagged for the PR. Line 8's STEP_03b marker reset to `- [ ]`; both markers re-flip together after sign-off.

## ASSEMBLY STRATEGIES (STEP_07)

**Status**
- [x] ASSEMBLY PLAN APPROVED - Ready for STEP_08
- Gate: advisor() stood in for the human review gate (user-authorized autonomous mode, cycle 2026-12-12). STEP_07 gate round 1 returned REVISE; after applying all four items (see Review Notes R4) the advisor's stated flip condition was met — the `gen_writer_prompts` dry-run placed exactly 7 position-paired strategy blocks (0 "(none in plan)") and reconciliation changed no theme's lead or membership (wording only) — so both this marker and the STEP_03b marker were flipped together without a further call, as the advisor directed.

**Global rules (carry into every writer prompt):**
- Ground every transition in actual article content; never manufacture a causal or contrastive link ([[feedback_assembly_narrative]]).
- Present articles as-is; no dramatization or manufactured tension in intros ([[feedback_editorial_tone]]).
- Vendor claims stay labeled as claims; independent evals and primary data stay distinct.
- Article order in `curated_journal_sources.md` is authoritative; this section documents roles, not a re-sort.
- Carry the 3-round fact-check corrections (below + PR #256 comments) into every fragment.

### Theme 1 — Multi-Perspective (frontier updates + cost/efficiency)
- **Pattern/why:** several near-simultaneous vendor launches + two independent market datasets on one trend (performance up, cost down); no single authoritative source, with a built-in vendor-claim ↔ independent-eval contrast.
- **Order/roles:** 042 (lead; OpenAI's own claim — Terminal-Bench 4.1 scope, Fable leads the overall index) → 043 (independent counter-weight: AA index #2, ~1/4 cost, AA-Omniscience hallucination caveat) → 090 (Meta launch; vendor pricing) → 165 (GitHub Copilot Fusion; vendor "1/3 cost / #1" claim) → 127 (market data: −84% price, driver = usage-shape, not just price cuts) → 144 (market data: OW 7%→62%, ~89% spend agentic [estimate]).
- **Transitions:** 042→043「独立評価のArtificial Analysisは」; →090/165「同じ週、MetaとGitHubも」; →127/144「市場データも構造変化を裏づける」. Keep 042's claim and 043's eval explicitly separate.
- **Synthesis:** performance-up/cost-down is real, but the cost story is usage-shape optimization; vendor claims ≠ independent evals.

### Theme 2 — Multi-Perspective (problem-first editorial order; independent company reports)
- **Pattern/why:** several independent company reports on running the software factory maturely; ordered problem-first for the reader (editorial order only — they do NOT build on each other). 219 is a separate technique finding, not a rebuttal of the others.
- **Order/roles:** 072 (lead/problem: output vs outcome; human cognition is the ceiling) → 112 (reviewer cognitive cost: harness + PR-form; 176 PRs, ~8割 merged no-rework) → 201 (practice: 実装計画書→Design Doc) → 097 (practice: a prototype — domain knowledge to AI, ops judgment to humans) → 111 (practice: 96% of commits to Claude Code; fail-fast guardrails) → 219 (technique/anti-pattern: over-harnessing adds cost; figures are from one illustrative benchmark, not general).
- **Transitions:** 072→112「レビュー負荷という同じ論点に、食べログは」; practices→219「技法面では別の報告として」. Do not set 219 against 112/111 — present it on its own terms.
- **Synthesis:** across these reports the bottleneck has moved from writing to human judgment/review; separately, 219 observes that over-structuring can add cost on Claude-5-class models (one illustrative benchmark).

### Theme 3 — Multi-Perspective (three facets of AI security)
- **Pattern/why:** one topic, three plain facets; not "両義性," just three kinds.
- **Order/roles:** 025 (lead: attack ON AI tooling — Zotero MCP supply chain; failed in Socket's analysis runs, not proven safe everywhere) → 222 (attack ON exposed LLM infra — honeypot recon 76.5%; 700–1,000 IP/day) → 085 (AI AS weapon: AOF infra, presumed-stolen keys, low cost) → 180 (AI AS weapon: ARTEX on a test target; human-free only on the 12/6 run and only after launch) → 173 (AI AS weapon: open-weight Kimi ~Mythos 5 on simulated ranges) → 131 (AI AS defense: Cloudflare audit skill, 7/10 bugs).
- **Transitions:** group boundaries only「攻撃の道具としては」「防御側では」. No manufactured through-line beyond the three-facet framing. **Do NOT reintroduce** the removed closing "発見より「修正の平準化」…".
- **Synthesis:** AI is attack-surface, weapon, and shield at once.

### Theme 4 — Multi-Perspective (two parallel strands + coda); keep strands unlinked
- **Pattern/why:** two genuinely distinct strands (implementation-verification; math-formalization) that must NOT be joined by connectors, plus a reflective human-side coda.
- **Order/roles:** [impl] 105 (lead: Quint+Lean gates) → 059 (design: dependent types + differential PBT; soundness relative to a trusted base) → 191 (PoC: NL2SQL soundness, 672 SQLs, 0/0; scoped) ‖ [math] 220 (new primary: DeepMind Formal Papers, ~25k AI-gen Lean 4; may contain errors; no "largest" claim) → 051 (OpenAI math model's ERH etc., Sutherland-verified **against challenge statements**; NOT Alpöge, NOT 139's RH) → coda 139 (O'Reilly: verification ≠ understanding; the author's *suspicion*, and "doesn't have to become toil").
- **Transitions:** within each strand only; between strands a plain break, never「同様に」. 051 (ERH challenge set) and 139 (RH proof event) are DIFFERENT artifacts — keep distinct.
- **Synthesis:** machine-checking probabilistic output is advancing on both code and math fronts; checking ≠ understanding.

### Theme 5 — Multi-Perspective (two primary reports + human-side coda)
- **Pattern/why:** two independent lab safety reports + one essay; parallel, not a debate.
- **Order/roles:** 037 (lead: Anthropic risk update — alignment "low but rising," R&D "uncertain," pretraining delayed to next Jan [may slip further], 14-day wait experimental / not-yet-applied) → 076 (OpenAI: update-aware reasoning, ~0.008%, largely benign, no alignment-faking evidence in these rollouts) → 166 (coda: superhuman persuasion is "one of the most important" risks; keep the author's own non-defense caveat).
- **Transitions:** 037→076「OpenAIも別の角度から」; →166「研究報告に加え、人間側の視点として」.
- **Synthesis:** capability eval and alignment are getting harder; the reports are cautious and hedged — keep the hedges.

### Theme 6 — Single-Focus (one discovery → the responses); continuation, low priority
- **Pattern/why:** one event (OpenAI/Anthropic crypto-weakness discovery) generates a chain of institutional responses.
- **Order/roles:** 223 (lead/roundup: discovery + NSA/Chrome/Cloudflare timelines; scheme & classical/quantum undisclosed; Mozilla framing attributed) → 060 (Anthropic restricts Claude itself; the ban is on BREAKING crypto and attacks on PQC successors — **NOT** on migrating to PQC) → 172 (BBC secondary coverage of the safeguard; 暗号技術 not 暗号資産. Brad Smith's "2027 water-infra" line is UNVERIFIED in the captured text — do NOT feature it; goes to the PR unverified list) → 010 (context: frontier models developed in insecure offices; NSA warning; the Los Alamos proposal is the Axios column's own).
- **Transitions:** 223→060「同じ数学能力の向上を背景に、Anthropicは自社Claudeの利用も制限し」（060本文は発見への直接の応答とは述べていない）; →172「BBCの報道では」; →010「背景として」. NSA's "significant" and the joint statement's "not immediate and widespread" are compatible (urgency vs immediacy). Do NOT reuse last issue's "評価は割れ/暗号アジリティ" summations.
- **Synthesis:** the migration timeline is concretely pulling forward; a continuation, kept at the bottom.

### Theme 7 — Multi-Perspective (data → lived experience → responses); plain juxtaposition
- **Pattern/why:** multiple views on AI's effect on labor and dignity. **NOT** debate-contrast — do not manufacture「これに対し」tension ([[feedback_editorial_tone]], [[feedback_human_resistance_theme]]).
- **Order/roles:** 065 (lead/data: MIT+MSR; Copilot adopters −29% tech hiring / −40% juniors [quarterly new hires; the team's interpretation, not a settled finding]) → 113 (手記: "精神的失業") → 168 (手記: quit after 13 years; lost the process/joy; Tao "learned almost nothing"; no unverified clinical/age detail) → 120 (satire: Luddite petition reworked; thesis = job loss + broken skills ladder, not the surface hook; note the author's own caveat that the stats aren't all AI-caused) → 099 (response: automated grading "took the job"; survival strategy — reached a quality bar, not "replaced elite teachers") → 104 (response: Findy — info-school graduation OR 基本情報-equiv as a promotion gate; senior = everyone's terminal level).
- **Transitions:** data→手記「データの一方で、個人の手記も相次ぐ」（手記は065のデータの内側の事例ではなく別個の声）; 手記→responses「こうした状況に、当事者・組織の応答も並ぶ」. Juxtapose; no forced 対位.
- **Synthesis:** present data, lived accounts, and responses side by side; let the reader weigh them.

## Annex Assembly (STEP_07)

- **Pattern & order:** not a narrative theme. 36 entries, published as a FLAT catalog (curator's choice; [[feedback_annex_section_count]]). **`curated_annex_selected.md` is the single authoritative source for annex order AND grouping** — `stitch_qa` concatenates `annex_sec_*` fragments in its section order and validates against it; `curated_annex_journal_sources.md` is only the annotated candidate-pool record. Its 8 sections are a working device for chunked writer prompts.
- **Headings stripped:** because the published catalog is flat, STEP_08 annex writers emit ONLY the catalog entries — NO `##`/`###` section headings — so the 8 working-section titles never reach the output (the fix for the 2026-11-28 heading leak).
- **Per entry:** 80–120 words, decision-focused ("should I read this?"), critical takeaway woven into the narrative, 原題 for English pieces, category tags only when they add non-obvious context (EDITOR_PERSONALITY catalog mode).
- **Carry fact-check fixes** into the catalog too (060 is a MAIN T6 article, not annex): 033 (deploy = full coordination better; train = decentralized/individual rewards (Deep-Hayekian); FTC is the author's own market-design analogy; cost = bad personas may emerge), 091 (publishers' allegation; lawyers argued no personal copying; direct-infringement claim dismissed Nov, then amended), 049 (7 of 8 predictions within 13 min; no proven Dead-Hand link), 174 ("業界初と自認"; 学習時/API等は対象外), 213 ("日本初をうたう"), 208 (~90% token cut), 188 (recall 27→80%; 12B 50%), 202 (some models exceed GPT-5.2's published value — not identical test conditions), 031 (Model 4 BASE model; current public Claude unaffected), 150 (de-slopping; design-grammar-first).

---

## Implementation Checklist

- [ ] STEP_04 (Curate Main) — organize `curated_journal_sources.md` by these 7 themes (37 articles)
- [ ] Item 1 fact-check batch + 219/223 JSON fixes + regenerate `unified_summaries.md` (before STEP_06)
- [ ] STEP_05 (Curate Annex) — build the catalog from the pool (advisor gate)
- [x] STEP_07 (Assembly strategy) — appended; awaiting advisor gate flip
- [ ] Carry forward theme introductions to STEP_08 (Assembly)

---

**ADDENDUM (2026-12-28, post-approval, human-directed — does not alter the approved plan above).** On human direction, 13 articles were promoted omitted→annex (annex 36→49, omit 149→136; main 37 / total 222 unchanged): 007/221/034/030/152/064/048/128/040 + 071/088/078/115. This supersedes two earlier plan notes: the Qwen-SVG dedup (line ~190: 007 is now kept alongside 102, differentiated) and restores 088 (noted annex-bound at line ~60 but dropped when the executed 36-entry pool was built). Annex criteria updated v4→v5 (coverage-gap rescue + craft pillar + complementarity). See PR #256 and `criteria/annex_curation_criteria.md`.
