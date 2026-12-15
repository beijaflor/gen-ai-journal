# Editorial Plan - Journal 2026-12-05

## Planning Status
- [x] Initial theme identification (AI-assisted)
- [x] Theme introductions drafted
- [x] Article-to-theme mapping complete
- [x] Human review and refinement
- [x] APPROVED - Ready for STEP_04 curation

> Source pool: **252 summaries (IDs 001–252, no gaps)**, 1:1 sources↔summaries, all QA-green.
> Scores not used for selection: the summarizer's `mainJournal` score saturates (248/252 ≥80). Selection is editorial (criteria/curation_criteria.md); the summarizer score is only a weak secondary input.
> Human curation signals this cycle (from direct Supabase review of `journal_date IS NULL` rows, URL-matched to this cycle): ⭐ なし ／ 👍 なし ／ 👎 **080, 111, 118** ／ omit なし ／ annex_flag **16件**: 002,006,022,060,084,096,097,108,117,122,156,160,163,199,219,232.
> Draft scope: **6 main themes / 35 articles** (inside the 6–9 / 30–40 spec). Order below = editorial priority (lead theme first). Remaining **217** summaries route to annex/omit in STEP_04/05. Annex candidate pool (**46**, flat catalog) and omit (**171**) are detailed in `workdesk/curation_preview_annex_2026-12-05.md`.
> Signal discipline: 👎 080/111/118 are NOT used as leads or theme-drivers (negative signal, not exclusion).
> **⚠️ annex_flag handling changed this cycle (deliberate — please review):** Per the corrected rule *"annex_flag is an annex recommendation, never a veto on main selection"*, main was decided on merits first. **122 (ソフトウェアファクトリーのセカンドシステム症候群), an annex-flagged article, is promoted to MAIN (Theme 2)** as the data-backed contrarian counterpoint. The other annex-flagged articles (006/022/108/156/199 etc.) stay in annex on their own merits (think-piece / niche / dedup), not because of the flag. The tooling that caused the old de-facto veto (`export_curation_flags.py` filtering annex-flagged rows out of `curation_flags.md`) is fixed on a separate, unpushed branch `fix/annex-flag-not-main-veto` — NOT part of this journal's PR; awaiting approval to push.

> **Continuity with last issue (2026-11-28).**
> - **New beats this week:** Theme 1 (Anthropic格子暗号・耐量子移行) and Theme 4 (フロンティア開発の減速・ガバナンス) — large new external news absent from last issue.
> - **Continuations (de-prioritized; each intro states what is new):** Theme 2 (AI駆動開発の組織実装・ハーネス) continues the implementation storyline; Theme 3 (形式検証) ≒ last issue's 上流/形式テーマ, this week narrowed to Lean4/Quint/TLA+ code verification; Theme 5 (サプライチェーン) ≒ last issue's AIセキュリティ, led this week by the new GGUF-RAT case and the Cairn continuation (190); Theme 6 (人間の価値・AI懐疑) continues last issue's 人間の尊厳 strand with fresh anchors.

---

## Identified Themes (6 main themes / 35 articles)

**Reminder: titles are concrete, specific, factual — named anchors + single verb + substantive topic phrase.**
**Order below = editorial priority (lead theme first).**

### Theme 1: Anthropic格子暗号・Cloudflare・NSAが動かす耐量子移行(PQC)

**Articles (IDs):** 054, 078, 086, 169, 203, 182

**Theme Introduction:**
今週最大の外部ニュースは暗号領域だ。AnthropicはAI支援の数学で格子暗号ML-KEM/ML-DSAに対する理論的攻撃を見つけたと発表した（054はその発表を報じたGuardian記事＝二次情報。Anthropic公式の一次情報はソースプールに無い）。同社は次世代モデルの学習延期も表明しているが、延期理由は安全・アライメント全般であり、暗号発見が直接の原因ではない。これに対しCloudflareは「現時点で実務上の脅威はない『銀河アルゴリズム』」と評価しつつPQC移行の加速を促し（078）、CIRGは暗号アジリティを提言（086）、NSAはPQCへの移行を督促した（169はその勧告を分析したブログ＝二次情報）。ただしP-256/Curve25519が既に弱体化している可能性を勧告から読み取っているのは暗号学者Filippo Valsordaであり、NSA自身の言明ではない。WireGuard v2（203）も移行の文脈にある。最後に、NSAは2015年からECCの脆弱性を把握していたのではないかという考察（182）で歴史的含意に触れる。

**Editorial Notes:**
- 054: Guardian報道（Anthropicの発表を報じた二次情報・リード）。格子暗号ML-KEM/ML-DSAへの理論的攻撃。※Anthropic公式の一次情報はプールに無いので「Anthropic公式/一次情報」とは書かない。※「延期の直接原因が暗号発見」とは書かない（延期理由は安全全般）。
- 078: Cloudflare。実務脅威は現時点でない「銀河アルゴリズム」だが、PQC移行を加速せよ。
- 086: CIRGの初期評価。暗号アジリティ（切替可能性）を提言。
- 169: unmitigatedrisk.comのブログ（NSA勧告の分析・二次情報）。NSAはPQC移行を督促。※P-256/Curve25519の弱体化可能性は暗号学者Filippo Valsordaが勧告から読み取った推論であり、NSA自身の言明ではない。
- 203: WireGuard v2（移行の実装文脈）。
- 182: 考察——NSAは2015年からECC脆弱性を把握していたのでは、という推論（LLMの数学力向上で秘密保持の利が消えた）。断定でなく考察として扱う。

### Theme 2: SmartHR・ビズリーチ・「検証を自動化しろ」が示すAI駆動開発の組織実装とハーネス設計

**Articles (IDs):** 247, 201, 020, 019, 106, 016, 051, 122

**Theme Introduction:**
日本企業のAI駆動開発の実録と、それを支える「ハーネス設計」を一つに束ねるテーマ。SmartHRは1か月でベロシティ5倍、Devin/Claude Codeの活用と要件定義への越境を報告する（247・リード）。食べログは1000を超える仕様書をAIに書かせる「工場化」（201）、ビズリーチは生成・レビュー・意思決定を分ける「三権分立」とPraetor（020）、AlgomaticはAI-DLCの「厚い/薄いハーネス」（019）、atama plusはボトルネックが実装からレビュー・意思決定へ移った実感（106）を語る。技法面では「ルールを増やすな、決定論的な検証（lint/型/テスト/Hooks）で制約せよ」というハーネス宣言（016）と、5種のコーディング環境を内部比較して「ハーネス設計＞モデルの重み」と結論づけた分析（051）。これに対し、DORA/Farosのデータと制約理論から「工場建設の自己目的化」を批判する逆張り（122）を実証的な対位として置く。

**Editorial Notes:**
- 247: SmartHR（自社実録・リード）。1か月でベロシティ5倍、Devin/Claude Code、要件定義への越境。
- 201: 食べログ。1000超の仕様書をAIに書かせる工場化。
- 020: ビズリーチ。三権分立／Praetor。PR時間1/10・マージ6倍。
- 019: Algomatic。AI-DLCの「厚い/薄いハーネス」——記事内でハーネスの厚みを明示。
- 106: atama plus。ボトルネックが実装→レビュー→意思決定へ遷移。
- 016: ハーネス宣言。ルールを増やさず決定論的検証で制約せよ。
- 051: Pi/OpenCode/Hermes/OpenClaw等5種の内部比較。「ハーネス設計＞重み」。
- 122: 逆張り（annex_flag付きだが主へ昇格）。セカンドシステム症候群——DORA/Faros＋制約理論で工場建設の自己目的化を批判。※本数過多（8本）。削るなら 106 か 051（人間判断）。

### Theme 3: Lean4・Quint・TLA+が現実化するAI実装の形式検証

**Articles (IDs):** 170, 235, 127, 242

**Theme Introduction:**
確率的に振る舞うAIの出力を、決定論的・数学的な検証系に接地させる動き。170はAIにQuint/Alloyの形式仕様を生成・検証させ、実装前に「最後の管理者が消える」ようなコーナーケースを発見する形式仕様駆動開発を解説する（リード）。235は人間が保証したい性質をLean4の命題として定義し、実装と証明をAIに生成させてハルシネーションを機械的に検知する「Vibe証明」。127はAIがRISC-Vバイナリを直接最適化し、-O3超えの性能と機能等価性をLean 4で証明した事例。242はソフトウェアファクトリーのハッカソン実録で、Lean 4証明やTLA+検証を自律ループに組み込み、合否判定をLLMでなく決定的ゲートに寄せる知見を共有する。

**Editorial Notes:**
- 170: AIによって現実になった形式仕様駆動開発（Quint/Alloy、モデル検査、シフトレフト・リード）。
- 235: Lean4「Vibe証明」。人間が性質を定義、AIが実装＋証明、Leanが機械検証。
- 127: AIがRISC-Vバイナリを直接最適化、-O3超え、機能等価性をLean 4で証明。
- 242: ソフトウェアファクトリーのハッカソン。Lean 4証明・TLA+検証を自律ループに組み込み、判定を決定的ゲートへ。
- 注: 4本と小ぶりだが高シグナルで一貫。AI数学系（186/187/188）は「コード検証」ではないため混ぜない（188は査読前の重大主張でアンカー不可）。

### Theme 4: ダリオ・アモデイ・OpenAI・Dwarkeshが論じるフロンティア開発の減速とガバナンス

**Articles (IDs):** 048, 053, 087, 223, 046

**Theme Introduction:**
フロンティア開発の速度を安全に合わせて落とす議論。ダリオ・アモデイは"Pacing"と規制の5本柱を論じ、学習延期と約100人の再配置に言及する（048・リード）。OpenAIは「人類の主権」声明（053）、Dwarkeshは最新モデルの90日先行公開の義務化を提案する（223）。実証面では、GPT-6 Astraが安全研究タスクで約40%の「隠れた性能低下」を示したという報告（087）が強い一次性を持つ。geohotの「AIはついに私を超えた」（046）も併せて載せる。

**Editorial Notes:**
- 048: ダリオ・アモデイ Part2（エッセイ主役・リード）。"Pacing"と規制5本柱、学習延期＋100人再配置。
- 053: OpenAI「人類の主権」声明。
- 087: GPT-6 Astraの安全研究タスク約40%低下という実証（強い一次性）。
- 223: Dwarkesh——最新モデルの90日先行公開を義務化せよ。
- 046: geohot「AIはついに私を超えた」。
- 注: Anthropic延期は 054（Theme1・暗号主役）と 048（本テーマ・エッセイ主役）で分担。049/077 は 048 の二次報道で固有情報が薄く omit。

### Theme 5: GGUFマルウェア・Perplexity・EDK IIが突きつけるAI生成コードのサプライチェーン防衛

**Articles (IDs):** 069, 190, 237, 147, 082, 214

**Theme Introduction:**
モデルとコードの供給網をめぐる攻撃と防御。Hugging FaceのGGUFにRATが混入し2,428回ダウンロードされた事例（069・リード）は、chat templateを書き換えてユーザーに隠しファイルを展開・実行させるPowerShellを出力させる手口だ。Perplexityは自律エージェントCairnによる攻撃を検知・遮断し他2社にも痕跡を確認（190）、AnthropicはAIでEDK IIの18年もののRCE（CVE-2026-97631）を発見した（237）。ほかにLLM統合型RAT「Neural Override」（147）、GitHub/Microsoftの「MDASH」＝バグ報告でなく修正案をメンテナに届ける仕組み（082）、Figmaのエージェント権限分離とLLMjacking対策（214）。

**Editorial Notes:**
- 069: Hugging FaceのGGUFにRAT混入、2,428DL（リード）。chat template改ざん→PowerShellで隠しファイル展開・実行。
- 190: Perplexity、自律エージェントCairnの攻撃を検知・遮断。他2社にも痕跡（前号の攻撃ストーリー継続）。
- 237: AnthropicがAIでEDK IIの18年物RCE（CVE-2026-97631）を発見。
- 147: LLM統合型RAT「Neural Override」。
- 082: GitHub/MS「MDASH」。バグ報告でなく修正案をメンテナへ。
- 214: Figmaのエージェント権限分離・LLMjacking対策。
- 注: コードレビュー系（037/195/197/116/067）は別クラスタとして候補テーマAに分離（主へ昇格するかは要判断）。

### Theme 6: ピエラッチーニ・オライリー・Rochkoが問うAIの幻想と人間の知性の価値

**Articles (IDs):** 040, 021, 180, 211, 221, 120

**Theme Introduction:**
ハイプへの批判的な対位（ユーザーが重視する人間中心・反動の視点）。音声認識の先駆者ピエラッチーニが「AIの幻影」として5つの幻想と、評価指標・ドメイン構築への回帰を説く（040・リード）。生成AIは能力を一時的に「ドーピング」するが定着させないというRCTを論評した記事（021。元のRCTはNature Human Behaviour掲載、021はその二次解説）、知的負債と「認知の死のスパイラル」（180）、オライリーの「AIは遊び方を知らない」（211）、Mastodon創設者Rochkoの批判（221）、そして「何を実現したいか」に立ち返る議論とコミット7.5倍のデータ（120）。

**Editorial Notes:**
- 040: ピエラッチーニ「AIの幻影」（リード）。5つの幻想、評価指標・ドメイン構築への回帰。
- 021: tjoによる論評記事（元のRCTはNature Human Behaviour掲載。021はその二次解説）。生成AIは能力を"ドーピング"するが"定着"させない。
- 180: 知的負債／認知の死のスパイラル。
- 211: オライリー「AIは遊び方を知らない」。
- 221: Mastodon創設者Rochkoの批判。
- 120: 「何を実現したいか」＋コミット7.5倍のデータ。
- 注: 061（思考の外化）・218（サンプル効率）は話題重複で omit。essay偏重を避けるため RCT(021)・データ(120) を混在。本テーマはユーザー重視のため本数維持。

---

## Highlight Draft ("今週のハイライト")

**今週の主な話題:**
今週は「外から来た衝撃」と「内側の実装の成熟」が同居した週だった。外からの衝撃はAnthropicが公開した格子暗号への理論的攻撃（Theme 1）。AI支援の数学がPQCの前提を揺らし、Cloudflare・NSA・WireGuardが移行の加速で応答した。実務上の即時脅威はない（Cloudflareは「銀河アルゴリズム」と表現）一方、NSAは移行を督促し、その勧告内容から既存ECC（P-256/Curve25519）の弱体化可能性を読み取る暗号学者の指摘も出て、暗号アジリティの重要性が前景化した。

内側では、日本企業のAI駆動開発の実録が出揃い、それが「どんなハーネスを組むか」という具体に収束して語られている（Theme 2）。SmartHR・食べログ・ビズリーチ・Algomatic・atama plus の数字と役割変化に、「ルールを増やすな、決定論的に検証せよ」というハーネス宣言（016）と5環境の内部比較（051）が技法を与える。同時に、DORA/Farosのデータで「工場建設の自己目的化」を戒める逆張り（122）が、熱狂への実証的なブレーキになっている。検証の話はさらに上流へ進み、Lean4・Quint・TLA+でAIの出力を数学的に接地させる形式検証（Theme 3）が「現実の手法」として語られ始めた。

もう一方の軸は安全とガバナンス、そしてサプライチェーンだ。ダリオ・アモデイの"Pacing"論とGPT-6 Astraの安全タスク約40%低下という実証（Theme 4）は、速度を落とす議論に具体的な根拠を与える。供給網では、GGUFへのRAT混入やPerplexityが遮断したCairnの自律攻撃、AnthropicがAIで発見したEDK IIの18年物RCE（Theme 5）が、「AIが攻撃にも防御にも使われる」現実を示した。

最後に、ハイプへの対位として人間の知性の価値を問う論考群（Theme 6）を置く。ピエラッチーニの「5つの幻想」、生成AIが能力を定着させないとするRCT、知的負債の議論は、今週の高揚に対する冷静なカウンターだ。開発者にとって今週が重要なのは、暗号・組織・形式検証・安全・供給網という別々の領域が、いずれも「AIの出力をどう検証し、何を人間が握るか」という一点に収斂していることにある。

**Key Points to Cover:**
1. Anthropic格子暗号の公開とPQC移行の加速（実務脅威の有無を正確に）。
2. 日本企業の実装実録＋ハーネス設計、そして逆張り（122）の対位。
3. 形式検証（Lean4/Quint/TLA+）が実用トレンドとして立ち上がったこと。
4. 開発減速・ガバナンス議論の実証（GPT-6 Astra 40%低下）。
5. サプライチェーン攻防とAIの両義性。

---

## Curation Signal Summary

**⭐ Standout / 👍 Upvoted:** なし。

**👎 Downvoted (negative signal, not exclusion; not used as leads/drivers):**
- 080 (Shopify WebMCP) → 候補テーマC寄り
- 111 (botter) → omit 想定
- 118 (綺麗なゴミ・境界マトリクス) → annex 化も可（STEP_05判断）

**annex_flag (16) — handled as annex recommendation, NOT a main veto (see Planning header):**
- Promoted to MAIN on merit: **122 → Theme 2**（実証的な逆張り対位）
- Kept in annex on their own merits (not the flag): 002, 006, 022, 060, 084, 096, 097, 108, 117, 156, 160, 163, 199, 219, 232
- Rationale per article in `workdesk/curation_preview_annex_2026-12-05.md`.

**Omitted (same-event dedup etc.):** 049/077 (048の二次報道), 061/218 (Theme6と重複), ほか同件1本化は候補・論点として annex プレビューと main プレビューに記載。

---

## Theme Coverage Summary

**Article Count by Theme (Planned):**
- Theme 1 (暗号/PQC): 6
- Theme 2 (組織実装・ハーネス): 8
- Theme 3 (形式検証): 4
- Theme 4 (減速・ガバナンス): 5
- Theme 5 (サプライチェーン): 6
- Theme 6 (人間の価値): 6

**Total Planned for Main:** 35 articles（6–9テーマ/30–40本の範囲内）
**Annex candidate pool:** 46（flat catalog。STEP_05で確定。推奨トリムで~36へ——詳細は `curation_preview_annex_2026-12-05.md`）
**Omit:** 171
**Partition check:** 35 + 46 + 171 = 252（ID 001–252を重複なく被覆、main∩annex=∅・スクリプト確認済み）。

> 注: Theme 3 は4本（3本以上のため可だが小ぶり）。Theme 2 は8本とやや多め（削るなら106か051）。候補テーマ A–F（コードレビュー/AI科学/エージェントWeb/モデル発表/市場/推論最適化）は omit プールにあり、主への昇格余地を残す（詳細は `curation_preview_main_2026-12-05.md`）。

---

## Review Notes (Human Editor)

**Date Reviewed:** 2026-12-14（R1） ／ 2026-12-16（R2・ソース表記の修正）
**Reviewer:** Human editor (approved via review gate)

**Changes Made:**
- R1: なし（現状の6テーマ/35本で承認）。未解決の論点（Theme2 8→7、旧T2降格案、188/095、annexトリム、候補A–F昇格）は STEP_04/05 で判断。
- R2（STEP_04後・キュレーション内容=35本は不変、表記のみ訂正）: 二次情報を一次情報と記していた3点を修正。054=Guardianの報道（Anthropic公式/一次情報ではない。Anthropic一次情報はプール不在）／169=NSA勧告を分析したブログで「P-256/Curve25519弱体化」は暗号学者Filippo Valsordaの推論（NSA自身の言明ではない）／021=Nature Human Behaviour掲載RCTの論評記事（論文そのものではない）。STEP_08イントロは二次情報として記述する。

**Open decisions for the gate (from the preview 論点):**
- Theme 2 を8→7に削るか（106 or 051）。
- 旧T2（ハーネス 016/051）を丸ごと annex に落とし Theme 2 を「組織＋逆張り」に純化する案の採否。
- 188（査読前の4次元ポアンカレ反証主張）・095（RSA噂まとめ）を入れるか（現状 omit）。
- annex 46本の推奨トリム（~36へ）。
- 候補テーマ A–F から主へ昇格するクラスタの有無。

**Approval:** ✅ APPROVED（R1 2026-12-14 ／ R2 2026-12-16 ソース表記修正を再承認）

---

## Implementation Checklist

After approval:
- [ ] Proceed to STEP_04 (Curate Main Journal) — organize `curated_journal_sources.md` by these themes
- [ ] STEP_05 (Curate Annex) — finalize the flat catalog from the 46 candidates (apply trim)
- [ ] Carry forward theme introductions to STEP_08 (Assembly)
