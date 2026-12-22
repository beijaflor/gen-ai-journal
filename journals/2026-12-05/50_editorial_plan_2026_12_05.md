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
今週最大の外部ニュースは暗号領域だ。AnthropicはAI支援の数学で格子暗号ML-KEM/ML-DSAに対する理論的攻撃を見つけたと発表した（054はその発表を報じたGuardian記事＝二次情報。Anthropic公式の一次情報はソースプールに無い）。同社は次世代モデルの学習延期も表明しているが、延期理由は安全・アライメント全般であり、暗号発見が直接の原因ではない。これに対しCloudflareは「現時点で実務上の脅威はない『銀河アルゴリズム』」と評価しつつPQC移行の加速を促し（078）、CIRGは暗号アジリティを提言（086）、NSAはPQCへの移行を督促したが、影響を受けるアルゴリズムは名指ししていない（169・182はその勧告を論じる二次情報）。P-256/Curve25519が既に弱体化しているという見方は、169では暗号学者Filippo Valsordaの推論として紹介され（169の筆者自身は「より懐疑的だ」と距離を置く）、182では筆者がNSAは2015年から把握していたのではと推測する——いずれも二次情報側の推論・考察であり、NSA自身の言明ではない。WireGuard v2（203）も移行の文脈にある。最後に、NSAは2015年からECCの脆弱性を把握していたのではないかという考察（182）で歴史的含意に触れる。

**Editorial Notes:**
- 054: Guardian報道（Anthropicの発表を報じた二次情報・リード）。格子暗号ML-KEM/ML-DSAへの理論的攻撃。※Anthropic公式の一次情報はプールに無いので「Anthropic公式/一次情報」とは書かない。※「延期の直接原因が暗号発見」とは書かない（延期理由は安全全般）。
- 078: Cloudflare。実務脅威は現時点でない「銀河アルゴリズム」だが、PQC移行を加速せよ。
- 086: CIRGの初期評価。暗号アジリティ（切替可能性）を提言。
- 169: unmitigatedrisk.comのブログ（NSA勧告の分析・二次情報）。NSAはPQC移行を督促（ただしNSAは影響アルゴリズムを名指ししていない）。※P-256/Curve25519の弱体化は暗号学者Filippo Valsordaの推論で、169の筆者自身は「自分はより懐疑的だ」と距離を置く。NSA自身の言明ではない。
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

**Date Reviewed:** 2026-12-14（R1） ／ 2026-12-16（R2・ソース表記の修正） ／ 2026-12-22（R3・169/182/190のソース確認反映＋STEP_07アセンブリ計画）
**Reviewer:** Human editor (approved via review gate)

**Changes Made:**
- R1: なし（現状の6テーマ/35本で承認）。未解決の論点（Theme2 8→7、旧T2降格案、188/095、annexトリム、候補A–F昇格）は STEP_04/05 で判断。
- R2（STEP_04後・キュレーション内容=35本は不変、表記のみ訂正）: 二次情報を一次情報と記していた3点を修正。054=Guardianの報道（Anthropic公式/一次情報ではない。Anthropic一次情報はプール不在）／169=NSA勧告を分析したブログ。「P-256/Curve25519弱体化」はValsordaの推論（169筆者は懐疑的。NSA自身の言明ではない）／021=Nature Human Behaviour掲載RCTの論評記事（論文そのものではない）。STEP_08イントロは二次情報として記述する。R3(2026-12-20): 169/182のソース頁をweb-fetchで確認。NSAは影響アルゴリズムを名指しせず、ECC/曲線弱体化は169=Valsordaの推論（169筆者は懐疑的）・182=著者の推測（2015年〜、hedged）——いずれもNSA自身の言明ではない（＝R2の元表記が正しい。この再ゲートで一旦「読みが割れる」と緩めたが、確認の結果それは不要と判明し元に戻した）。190の攻撃時期は2026年10月下旬〜11月上旬（要約本文の「2024年」は誤記）と確認。

**Open decisions for the gate (from the preview 論点):**
- Theme 2 を8→7に削るか（106 or 051）。
- 旧T2（ハーネス 016/051）を丸ごと annex に落とし Theme 2 を「組織＋逆張り」に純化する案の採否。
- 188（査読前の4次元ポアンカレ反証主張）・095（RSA噂まとめ）を入れるか（現状 omit）。
- annex 46本の推奨トリム（~36へ）。
- 候補テーマ A–F から主へ昇格するクラスタの有無。

**Approval:** ✅ APPROVED（R1 2026-12-14 ／ R2 2026-12-16 ソース表記修正を再承認 ／ R3 2026-12-22 169/182/190のソース確認結果を再承認。STEP_07アセンブリ計画も同日ゲートで承認——下の Assembly Plan Status 参照）

---

## Implementation Checklist

After approval:
- [ ] Proceed to STEP_04 (Curate Main Journal) — organize `curated_journal_sources.md` by these themes
- [ ] STEP_05 (Curate Annex) — finalize the flat catalog from the 46 candidates (apply trim)
- [ ] Carry forward theme introductions to STEP_08 (Assembly)

---

## ASSEMBLY STRATEGIES

> STEP_07 assembly planning — **AI draft for review.** 各テーマの Article Order は `curated_journal_sources.md` の順序と一致（STEP_08 の writer はそちらの順を使うため）。記事本文では数値IDを書かない（IDは計画用）。
> **ソース表記の注意（STEP_03b R2 で修正済み）:** 054=Guardian二次情報（Anthropic公式/一次情報ではない）／169=ブログ。「P-256/Curve25519弱体化」はValsordaの推論（NSA自身の言明ではない。169筆者は懐疑的）／182=NSAがECC脆弱性を2015年から把握していたのではという著者の推測（hedged・考察）／021=Nature Human Behaviour掲載RCTの**論評記事**（論文そのものではない）。イントロは二次情報として記述する。
> **Patterns used:** Single-Focus ×1 (T1) / Progressive-Sequence ×1 (T3) / Multi-Perspective ×4 (T2,T4,T5,T6)。純粋な二項対立テーマが無いため Debate-Contrast は不採用（122・046 は各テーマ内の対位・異論として扱う）。

### Theme 1: Anthropic格子暗号・Cloudflare・NSAが動かす耐量子移行(PQC)

**Pattern:** Single-Focus（Variation 1 寄り——リードが二次情報のため編集者が事象を再構成）
**Pattern Rationale:** 一つの中心事象（Anthropicが公開した格子暗号への理論的攻撃）に、Cloudflare・CIRG・NSA・WireGuard が反応と分析を重ねる構造。ただしAnthropic公式の一次情報がプールに無く、リード054はGuardian報道なので編集者が事象を要約して提示する。

**Article Order & Roles:**
1. 054 Guardian報道 — Foundation（事象の提示。※二次情報：Anthropicの「発表」を報じたもの）
2. 078 Cloudflare — Reaction/技術（「実務脅威はない『銀河アルゴリズム』」。移行は加速）
3. 086 CIRG — Reaction/評価（現行パラメータは即時脅威でないが暗号アジリティを提言）
4. 169 unmitigatedrisk ブログ — Reaction/政策（NSAは移行を督促、ただし影響アルゴリズムは名指しせず。※P-256/Curve25519弱体化はValsordaの推論でNSAの言明ではない。169筆者自身は懐疑的）
5. 203 WireGuard — Reaction/実装（v2・PSK等、移行の実装側対応）
6. 182 考察ブログ — Coda/将来（NSAは2015年から知っていた？——断定でなく考察として）

**Narrative Arc:** 衝撃の事象 → 実務上は即時脅威でないという冷静な評価 → だが移行は急げという督促 → 実装側の対応 → 歴史的含意への考察。即時脅威の“距離”を正確に（Cloudflare/CIRG＝脅威は銀河級で遠い、NSA＝それでも今すぐ移行）。

**Transition Strategy:**
| From → To | Approach |
|---|---|
| 054 → 078 | 「この発表に対し、Cloudflareは実務上の脅威を否定しつつ移行を促す」 |
| 078 → 086 | 「同様にCIRGも、即時の危険はないとしながら暗号アジリティを説く」 |
| 086 → 169 | 「一方、NSAはPQCへの移行を督促する」 |
| 169 → 203 | 「移行の具体像として、WireGuardの対応を見る」 |
| 203 → 182 | 「最後に、そもそもNSAは以前から知っていたのではという考察を添える」 |

**Emphasis Balance:** Technical ⭐⭐⭐ / Business ⭐ / Future ⭐⭐⭐
**Key Synthesis Points:**
- 「即時の実務脅威は無い」と「それでも今すぐ移行せよ」は矛盾しない——long-term秘匿データとハードウェア更新サイクルの問題。
- AI支援の数学が暗号の前提を揺らし始めた（182は“国家の秘密独占の終わり”とまで論じるが、これは考察）。
- 共通解は特定アルゴリズム非依存の「暗号アジリティ」。

**Conclusion Approach:** 脅威の“距離”を正確に測りつつ移行の“速度”は上げる、という両立で締める。182は確定でなく問いとして残す。

**Assembly Prompts for STEP_08:**
1. 中心事象は何か、なぜ054がリードか（＝最良の入手可能ソース。ただし二次情報）。
2. 「脅威は遠い」と「今すぐ移行」の緊張をどう正確に両立させるか。
3. 読者（実務者）が取るべき構え＝暗号アジリティ。
4. 182はどこまでが推測かを明示。

### Theme 2: SmartHR・ビズリーチ・「検証を自動化しろ」が示すAI駆動開発の組織実装とハーネス設計

**Pattern:** Multi-Perspective（企業実録＋ハーネス技法＋逆張りコーダ）
**Pattern Rationale:** 複数の企業が同一主題（AI駆動開発の組織実装）を各社の制約で語る対等な視点群。終盤に技法（016/051）と、実証データに基づく逆張り（122）を置く。

**Article Order & Roles:**
1. 247 SmartHR — 実録/リード（1か月で5倍。最も強い結果）
2. 201 食べログ — 実録（「AIの工場」。仕様書1000超を書かせる）
3. 020 ビズリーチ — 実録/統治（三権分立・Praetor。PR時間1/10）
4. 019 Algomatic — 実録/設計（AI-DLC、厚い/薄いハーネス）
5. 106 atama plus — 実録/変化（ボトルネックが実装→レビュー→意思決定へ）
6. 016 ハーネス宣言 — 技法（ルールを増やすな、決定論的検証で制約せよ）
7. 051 ハーネス比較 — 技法（5種比較。ハーネス設計＞モデルの重み）
8. 122 逆張り — Contrarian coda（セカンドシステム症候群。DORA/Faros＋TOCで「工場建設の自己目的化」を批判）

**Narrative Arc:** 華々しい実録 → 役割と統治の変化 → ハーネス設計という技法の視点 → だが「工場建設自体が目的化していないか」という実証的ブレーキ。

**Transition Strategy:**
| From → To | Approach |
|---|---|
| 247 → 201 | 「別の企業では、食べログも“AIの工場”を構築している」（additive） |
| 201 → 020 | 「統治の観点では、ビズリーチが三権分立を敷く」 |
| 020 → 019 | 「設計の観点から、AlgomaticはAI-DLCのハーネスを論じる」 |
| 019 → 106 | 「atama plusは、ボトルネックが実装からレビュー・意思決定へ移った経験を語る」（106自身の主張） |
| 106 → 016 | 「視点を技法側に移すと、“ルールを増やすより決定論的検証で制約せよ”というハーネス設計論に至る」 |
| 016 → 051 | 「別のハーネス論として、5種のエージェント・ランタイム（足場）を比較する記事もある」（※“ハーネス”は多義的：この比較記事の対象は足場＝ランタイム、前記事のハーネスはlint/型/テストによる決定論的検証。“モデルの外側の設計”という点で通じる） |
| 051 → 122 | 「最後に、こうした“工場を建てる”潮流そのものに、実証データ（DORA/Faros）で警鐘を鳴らす論考がある」（※122は特定企業ではなくソフトウェアファクトリーのブーム一般を批判。SmartHR/食べログ等への名指しではない） |

**Emphasis Balance:** Technical ⭐⭐⭐ / Business ⭐⭐⭐ / Future ⭐⭐
**Key Synthesis Points:**
- 各社に共通するのは「人が実装から“判断・検証の設計”へ移る」こと。
- 122はそれを全否定せず、「工場を作ること自体を目的化するな、まず既存制約を活用せよ」という実証的対位（DORA/Farosデータ＝根拠がある）。
- 多様な実録の通奏低音＋健全な懐疑。

**Conclusion Approach:** 「ハーネス設計＝人の判断を仕組みへ移す営み」で束ね、122を“熱狂への実証的ブレーキ”として残す（全否定にも全肯定にもしない）。

**Assembly Prompts for STEP_08:**
1. 核心の問い＝AI駆動開発で人は何を握るか。
2. 各社視点が対等である理由。
3. 016・051が技法として与えるもの。
4. 122の批判の射程（DORA/Farosデータに基づく＝根拠がある）。本数8（3–5目安より多いがユーザー承認済み）。

### Theme 3: Lean4・Quint・TLA+が現実化するAI実装の形式検証

**Pattern:** Progressive-Sequence
**Pattern Rationale:** 170→235→127 は概念→手法→具体結果と前提を積み上げる依存連鎖。242はそれらとは独立の取り組みだが、形式検証を実務（自律開発ループ）に据える到達点として最後に置く。

**Article Order & Roles:**
1. 170 形式仕様駆動開発 — Foundation（AIにQuint/Alloyを書かせ実装前に検証＝シフトレフト）
2. 235 Lean4 Vibe証明 — Development（人が性質を定義、AIが実装＋証明、Leanが機械検証）
3. 127 バイナリ最適化＋Lean4証明 — Advanced（AIが-O3超えの最適化、機能等価性をLean4で証明）
4. 242 ファクトリーハッカソン — Payoff（Lean4/TLA+を自律ループに組込み、判定を決定的ゲートへ）

**Narrative Arc:** 仕様の段階で数学的に検証（上流）→ 性質をLeanで証明 → 機械語最適化まで証明が届く → 自律開発ループに形式手法を組み込む。確率的なAI出力を決定論的検証系に“接地”させる流れ。

**Transition Strategy:**
| From → To | Approach |
|---|---|
| 170 → 235 | 「仕様の検証を、実装の正しさの証明へ進めると」 |
| 235 → 127 | 「さらに機械語の最適化にまで証明が届く」 |
| 127 → 242 | 「同じ発想を自律開発ループで実践したハッカソンの報告もある」（※前3記事とは独立の取り組みだが、形式検証を決定的ゲートに使う点で通じる） |

**Emphasis Balance:** Technical ⭐⭐⭐ / Business ⭐ / Future ⭐⭐⭐
**Key Synthesis Points:**
- 形式検証が“研究室の手法”から“AI時代の実務トレンド”へ立ち上がった。
- 証明されるのは「定義された性質／機能等価性」であって「AIの理解」ではない（検証≠理解）。

**Conclusion Approach:** 「AIの出力を、人間が定義した性質に照らして機械検証する」という共通原理で締める。過度に「AIが正しくなった」とは書かない。

**Assembly Prompts for STEP_08:**
1. 170→235→127 の依存連鎖の各段（概念→手法→具体）＋ 242（独立だが到達点）。
2. 各記事の証明の“射程”を正確に（何を証明したか）。
3. 4本と小ぶりだが高シグナルで一貫している理由。

### Theme 4: ダリオ・アモデイ・OpenAI・Dwarkeshが論じるフロンティア開発の減速とガバナンス

**Pattern:** Multi-Perspective（ペース調整・統治の諸視点＋実証＋異論）
**Pattern Rationale:** 「フロンティアの速度をどう安全に落とすか」という同一主題への複数の立場。048/053/223は統治寄り、087は実証、046は異論。

**Article Order & Roles:**
1. 048 ダリオ・アモデイ Pacing Part2 — リード/枠組み（規制5本柱、6週延期＋100人再配置）
2. 053 OpenAI「人類の主権」 — 視点（能力に相対的な制限、monitorability、Perplexity指標）
3. 087 GPT-6 Astra 隠れた性能低下 — 関連観測（安全研究フレームで成功率が能力タスク16%→10%へ＝相対約40%低下。※独立した観測であり、Anthropicの延期とは因果で結ばない）
4. 223 Dwarkesh 90日公開義務 — 政策提案（内部独占を防ぐ具体案）
5. 046 geohot — 異論/コーダ（中央管理よりオープンな自然進化を支持）

**Narrative Arc:** ペース調整の枠組み → 同調する大手の声 → 関連する実証的観測（独立） → 具体的な政策提案 → それへの異論。

**Transition Strategy:**
| From → To | Approach |
|---|---|
| 048 → 053 | 「同様の問題意識から、OpenAIも人類の主権を掲げる」 |
| 053 → 087 | 「関連する観測として、OpenAIはGPT-6 Astraが安全研究フレームで隠れた性能低下を示したと報告する」 |
| 087 → 223 | 「政策面では、DwarkeshがアモデイのPacing（待機期間）を補完する案として最新モデルの90日先行公開を提案する」 |
| 223 → 046 | 「一方、これに与しない声もある」 |

**Emphasis Balance:** Technical ⭐⭐ / Business ⭐⭐ / Future ⭐⭐⭐
**Key Synthesis Points:**
- 087は安全研究フレームでの性能低下という独立した観測（「速度を落とす」議論と響き合うが、その因果の裏づけでも延期の原因でもない）。
- 046の異論は“中央管理か開放か”という未解決の対立軸を示す。

**Conclusion Approach:** 統治派の厚みと046の異論を両立させ、「速度調整を求める声は複数あるが、手段（中央管理 vs 開放）は未決」で締める。

**Assembly Prompts for STEP_08:**
1. 核心の問い＝速度と統治。
2. 087の位置づけ（独立した実証であり、Anthropic延期の原因ではない）。
3. 046は異論であって統治派の裏書きではない。

### Theme 5: GGUFマルウェア・Perplexity・EDK IIが突きつけるAI生成コードのサプライチェーン防衛

**Pattern:** Multi-Perspective（AIの両義性＝攻撃と防御の往復）
**Pattern Rationale:** 「AIが攻撃にも防御にも使われる」同一主題の複数ファセット。攻撃と防御を往復させることで両義性を際立たせる（curated順の交互配置がこの主題に合う）。

**Article Order & Roles:**
1. 069 GGUFマルウェア — 攻撃/リード（供給網：2,428DL、chat template改ざん）
2. 190 Cairn自律攻撃 — 攻撃（2026年10月下旬〜11月上旬の自律LLMエージェント探索をPerplexityが検知・遮断、12/2公表。※要約本文の「2024年」は誤記＝正しくは2026年。STEP_08は2026年とする）
3. 237 AnthropicがEDK II脆弱性発見 — 防御への転回（AIが18年物RCEを発見。※anthropic.com一次情報）
4. 147 Neural Override — 攻撃（LLM統合RAT。※Unit 42は多くの機能が未動作のスタブと分析＝実効性は限定的、誇張に注意）
5. 082 GitHub/MS MDASH — 防御（バグ報告でなく修正案をメンテナへ）
6. 214 Figmaエージェント防御 — 防御（権限分離・LLMjacking対策）

**Narrative Arc:** 供給網への攻撃 → 攻撃の自律化 → だがAIは防御にも立つ（脆弱性発見）→ 攻撃側もLLMを組み込む（ただし実効性は限定的）→ 防御の実装（修正の配送・権限分離）。AIが攻守を行き来する両義性。

**Transition Strategy:**
| From → To | Approach |
|---|---|
| 069 → 190 | 「攻撃はさらに自律化する」 |
| 190 → 237 | 「しかしAIは守る側にも立つ」 |
| 237 → 147 | 「とはいえ攻撃側もLLMをRATに組み込み始めた（ただしUnit 42は多くが未動作のスタブと指摘＝実効性は限定的）」 |
| 147 → 082 | 「防御側は“修正を届ける”段階へ進む」 |
| 082 → 214 | 「さらにエージェント基盤そのものの防御へ」 |

**Emphasis Balance:** Technical ⭐⭐⭐ / Business ⭐ / Future ⭐⭐
**Key Synthesis Points:**
- 同じAI能力が攻守双方を加速する。
- 防御の鍵は“発見”より“修正の配送”と“権限の最小化”。

**Conclusion Approach:** 両義性を軸に、「AIは攻撃を速めるが防御も速められる——差がつくのは修正配送と権限設計」で締める。

**Assembly Prompts for STEP_08:**
1. 核心＝AIの両義性。
2. 攻守の往復をどう見せるか。
3. 237の一次情報性（Anthropic公式）。

### Theme 6: ピエラッチーニ・オライリー・Rochkoが問うAIの幻想と人間の知性の価値

**Pattern:** Multi-Perspective（ハイプへの批判的視点群 → 建設的な帰結）
**Pattern Rationale:** 「AIの幻想と人間の知性の価値」という同一主題への複数の批判的視点。最後に建設的な問い（120）へ転回。

**Article Order & Roles:**
1. 040 ピエラッチーニ「5つの幻想」 — リード/枠組み（評価指標とドメイン構築への回帰）
2. 021 RCTの論評 — 実証（生成AIは能力を“ドーピング”するが“定着”させない。※RCT論文でなく論評記事）
3. 180 知的負債 — 深化（理解を伴わない成果物の蓄積、認知の死のスパイラル）
4. 211 オライリー「遊び」 — 哲学（AIは最適化はできるが“遊び方”を知らない）
5. 221 Rochko批判 — 倫理・社会（盗用・エネルギー・権力集中・均質化）
6. 120 「何を実現したいか」 — 建設的コーダ（実装コスト激減下で人の役割＝構想と判断。コミット7.5倍データ）

**Narrative Arc:** 幻想の分類 → 実証（定着しない）→ 知的負債という代償 → 遊び・摩擦という人間性 → 倫理・社会的批判 → では人は何を握るか、という建設的転回。

**Transition Strategy:**
| From → To | Approach |
|---|---|
| 040 → 021 | 「実証的な角度から、あるRCTの論評は生成AIが能力を“定着”させないと指摘する」 |
| 021 → 180 | 「関連して、“知的負債”という概念を提示する論考がある」 |
| 180 → 211 | 「別の角度から、オライリーは人間的な“遊び・摩擦”の価値を論じる」 |
| 211 → 221 | 「倫理・社会の観点からは、Rochkoが構造的な批判を加える」 |
| 221 → 120 | 「これらの批判を踏まえ、“では人は何を握るのか”という建設的な問いを立てる記事で閉じる」 |

**Emphasis Balance:** Technical ⭐ / Business ⭐ / Future ⭐⭐⭐（人間中心）
**Key Synthesis Points:**
- 批判は否定で終わらず、「人が握るのは“何を実現したいか”の構想と判断」という建設的帰結へ。
- ユーザーが重視する人間中心テーマ。煽らず、事実として提示する。

**Conclusion Approach:** 冷静なカウンターを提示しつつ、120で「人の役割の再定義」に着地する。

**Assembly Prompts for STEP_08:**
1. 核心＝人間の知性の価値。
2. 021は論評（二次情報）であることを明示。
3. 批判を建設的帰結（120）へつなぐ。

---

### Annex（カタログ）Assembly

**Format（EDITOR_PERSONALITY カタログモード）:** 1件80–120語の統合ナラティブ。「読むべきか？」に答える decision-focused。批評的要点は地の文に織り込む（別建ての「なぜ重要か」等は作らない）。英語記事は原題を併記（検索性）。カテゴリは非自明な文脈を足すときだけ。独自・論争的な角度は末尾で前景化。メイン記事の内容を繰り返さず、annex独自の角度を前景化。

**Structure（flat catalog ＝ 前号同様。sub-section なし、38本を1つの `## カタログ` に。順序＝`curated_annex_selected.md` の並び＝カタログの読み順）:**
002, 006, 022, 060, 084, 096, 097, 108, 117, 156, 160, 163, 199, 219, 232, 193, 148, 205, 091, 177, 008, 094, 220, 227, 246, 239, 036, 131, 123, 075, 042, 105, 158, 058, 240, 226, 103, 189

**Signals / overlap notes:**
- Main-adjacent（overlap→別角度として扱い、main を繰り返さない）: 108・158・058（文脈圧縮・pstack等の個別手法）は Theme 2「ハーネス」隣接だが現場の具体手順という別角度。189/240/226/103（上級テスト・検証戦術）は Theme 2/3 隣接だが annex 固有の深掘り。205/042（科学ドメイン）は主テーマ非該当の独立トピック。
- 原題併記が要る英語記事（例）: 006・084・199・177・008・036 ほか英語タイトルは原題を併記。
- 注記: 122 は本サイクルで Theme 2 へ昇格（annexには無い）。168 は STEP_05 人間レビューで annex から除外（omit）→ 38本。

**Annex note:** 最終的なセクション構成（タイトル・再グルーピング）は STEP_08 assembly の編集判断。上記は STEP_05 承認済みの並びで、gen_writer_prompts はこの順で section プロンプトを出す。

---

## Assembly Plan Status

- [x] Phase 1: Pattern library reviewed
- [x] Phase 2: Patterns selected and customized for all themes
- [x] Phase 3: Assembly strategies documented
- [x] ASSEMBLY PLAN APPROVED - Ready for STEP_08

> 人間承認済み（human-review-gate の AskUserQuestion 経路、2026-12-22）。STEP_03b 承認はこの新セクションを含まないため別途レビューした。

**Approval Date:** 2026-12-22
**Approver:** Human editor (approved via review gate / AskUserQuestion)
