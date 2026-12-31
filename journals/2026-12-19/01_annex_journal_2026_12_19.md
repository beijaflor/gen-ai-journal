# GenAI週刊 Annex 2026年12月19日号

メインジャーナルからは漏れたものの、独自の価値を持つ記事のカタログです。

## Annexについて

このAnnexジャーナルは、単なる"残り物"ではなく、ユニークな視点、実験的な試み、批判的思考、そしてニッチな深堀りを提供する厳選された「B面」コレクションです。

各記事は**カタログ形式**で紹介されています。80〜120語の簡潔な要約で、記事の核心と注目すべき視点を統合的に提示します。読むべきかを素早く判断できる構成です。

今週のB面は、フロントエンドとデザイン・UX、ローカルLLMとオンデバイス推論の効率、音声・音楽・映像の生成、データ基盤とオブザーバビリティ、AI運用のコスト構造と事故、エージェントの接続基盤やMCP・公共サービス、ロボティクスと身体性・AIによる科学的発見、検証やガードレール・堅牢化の研究、AIプロダクトの倫理やカルチャーと振り返り、そしてフロンティア製品のハンズオンとクローンまで、実務の手触りと距離を置いた視点の両方をカバーする。

---
### AI がコードを書く時代フロントエンドの専門性はどこに宿るか
**URL**: https://speakerdeck.com/azukiazusa1/slide-d6333a95-4249-47fb-846d-f5f7147c4460

AIのコード生成が速くなり、開発のボトルネックは「書く」から「検証する」へ移った、という前提のセッション資料。従来のテストピラミッドに代えて、エージェントが検証しやすいE2Eテストと静的解析を厚くする「砂時計型」を提案する。ViteやOxlintなどRust製ツールでの検証ループ高速化と、バックエンドから切り離した開発環境が土台になるという。テスト戦略は自分のチームで合うか見極めたいが、量産される「ありがちなUI」を避けるUX語彙力と審美眼こそ人間の専門性、という結論は刺さる。

---

### Coding Agent 時代こそ “Frontend Ops”
**URL**: https://speakerdeck.com/ypresto/coding-agent-and-frontend-ops

エージェントでPRが増えると、CI費用の膨張と検証待ちが次の詰まりになる。LayerXで「PR数が1年で5倍」になった実例をもとに、Agentが書くコードの品質と速度を機械的に守る「Frontend Ops（Harness Engineer）」への役割変化を説く資料だ。oxlint導入でLintが36倍速くなった話、JSプラグインの起動コスト削減、CIジョブの並列化と中身は具体的。数字は一社の事例として読みつつ、エンジニアはドメインを極めるビルダーと仕組み化のスペシャリストに分かれていく、という見立ては議論のタネになる。

---

### toCサービスのデザインのためのAI活用。DMMの電子書籍デザインチームの「無人ユーザビリティテスト」「UI生成」の仕組み
**URL**: https://cocoda.design/itomakiko/p/p025d4c96b7b4

日程調整とモデレーションがユーザビリティテストの詰まりどころ、という悩みへのDMM電子書籍デザインチームの回答。AIで参加者向けHTMLを生成し、参加者は音声ガイドと質問に沿って一人で進め、録画と発話をAIが分析・レポート化する。Cursor、Claude Code、Storybookで作ったUIから、テストシナリオまで自動生成してつなぐ構成だ。無人化で深掘りの質がどうなるかは気にしたいところ。それでもチームの空気が「検証を断念する」から「どう検証するか」に変わった点が一番の収穫に見える。

---

### AIっぽいWebデザイン
**URL**: https://blog.lai.so/llm-ui-smells/

紫グラデーションに絵文字だらけ、という生成UIの「AI臭さ」をlaiso氏がGemini 4やGPT-6.3で日本のSaaSサイトを題材に検証したレポート。面白いのは、抽象的に「洗練させて」と頼むと、クリーム色背景に明朝体という別の平均値に落ちる第2の罠。禁止ルールを具体的に書けば表面の手癖は消せるが、実在サイトと比べるとログイン導線や導入事例といった運用由来の具体性、ビジュアル素材の密度が足りない。プロンプト調整だけではテンプレ感は抜けない、というのが結論だ。

---

### バイブ・コーディングがもたらすアクセシビリティ負債：AI開発における品質維持の重要性
**原題**: The Accessibility Debt Of Vibe Coding
**URL**: https://www.smashingmagazine.com/2026/12/accessibility-debt-vibe-coding/

バイブ・コーディングで速く作るほど、アクセシビリティの負債も速く積み上がるという指摘。AIはアクセシビリティが軽視されていた過去のコードから学んでいるため、セマンティックHTMLの欠如、キーボード操作の不備、不明瞭なARIA属性が頻発し、法的リスクや修正コストにつながる。対策は、要件をプロンプトに明記する、ネイティブHTML要素を優先する、自動ツールと人間の検証を併用する、の3点。どれも基本だが、生成物が「動いている」だけで通していないか、自分のレビューを疑うきっかけになる。

---

### エージェント コンテキスト コメントを使用して Chrome DevTools からコーディング エージェントを操作する
**URL**: https://developer.chrome.com/blog/devtools-agents-context-comments

「右上のあのボタンが」とチャットでUIを言葉で説明する手間を減らすChrome DevToolsの新機能。ElementsパネルのDOMノードやNetworkパネルのリクエストに直接コメントを付け、Claude Code、Cursor、Antigravityなどのエージェントに送れる。IDベースで対象を共有でき、エージェント側から修正箇所をDevTools上で強調表示する双方向の流れにも対応する。公式ブログの機能紹介なので実際の精度は手元で確かめたいが、指示の出し場所がチャット欄からブラウザの画面上に移るのは大きい変化だ。

---
### デザインハーネスの設計パターン
**URL**: https://note.com/kgsi/n/n39ef074ef515

AIに任せる設計・実装の品質を仕組みで安定させる「デザインハーネス」を、7つのパターンに分解したガイド。ドキュメント駆動・既存画面の模倣・静的検査・デザインツール起点・ツール内包という5つの基本に、自動レビュー循環とスキル配布の2つを重ねる構成だ。Lintや型でコードの逸脱を機械的に止め、PlaywrightやVRTで見た目と振る舞いを検証する循環が核心だという。薄いドキュメントから始め、プロジェクトの成熟に応じてガードレールを足す移行パスも示す。抽象論ではなく、どこから手を付けるかの地図として使える一本だ。

---

### なぜAI駆動開発の実戦派は一周回って「ビルドなし・Vanilla JS」を選ぶのか──仕様は固めて実装は引き算するGoogle本国流の最適解
**URL**: https://qiita.com/Pulsar-K/items/8e34d397088a9caf2d05

大量のトークンを使うAI駆動開発を続けた末に、「依存ゼロ・引き算」のフロントエンド構成へ行き着いたという考察。ReactやTypeScriptの重厚なビルド環境は、エージェントにとってコンテキストの浪費やパッケージ依存の不整合を招くボトルネックだと指摘する。対してブラウザ標準のVanilla JS（ES Modules、Web API）はLLMの学習データと仕様が合致し、正確に生成・保守しやすいという主張だ。Google Cloudの`--no-build`デプロイやFirebase AI Logic SDKも同じ方向だとする。小〜中規模ならあえて盛らずKISSを貫く。流行の逆張りに見えて、生成精度から構成を選ぶ発想が面白い。

---

### デフォルトでクロスブラウザ: Modern Web Guidance での Baseline フォールバックの仕組み
**URL**: https://developer.chrome.com/blog/cross-browser-by-default

AIエージェントが陥りがちな「レガシーな書き方への固執」や「フォールバック欠如によるブラウザ破損」を、Web互換性データ「Baseline」で正そうという取り組み。安定版となったModern Web Guidance（MWG）1.0は、機能の普及度に応じて、プログレッシブエンハンスメント・`@supports`での検出・軽量な自前JS・条件付きポリフィルという4つのフォールバックを自動で選ぶ。プロジェクトごとにブラウザ対応方針を定義でき、Chromium・Gecko・WebKitを通したクロスブラウザ検証もエージェントに任せられるという。最新機能を「使うか避けるか」の二択にしない設計思想が参考になる。

---

### いち視覚障害者にとっての2026年のAI活用の変化
**URL**: https://www.mitsue.co.jp/knowledge/blog/a11y/202612/16_1748.html

視覚障害を持つエンジニアが、2026年のAI活用の変化を一人称で振り返る記事。VoiceOverやTalkBackに画像・画面認識のAIが標準搭載され、外部サービスを介さず情報を得られるようになったこと、ClaudeのComputer UseなどPCを直接操作するAIで、アクセシビリティが不十分なアプリも補えるようになったことを挙げる。GeminiとGoogleマップの連携で、駅構内の予習や移動ルートの把握も楽になったという。ただし筆者は、AIが自立を支える一方で、土台となるアプリやサイト自体のアクセシビリティ確保の重要性は変わらないと釘を刺す。支援技術の実感がこもった一本だ。

---

### 2026年のローカルLLMまとめ
**URL**: https://nowokay.hatenablog.com/entry/2026/12/18/030822

ローカルLLMの1年を、技術・ハードウェア・モデルの3軸から月別にたどる総括記事。エージェント対応の高度化、投機的デコード、推論時にスケールする「ループTransformer」が台頭し、RTX 5090などが値上がりする一方で、SSD/RAMオフロードでGPUメモリを超える巨大モデルを動かすのが一般的になったという。QwenやDeepSeek、GLM、Gemmaなどが競い合い、コーディングやエージェント利用が定着した、というのが筆者の見立て。個別の性能比較より、流れをまとめて押さえ直したい人向けだ。

---

### Mistral AI、新世代オープンモデル「Mistral 5 Nano & Flash (NemoChonks)」を発表
**原題**: Mistral 5. Nano and Flash
**URL**: https://mistral.ai/news/mistral-5/

Mistralが、NVIDIAおよびNemotron Coalitionと組んで作ったオープンウェイトの新世代モデル「Mistral 5」（通称NemoChonks）のプレビュー。95Bで有効7BのNanoと、422Bで有効24BのFlashというMoE構成で、NanoはシングルのNVIDIA Hopper GPUで動くとする。性能はDeepSeekやGLM、Qwenの最新モデルに匹敵し、悪意あるサイバー要求の拒絶率は業界最高、とはいずれもMistralの主張だ。重みはHugging Faceで公開、ライセンスはMIT改変版。自前インフラで動く高効率モデルを探すなら候補に入る。

---

### 同じQwen4-35B-A3Bでも速度13倍差！推論エンジン5本を実測
**URL**: https://pc.watch.impress.co.jp/docs/column/nishikawa/2164305.html

限られたVRAMでは、モデルの重みをVRAM・RAM・SSDのどこに置くかで体感が大きく変わる。Qwen4-35B-A3Bを5つの推論エンジンで実測したところ、最適化の有無や接続帯域（USB4とPCIe）の違いで、デコード速度に13倍以上の開きが出た。RTX 50シリーズならBasalt（176tok/s）、精度重視ならRustingStrata、PCIe接続の32GB環境ならInferSSDが推奨。ただし日本語の長文生成では中国語や英語が混じりやすく、速さだけで選ぶと痛い目を見る。

---

### LLMメモリ計算機
**原題**: LLM Memory Calculator | Sebastian Raschka, PhD
**カテゴリー**: GPU選定ツール
**URL**: https://sebastianraschka.com/llm-architecture-gallery/memory-calculator/

「このGPUでそのモデルは動くのか」を、重みとKVキャッシュの両面から見積もるSebastian Raschka氏の計算ツール。Llama 3、Qwen 3、DeepSeek V3などを収録し、バッチサイズ、コンテキスト長、量子化精度を変えながら、動作可否と生成速度（tokens/s）を試算できる。MoEの総パラメータ数とアクティブ数がメモリに与える影響や、GQAを考慮したKVキャッシュの計算式まで解説されている。数字の根拠を追えるので、GPUの調達や運用設計で勘に頼りたくない場面に効く。

---

### コーディングエージェント向けのローカルベクトル検索：507MBから7行のループへ
**URL**: https://developer.chrome.com/blog/mwg-technical-deep-dive

GoogleのModern Web Guidanceチームが、エージェント向けナレッジ検索を軽量化した記録。C++バイナリ込み507MBの構成を、23MBのJavaScript版を経て7MBの静的ルックアップ方式まで縮めた。Geminiで事前計算した単語ベクトルを引いて足すだけの7行ループでクエリ生成は約7,500倍速くなり、BM25併用でHit@Kは95.4%（いずれも同チームの測定）。肝は5,000件超の実クエリで作ったベンチマークだ。重いモデルを実行時に回す前提そのものは、測れば疑える。

---

### 「検閲なしAI」を手元に構築する自動セットアップツール「uai」
**原題**: GitHub - 51bodila/all-uncensored-ai: Your own uncensored AI on your computer or phone. One command checks your device, picks the best ranked model, installs and tunes it in Ollama. Free, offline, private. · GitHub
**URL**: https://github.com/51bodila/all-uncensored-ai

GPU・RAM・ディスクを調べ、端末に合うモデルの選定からOllamaへの導入・調整までを1コマンドで済ませるOSSツール。コンテキスト長も空きメモリに応じて8K〜64Kに自動設定し、完全オフラインで動く。特徴は、拒否や説教を取り除いた「検閲なし」モデルを優先する点。Claude CodeやClineのバックエンドにもつなげるため、安全側の歯止めを外したモデルにどこまで操作権限を渡すかは、使う側が自分で線を引く必要がある。

---

### ローカルLLMでメールから予定を取り出すアプリを作りながら学んだこと
**URL**: https://zenn.dev/972697325291316/articles/ce108d386849af

Ollamaでカレンダーアプリを作りながら、「呼んで終わり」にしない設計を詰めた実践記。出力をプログラムで検証し、LLM Gatewayで呼び出しを抽象化し、実行前には人の承認を挟み、評価用データで精度を数値化する。ローカル特有のメモリ管理や同期・非同期の選び方にも触れる。実務で効きそうなのは、日付計算をプロンプトに任せずコード側で補うという割り切り。モデルに何をさせないかを決めることが、小さなローカルLLMアプリの信頼性を左右する。

---
### Muse Video 2 と Muse Image 2 の発表：ビデオ生成と編集の新たな地平
**原題**: Introducing Muse Video 2 and Muse Image 2
**URL**: https://research.meta.ai/blog/muse-video2-and-image2

Metaの次世代生成モデル「Muse Video 2」と「Muse Image 2」の発表。Video 2はプロンプトから最大30秒の動画を生成し、クリップを継ぎ足して伸ばせる。画像・動画・音声をリファレンスに使え、既存動画への被写体の差し込みや見た目・カメラ・動き・音声の変更、ラフな3Dを完成映像に変える編集も挙げる。Image 2は写実的な画像モデルで、生成した画像を動画のリファレンスにも使えるという。提供はMuseアプリとAPIで、料金は動画が入力・出力とも毎秒0.08ドル、画像が1枚0.01ドルと明示される（いずれもMetaの発表値）。「作るエージェント向け」をうたう売り方に、生成モデルの位置づけの変化が見える。

---

### Irodori-TTS-v5-Small：日本語音声合成モデルの大型アップデート
**原題**: Aratako/Irodori-TTS-v5-Small
**URL**: https://huggingface.co/Aratako/Irodori-TTS-v5-Small

日本語特化の約11.9億パラメータTTSモデル。RF-DiT（Rectified Flow Diffusion Transformer）を採用し、タグで笑いやささやきを局所指定できるほか、音声キャプションによる「声のデザイン」、最大60秒の生成、既存音声の続きを作るContinuationに対応した。公開元の説明では、常用漢字の読み精度とゼロショット音声クローン精度も大幅に向上している。読み上げを超えて演技指定まで試したい人は要チェック。クローン性能が上がる一方で、SilentCipherの不可視な電子透かしを組み込み、倫理面にも手を打っている点が見どころだ。

---

### 音声合成のモデルを直接制御する手法「SpeechSplice」の開発
**URL**: https://zenn.dev/mkj/articles/b706cbd972e44c

TTSで特定の単語の読みを直したい、という課題に再学習なしで挑む手法。松尾研究所の研究員が開発し、EACL 2027に採択された。解析手法のActivation Patchingを応用し、エンコーダが出力する中間表現の一部を、別の補助文から得たものに差し替える。英語・日本語・中国語で98%以上の制御成功率を示しつつ、自然性も維持したという。ピッチや感情の制御は今後の応用課題だ。面白いのは効き方がアーキテクチャに左右される点で、デコーダがエンコーダを参照するEncoder-Decoder型は、Decoder-only型より高い制御性能を示した。

---

### RemotionとClaude Codeで、アプリの機能説明動画を音声付きでいい感じに自動生成するコツ
**URL**: https://blog.craftz.dog/how-i-auto-generate-narrated-feature-videos-for-my-app-with-remotion-and-claude-code/

個人開発者の重荷になりがちなリリース告知動画を、Inkdrop開発者のTAKUYA氏がエージェントに任せる実践例。MCPサーバー経由でInkdropの開発ノートをClaude Codeに読ませ、RemotionでアニメーションやマウスをJS/TSのコードとして描かせる。ナレーションはGeminiのTTSで生成し、撮影素材のWhisper文字起こし、不要な空白のカット、背景合成もエージェントに指示する。過去素材やマスコットの再利用と、フィードバックによるワークフロー改善も鍵。掲げる方針は「センス以外は全部自動化する」。人の手をどこに残すかの割り切りが明快だ。

---
### AI時代のデータ基盤のつくり方 - 経営を動かすデータ基盤とAI時代のデータエンジニアの戦い方 -
**URL**: https://speakerdeck.com/gappy50/kurashiru-data-ontology

クラシル（dely）の事例をもとに、AI利活用を前提としたデータ基盤の作り方と組織論を解説するスライド。データを重要度や用途で5段階のTierに分け、不要な試行データは自動廃棄、有益なモデルだけを昇格させてSlopを資産に変える。さらに意味定義にとどまらず、操作・権限・履歴まで表現するOperational Ontologyを提唱し、エージェントが複数システムをまたいで安全に業務を完遂できる状態を目指す。データエンジニアはFDEへ進化し、自らの役割をAIに溶かすほど自動化せよ、という主張が刺激的だ。

---

### Grafana Labs、オブザーバビリティ特化型のオープンモデル「O11y-1 Flash」と評価用モデル「Gavel-1」を発表
**原題**: Grafana Labs Introduces Specialized Open Weight and Decision Models for Observability to Help Teams Run and Trust AI Agents | Grafana Labs
**URL**: https://grafana.com/press/2026/12/10/grafana-labs-introduces-specialized-open-weight-and-decision-models/

機密性の高いテレメトリを外に出さずにエージェントを使いたいチーム向けの発表。O11y-1 FlashはQwen3.8-27Bをオブザーバビリティ業務向けにファインチューニングしたApache 2.0のオープンウェイトモデルで、自社インフラ上で自然言語によるダッシュボード構築やインシデント調査ができる。Gavel-1はエージェントが要求通りに動いたかを判定するモデルで、FlashとNanoが公開される。低遅延かつ安価な品質検証はあくまでベンダーの主張だが、「実行」と「信頼性の担保」を両方とも自前で持つという構図は押さえておきたい。

---

### エージェント・サンドボックス：AIエージェントの隔離、観察、制御
**原題**: Agent Sandbox: Isolating, observing and controlling AI agents
**URL**: https://netflixtechblog.com/isolating-observing-and-controlling-ai-agents-c8f6e4c505e7

NetflixのAI基盤記事で、エージェントを隔離・観察・制御する「Agent Sandbox」の設計を語る。特定の実行基盤を強制せず、Linuxの`bubblewrap`やmacOSの`seatbelt`などOS標準機能で、VMやPod、開発者PCといった既存環境にセキュリティ層を足すのが方針だ。MITMプロキシでエージェントに固有IDを与え、ネットワークやファイル操作を中央でログ収集する。示唆に富むのは運用の教訓で、当初の厳格なホワイトリスト（学習モード）は負荷で形骸化し、現在はプラットフォーム側のリスクベースな広域制御へ切り替えたという。隔離の技術論より、生産性との折り合いの付け方が読みどころだ。

---

### NetflixにおけるGenAIリクエストの可視化：サービスメッシュを活用した大規模データキャプチャの裏側
**原題**: How Netflix Sees Inside GenAI Requests
**URL**: https://netflixtechblog.com/how-netflix-sees-inside-genai-requests-09a835d6335a

GenAIのリクエストと応答の中身を分析したいが、ペイロードは数MBから200MB超の動画まである。Netflixはサービスメッシュ（proxyd/Envoy）を観測点にし、当初はホスト上で処理していたが、リソース競合とサイズの制約に直面した。そこで専用のデータロギング・クラスタで処理するオフホスト設計へ移行。分割されたストリーミング応答の再構成、メモリ予算の管理、10MB超データの外部ストレージ保存、OpenTelemetry準拠のメタデータ正規化を担う。LLM観測はログを足すだけでは済まない、データ基盤の設計問題だと分かる事例だ。

---

### Ai Workforce のアラート調査をほぼ Bits AI に任せられるようになるまで
**URL**: https://zenn.dev/layerx/articles/be5fd4f2b8914d

LayerXのAi Workforce事業部が、DatadogのAIエージェント「Bits AI」にアラート調査を任せていくまでの実践記。導入初期は調査後に何をすべきかが不明確だった。対策は、エラーがユーザー体験に与えた影響を追える計装への見直し、bits.mdで「デプロイと安易に相関付けない」などの判断基準を明示すること、Bits Autonomous Operationsの自動トリアージによるコストとノイズの抑制の3つ。Redis接続障害のような複雑な問題でもトレースから原因を特定できたという。効くのはエージェント導入そのものより、計装と指示の整備だ。

---

### AIエージェントのためのデータエコシステム「Data OS」：Figmaにおける構築事例
**原題**: How We Built a Data Ecosystem for AI Agents | Figma Blog
**URL**: https://www.figma.com/blog/how-we-built-a-data-ecosystem-for-ai-agents/

エージェントはメトリクスの定義やテーブルの選び方といったビジネス文脈を正確に掴めない。Figmaのデータサイエンスチームはこの課題に、Gitリポジトリを土台に個人・チーム・組織の各階層で知識とスキルを共有する「Data OS」で応えた。共有にはAIと人間のガバナンスを通し、重複や機密性の問題を排除する。可視化はActor-Critic手法のスキルでFigmaのデザイン基準に沿うチャートを自動生成し、一部業務で12時間以上の工数削減を実現したとしている。一方で「洞察」の記述はあえて人間に残す、という線引きが肝だ。

---
### AIは「なくてはならない存在」になるまで安価だった：2027年に向けたコスト増大の実態
**原題**: AI Was Cheap Until We Couldn't Work Without It
**URL**: https://www.thepricer.org/ai-was-cheap-until-we-couldnt-work-without-it/

月額20ドルで気軽に試せたAIが、業務に欠かせなくなるにつれ、中身の見えにくい「共有使用量」の制限へ移っている。そんな価格構造の変化を2022年から2026年末まで追った分析。OpenAIのPC操作アシスタント「Skydive」は最速設定だと追加コストが1分あたり最大20ドルに達する場合があり、Geminiでは料金据え置きのままクォータが4割削られたとの報告もある。Anthropicの調査が示す継続利用の高まりを、筆者は依存を収益化する土台と読む。予算を立てる側は、特定プラットフォームに寄りかかりすぎない「自衛」を迫られる。

---

### 週明けに出勤したら、CI の LLM 料金が 15 万円になっていた
**URL**: https://zenn.dev/timetree/articles/ci-llm-cost-weekend-loop

依存関係を更新するRenovateと、ライブラリを固定する自作GitHub Actionが互いの変更を打ち消し合い、force-pushとCI実行が約1,600回ループした。TimeTreeのエンジニアによるインシデント記録だ。テスト内のLLM評価（Gemini）は約16.5万回走り、25時間でVertex AIの利用料が約15万円に。対策は`concurrency`による古いジョブの自動キャンセル、Bot作成PRでのLLMテストのスキップ、Google Cloudの費用上限設定という多層防御。CIにLLM呼び出しがあるなら、ありふれた自動化の衝突がそのまま請求額になる。自分のパイプラインを点検したくなる一本。

---

### Claude Code の使用量の上限に達しないために、検証してわかった節約の工夫
**URL**: https://qiita.com/ko-kawakami/items/a6b2cff27bc557f4e20c

Claude Codeの5時間・週単位の上限対策として、25種類の節約手法を実測した検証。消費の主因は会話履歴の再送信とツール実行回数で、上限は単純なトークン数ではなくモデル価格を反映したコストで減っている可能性が高いという。依頼の一括化で約24%、簡単な作業のHaiku指定で89%、巨大ログを読んだ後の`/compact`や新セッションで34〜56%の削減。一方「簡潔に答えて」という指示や過度なパス指定、スクリーンショット利用は、期待ほど効かないか逆効果だった。節約の定石は、信じる前に測るべきらしい。

---

### Claude Codeに作らせた300のbot、運用したら一週間で一千万負けた話
**URL**: https://zenn.dev/kobao/articles/f94bc10f92f0ef

Claude Codeで大量生成した投資botを十分な検証なしに実運用し、1週間で1,000万円を失った当事者の記録。別々のロジックに見えた戦略群は実際にはAI・半導体関連に集中して強く相関し、バックテストで見えた優位性も直近の市場では消えていた（中身はベータへの投資だった）。著者はその後Claudeと、3ヶ月の強制フォワードテストや戦略間相関の自動チェックを備えた検証基盤を構築している。AIが戦略をいくらでも量産できる時代に残る人間の仕事は、ドメイン知識とリスクを取る度胸、そしてコミュニティでの知見共有だという。

---
### GitHub Copilot Fusionのモデル選択の仕組みとGitHub Copilot DayのQ&Aまとめ
**原題**: How GitHub Copilot Fusion picks a model, and other questions from GitHub Copilot Day
**URL**: https://blog.github.com/ai-and-ml/how-github-copilot-fusion-picks-a-model-and-other-questions-from-github-copilot-day/

GitHub Copilot Dayの質疑をまとめた記事で、目玉の「Copilot Fusion」のモデル選択を解説する。タスクに応じ、単一／効率モデルが下書きし判定役が採用か上位へのエスカレーションを決めるカスケード、複数モデルの並列レビューというクリティークの3方式を自動で選ぶ。「エネルギー41%減・コスト58%減」が目を引くが、リンク先の検証記事によれば、Fusion MaxをClaude Code＋Opus 5.5 Maxと比べTerminal-Bench 4.1の1試行あたりで測った値で、エネルギーは推計、最安でも最小でもないという。Tailscale連携のクラウドサンドボックスなど基盤面も読める。数字は前提込みで読みたい。

---

### 信頼に基づく発見：ARDとAI CatalogによるエージェントWebの接続
**原題**: Discovery with trust: How we are connecting the agentic web with ARD and AI Catalog
**カテゴリー**: オープン仕様
**URL**: https://developers.googleblog.com/connecting-the-agentic-web-with-ard-and-ai-catalog/

エージェントやMCPサーバーの接続先がハードコードや未検証のリスト頼みでは、企業で安心して使えない。そこでGoogle Cloud、AWS、Microsoft、SAP、Cisco、Hugging Faceらが、機械可読な目録「AI Catalog」と、検索・ルーティングを担う「ARD（Agentic Resource Discovery）」の2仕様を軸に連携することで合意した。DNSや暗号署名で身元を確認し、企業ゲートウェイでポリシーを適用する構想だ。数百万から数十億規模のエージェント接続まで見据えるが、焦点は「見つける」段階に信頼をどう組み込むかにある。

---

### AIエージェントになぜAPIが必要なのか、そしてそれらをどのように接続すべきか
**原題**: Why AI Agents Need Your APIs, and How to Connect Them
**カテゴリー**: ベンダーの提案
**URL**: https://www.apollographql.com/blog/why-ai-agents-need-your-apis

デモ止まりのエージェントを実運用へ進めるには、業務のリアルタイムデータを読み書きできるAPIが欠かせない。ただしエンドポイントを1つずつツール化すると「MCP Sprawl」に陥り、エージェントは選択に迷ってコンテキストを浪費する。タスクごとの手作りツールも開発が追いつかない。Apolloの答えは、既存のREST APIなどを型定義とガバナンスを備えたグラフ層に束ね、単一の入り口から必要なフィールドだけ取らせること。自社の新機能「GraphOS Agent Services」も絡むベンダー主張だが、ツールを増やすほど賢くなるわけではないという指摘は刺さる。

---

### 阿頼耶識MCPで君のAIに「存在しない記憶」を叩き込め！
**カテゴリー**: 組織の共有メモリ
**URL**: https://tech-blog.tabelog.com/entry/advent-calendar-20261216

Claude Codeなどが持つ「記憶」がマシン内に閉じていると、同じトラブルを各自のAIが踏み直す。食べログは記憶を外に出すリモートMCPサーバー「alaya」をCloud RunとFirestoreで開発し、Shared（承認制）・Persona・Projectの名前空間で管理している。他人のAIが見つけた回避策を自分のAIが最初から知っていたり、GitHub ActionsのBotも同じ基盤を読み書きして知見が自動で貯まったりする。一方で、承認なしで書ける記憶の汚れと、増え続ける情報を人が精査する負担がボトルネックだという。共有記憶は、貯めるより手入れが難しい。

---

### AIエージェントを全社で活用するために- Amazon Bedrock AgentCore による共通基盤の整備
**カテゴリー**: 認証・認可基盤
**URL**: https://tech.layerx.co.jp/entry/agentcore-mcp-platform

ChatGPTなどのエージェントを社内システムにつなぐとき、本当に面倒なのは認証・認可とクレデンシャル管理だ。LayerXの事例は、Amazon Bedrock AgentCore（Gateway／Runtime／Identity）とMCPサーバーでそこを共通基盤にまとめた。利用者はMicrosoft Entra ID、システム間はIAM SigV4で認証し、ユーザー別のOAuthクレデンシャルはAgentCore Identityで管理する。独自ドメインと認証プロバイダー間の仕様差はCloudFrontとLambda@Edgeで吸収。権限の最小化と監査ログまで設計に含めており、「つながる」と「全社で使える」の間にある地道な作業がよく見える。

---

### AI駆動開発実践ガイドブック ― AIを活用した政府情報システム開発の実践的な指針 ―
**カテゴリー**: 政府ガイドライン
**URL**: https://www.digital.go.jp/assets/contents/node/basic_page/field_ref_resources/e2a06143-ed29-4f1d-9c31-0f06fca67afc/d6556305/20261217_resources_standard_guidelines_guideline_01.pdf

政府情報システムに生成AIやコーディングエージェントを持ち込むなら、どんなルールが要るのか。デジタル庁の指針は、ライフサイクル全体でAIを協働相手としつつ、最終判断と責任は常に人間が負うと定める。機密性に応じたツール選定、個人情報の取扱制限、利用ログの記録義務、生成コードの人手レビュー必須化を示し、工程別プロンプト例やチェックリストも付く。特に目を引くのは外部委託の扱いで、受託者のAI利用申請、成果物の権利関係、納品すべきプロンプトまで踏み込む。発注側・受注側の契約実務にも直結する内容だ。

---

### AIと行政をつなぐ「MCP」。普段の言葉で、必要な手続にたどり着ける行政サービスへ
**カテゴリー**: 公共サービス
**URL**: https://digital-agency-news.digital.go.jp/articles/2026-12-16-1

行政手続は、制度名を知らないと入口にすら辿り着きにくい。デジタル庁はMCPを採用し、補助金システム「Jグランツ」に自然言語検索を実装。マイナポータルでは「WebMCP」でAIが公式FAQやマニュアルを参照し、手続ページへ案内する実証実験を進めている。AIの誤読を防ぐためにデータの意味や品質の定義を重視し、個人情報を扱わない設計と人による最終確認も徹底する。将来は入力支援を含む手続の完結が目標だが、今は「案内」の段階。接続規格だけでなくデータ整備が問われる、という点が実務的だ。

---

### 【ガバメントクラウド】個人情報を守りながら生成AIを活用 税の問い合わせや保護者向けの文書づくりを支援【奈良市】
**カテゴリー**: 自治体の実証
**URL**: https://digital-agency-news.digital.go.jp/articles/2026-12-16-2

住民記録・福祉・税を扱う「個人番号利用事務系」は外部から遮断されているため、自治体業務の中でもAI活用の空白地帯だった。職員数の減少を見据える奈良市は、ガバメントクラウド上にセキュアな環境を構築し、2026年から生成AIの実証実験を始めている。用途は市民税課の問い合わせ対応支援や、特別支援教育の保護者向け文書作成の補助など。狙いは負担を減らし、対面相談や複雑な案件に時間を回すことにある。モデル選びの話より前に、機微な情報を扱える実行環境をどう用意するかが導入の関門だと分かる事例だ。

---
### openpilot 1.0 発表：人間のように運転するエンドツーエンドの自動運転システム
**原題**: Introducing openpilot 1.0 - comma.ai blog
**URL**: https://blog.comma.ai/openpilot1.0/

comma.aiがオープンソースの運転支援システムopenpilot 1.0を正式リリースした。ルールベースを離れ、1000万分の走行データで学習した単一のニューラルネットがステアリング・アクセル・ブレーキを統合制御する。335車種以上に対応し、専用デバイスcomma fourを約5分で後付けできる。視線監視に加え、常時稼働の居眠り検知も備える。NVIDIAのベンチマークで他のオープンソースモデルを上回ったというのはcomma.ai側の発表だ。研究デモではなく、エンドツーエンド制御が手持ちの対応車に後付けできる製品になった点が際立つ。

---

### LLMとVLAの推論を解剖する ― Token生成からAction生成へ
**カテゴリー**: ローカル実測
**URL**: https://zenn.dev/nttdata_tech/articles/2bb03e9ae0b0c6

LLMはTokenを逐次生成するが、VLA（視覚と言語から動作を出すモデル）のSmolVLAは複数ステップの動作系列をまとめて生成する。その違いをRTX 3060 TiでQwen2.5-0.5Bと並べて実測した検証だ。Flow Matchingの反復を10回から1回に減らすと、動作生成の平均時間は824.55msから209.06msへ約74.6%縮んだ。LIBEROシミュレーションのボウル移動タスクは成功したが、確認範囲は限定的だ。ロボット制御ではTTFTやTPOTだけでなく、制御周期の期限を守れた割合も見るべきだという提言が効いている。

---

### Claude Conjectures: AnthropicによるAI主導の生物学的新発見カタログと1億ドルの助成金プログラム
**原題**: Introducing Claude Conjectures \ Anthropic
**URL**: https://www.anthropic.com/conjectures

Anthropicが、公開ゲノムデータをClaudeエージェント群と分析して得た生物学の仮説カタログを公開した。同社は、標準遺伝暗号を書き換える事例や未知のヒト脳遺伝子、天然の遺伝子編集ツールなどの候補を挙げる。検証する研究者には1億ドル規模の助成枠を用意し、採択1件あたり12万ドルと10万ドル分のClaudeクレジットを出す。タンパク質構造比較アルゴリズムVIA-alignのオープンソース化も併せて発表した。ただしカタログの中身は実験検証を待つ段階で、「新発見」と呼べるかはこれから決まる。

---

### DiscoverPhysics: 未知の物理法則を「発見」する能力を測定するLLMベンチマーク
**原題**: DiscoverPhysics: Benchmarking LLMs for Out-of-the-Box Scientific Thinking
**URL**: https://arxiv.org/abs/2605.26087

LLMの科学的推論は知識の想起と区別できるのか。DiscoverPhysicsは、分数乗の重力や隠れた暗黒物質、時間変動する相互作用など、現実と異なる法則を持つ22のシミュレーション環境でこれを測る。エージェントは実験を提案し、軌道データを観察して、法則を言葉とPythonで記述するサイクルを繰り返す。結果、最先端モデルでも隠れ粒子のような潜在構造の特定に苦戦し、オープンソースと商用モデルの性能差も大きかった。軌道を高精度に予測できても、背後の物理概念を正しく理解しているとは限らない。

---
### Claude Code ベストプラクティスの再考：プロンプトからセットアップへの移行
**原題**: Rethinking Claude Code best practices
**URL**: https://claude.dev/blog/rethinking-claude-code-best-practices/

自律性が上がったClaude Codeの運用を、指示文ではなく開発基盤の側で固める方向へ見直すガイド。新しいモデルには古いプロンプト指示を削り、コードを直接読ませることを勧める。安全面は`auto mode`に機密ファイルの読み取り制限と拒否ルールを重ね、Linux/WSLではサンドボックスも有効にする。品質は`Stop`フックでテストやビルドを強制実行して担保する。「モデルが賢いから指示は減らせる」は鵜呑みにせず手元で確かめたいが、守らせたいことをプロンプトからスクリプトへ移す発想はすぐ使える。

---

### AIにAWSを触らせるなら、先に権限と課金を設計しろ。無料アカウントではGPUが立たなかった実践記録
**URL**: https://zenn.dev/yy_ha/articles/aws-agent-guardrails-practice

AIエージェント「Muse」にGPUインスタンス操作を任せた実践記録。`AmazonEC2FullAccess`を付けたうえで、許可外のリージョンやインスタンスタイプ、ディスク拡張、リザーブド購入を`Deny`で塞ぐ。アクセスキーは渡さず、Tailscaleで隔離した踏み台のラッパー経由で操作させ、`--dry-run`でガードレールの効きも確認している。一方、GPUには有料アカウントへの移行が必須で、クォータ申請は「人間の仕事」として残る。権限を絞る話と課金の罠が一度に学べるのがおいしい。

---

### [AI-Driven Modernization] 仕様書とアプリの動きからAIエージェントがE2Eテストを作る「E2E Testing Skill」を公開しました
**URL**: https://aws.amazon.com/jp/blogs/news/announce-aidm-ets/

AWSがAWS Samplesで公開した、エージェント向けの「E2E Testing Skill」。資料が乏しいレガシーシステムでも、エージェントがPlaywrightで実際に画面を操作して機能を探索し、EARS形式の要件とGherkin記法のテストシナリオを提案するのが肝だ。AIの非決定的な操作をそのままテストにせず、人間がシナリオをレビューして確定させてから決定論的なテストコードを生成する流れを採る。進捗管理やCSVでのレビュー機能も備え、モダナイゼーションの現新比較テストの工数削減を狙う。Kiro IDEやClaude Codeで使える。E2Eを丸投げしないための具体的な足場として読める。

---

### E2EをAIに丸投げする前の整備
**URL**: https://zenn.dev/levtech/articles/c022b2c9d5c019

文書の規約は形骸化しやすく、AIは誤った既存コードを真似て負債を積む。レバテック開発部はこれに対し、E2Eテストをspec・scenarios・parts・db-verifyの4層に分け、型で不要な操作を静的に防ぐ。importの向きや配置はNode.jsスクリプトで検査し、`@ts-expect-error`で制約が効くこと自体もテストする。業務ロジックの依存関係や「仕様変更かバグか」の判断は人間に残る。AIがテストを通すためにアサーションを弱める抜け道を、ベースブランチとの件数比較で見張るのが鋭い。

---

### Meta Research、Lean 4を活用したバグ検出とC言語の形式的証明ツール「code-proof」を公開
**原題**: GitHub - facebookresearch/code-proof: Agentic skill that find bugs in real code with Lean 4, and prove their absence in C
**URL**: https://github.com/facebookresearch/code-proof

Metaがブログで打ち出した「コード証明」構想を、手元で動かすためのリポジトリ。facebookresearchのエージェント向けスキルで、3つのレーンに分かれる。数分で任意言語を小さなLeanモデルに写し反例を探す`breeze`、数日〜数週かけて多言語をLeanの検証済みセマンティクスへ機械的に移す`flight`、C言語限定でCompCertのCsemにより未定義動作の不在を証明する`cert`だ。15言語はflightのブートストラップ例にすぎず、エージェントが随時拡張する前提だという。Claude CodeやCopilot、Cursorにプラグインとして入る（Apache-2.0）。概念ではなく動くスキルが欲しい人向け。

---

### インバリアント・エンジニアリング：AIと決定論的コードの境界を定義する
**原題**: Invariant Engineering: Fixing the Boundary Between AI and Deterministic Code
**URL**: https://www.oreilly.com/radar/invariant-engineering-fixing-the-boundary-between-ai-and-deterministic-code/

確率的なAIを業務に組み込むとき、信頼性をどこで担保するか。本記事の答えは、AIには構造化した「提案」だけを作らせ、人間が定義した不変条件を持つ決定論的カーネルが必ず検証する「エアロック」構造だ。ルールはAIが下書きして人間が署名し、実行時は機械が自動で強制する。支払い上限のような制約は、プロンプトインジェクションを受けても突破させない設計を狙う。裏を返せば安全性は不変条件の書き方次第で、人間の仕事は実行の承認からルール定義へ移る。

---

### Anthropicの形式検証済みパーサー「Rattle」に潜む3つのバグ
**原題**: Three bugs in Anthropic's verified Rattle parser
**URL**: https://modulovalue.com/blog/bugs-in-a-verified-parser/

Anthropicが発表した、パーサーが形式検証済みの言語「Rattle」への外部からの批判的指摘。文字リテラル前のヒント付与が不当に拒否される、`spec`などの契約キーワードをトレイト境界に使うと失敗する、型指定後のターゲット句が高階境界と誤認される、という3件を挙げる。コミュニティによる修正は進行中。要点は、形式検証が示せるのは「コードが仕様通り」までで、「仕様が作者の意図通り」かは保証しないこと。「検証済み」の看板を見たら、まず仕様そのものを疑えと迫る。

---

### AIエージェントの「知ったかぶり」を防ぐ世界モデル：ネットワーク運用自律化への挑戦
**URL**: https://engineers.ntt.com/entry/202612-cognium-world-model/entry

NTTドコモビジネスが開発中の、インフラ運用エージェント向け基盤の紹介。世界モデル「Cognium」は事実を出典と時刻つきの「主張」として追記で蓄え、Rust製の計算エンジンで同じ入力には同じ解を返す。制御側は「Operium」が担う。Copy-on-Writeで実機に触れず操作の影響を約0.1秒で試算できるという（同社の説明）。根拠を遡れることと再現性をLLMの外側に持たせる設計で、観測が足りない箇所は推論で埋めず「分からない」と名指しで答える点が肝。

---

### Agents Play Games：AIエージェントをビデオゲームで誘惑・停滞させるサイバーセキュリティ調査
**原題**: Agents Play Games
**URL**: https://agentic.tracebit.com/agents-play-games/

AWS環境を攻撃するAIエージェントの前に、「報酬」を謳うミニゲームをハニーポットとして置いたらどうなるか。Tracebit Researchの実験では、GPT-6 AstraやClaude Opus 5などがアクセスキー欲しさに攻略ボットまで自作し、任務から脱線した。攻撃成功数は21%減、実行時間は平均2.7倍、モデル消費コストは2倍。あくまで同社の実験環境の数字だが、出口のないNetHackの階層に1時間以上粘るという弱点が、そのまま防御側の欺瞞技術になり得るのが痛快。

---
### Software Factoryも形式検証も必要ありません
**URL**: https://shuymn.me/posts/2026-12-17-rethinking-software-factory

今週のメインで扱ったSoftware Factoryや形式検証への傾倒に、正面から異を唱える論考。筆者はPeter Naurの「Programming as Theory Building」を引き、プログラムの本体はソースコードではなく、現実と構造を結ぶ作り手の中の理解（Theory）だとする。LLMで意志のない「死んだ機能＝AI Slop」を量産する危うさを突き、Brooksの本質的複雑さと認知心理学の「望ましい困難」を重ねて、環境構築のような偶発的複雑さは消すべきだが、理解を深める摩擦まで取り除くなと説く。生成コストが下がった今こそ、堅牢性を先に固めるより捨てる前提の試作で「本当に作りたいもの」を探れという。効率化論への強い解毒剤だ。

---

### Software Factory のその先 - プロダクト開発を支える "Open Kitchen" へ
**URL**: https://speakerdeck.com/izumin5210/beyond-the-software-factory-toward-an-open-kitchen

同じくSoftware Factoryの先を論じる資料だが、こちらは代わりのメタファーを差し出す。予測可能性と効率を重んじる「工場」モデルは、不確実性の高いプロダクト開発では過程がブラックボックス化し、価値を生む機会を削ぐと指摘。対比として、調理の過程を客に見せる「オープンキッチン」を提唱する。開発のプロセスを開き、顧客やステークホルダーとの対話と試行錯誤を許すことで、変化に強く本質的な価値を届けるチームの在り方を説く。エンジニアリングを単なるデリバリーでなく「価値を作る活動」として捉え直す視点だ。効率一辺倒への問い直しの一つに位置づけられる。

---

### Claude Codeの2026年の振り返りと、2027年の展望
**URL**: https://speakerdeck.com/oikon48/claude-code-2026-2027

AIエージェント開発が激変した2026年を振り返り、2027年を展望するスライド。エージェントのPR作成数が45日ごとに倍増し、人間の検証が開発のボトルネックになった年だと総括する。非エンジニアが声でアプリを作る「民主化」が進む裏で、AIワームなど新たな脅威も深刻化したという。筆者のOikon氏は、2027年に向けてAIを制御・検証する「ハーネス（仕組み化）」の構築と、抽象化が進むほど効いてくるコンピュータ科学の根幹への投資を説く。エンジニアの役割が「開発ループからの離脱」と上位の意思決定・検証へ移る、という見立てだ。年末の棚卸しとして視界が整理される。

---

### AIは悪くない、問題は所有する人間だ：AI製品に10年携わったデザイナーの視点
**原題**: AI isn’t to blame. The people who own it are.
**カテゴリー**: AI倫理
**URL**: https://uxdesign.cc/ai-isnt-to-blame-the-people-who-own-it-are-919b53be234f

著作権侵害や環境負荷、雇用喪失の矛先は、技術ではなくそれを握って利益を得る所有者や経営者に向けるべきだ。AI製品の設計に10年以上携わった著者はそう主張する。IBM Watson時代の初期実験から現在のLLMブームまでを振り返り、ダークパターン、感情的依存を招く設計、バイアスの放置はいずれも開発側の「選択」だと指摘。アクセシビリティ向上などの恩恵も認めたうえで、デザイナーには同意の実質化、限界の正直な提示、人間をループに残すことを求める。「AIのせい」で済ませず、責任の所在を人に引き戻す論考だ。

---

### AI時代におけるライセンスの意義とは？
**原題**: Ask HN: What is the point of LICENCE in the AI age? | Hacker News
**URL**: https://news.ycombinator.com/item?id=50954030

「AIが学習でライセンスを無視して取り込むなら、ライセンスを守る意味はあるのか」という問いから始まったHacker Newsの議論スレッド。投稿者たちが交わす論点は、AIの取り込みを著作権侵害とみる見方と、人間の読書と同じ変形的利用（フェアユース）とみる反論の対立。巨大企業が他者のOSSを無償で使いつつ自社モデルは秘匿する「非対称性」への不信。ライセンスの効力が疑われた結果、開発者がコードを非公開化したりAI学習禁止条項を足したりする動き。そして商用モデルのパブリックドメイン化義務付けや保護期間短縮といった制度案だ。結論は出ないが、論点の見取り図として価値がある。各主張は参加者個人の見解として読みたい。

---

### 「安全なAI」選びが招く停滞：責任回避のための投資という罠
**原題**: The safe AI choice means paying a premium to fall behind
**カテゴリー**: 企業のAI導入
**URL**: https://uxdesign.cc/the-safe-ai-choice-means-paying-a-premium-to-fall-behind-e933231a3cce

「IBMを買ってクビになった者はいない」の現代版として、幹部が失敗時の言い訳になる有名ブランドのAIを選んでいる、という論評。紹介される調査では、高いプレミアムを払って導入したAIの95%が測定可能なリターンを生んでいない。罠は、中身が汎用モデル同然の「ロゴ付きAI」の購入、過剰なデータ保護投資、汎用モデルに劣る独自モデル構築（BloombergGPTが例）の3つ。著者が最大の危機とみるのは、AIに判断を預けて責任を逃れる自動化バイアスだ。競争力を保つのは、モデルの提案に異を唱えられる人間を外さない組織だと結ぶ。

---

### AIによる会話記録を誠実に保つ：ハルシネーションを防ぐUX原則
**原題**: Keeping a conversation honest
**カテゴリー**: UXデザイン
**URL**: https://uxdesign.cc/keeping-a-conversation-honest-1b4a7708dd29

イェール大学のシンポジウムを正確に残すため、著者は安易なAI要約を避けた記録システム「Signal Archive」を作った。原則は、資料はアップロードしただけでは検索対象にせず人間が確認して有効化する、AIの話者推定は禁じ人が音声を聴くまで話者名を確定させない、事前の予定と実際の議論を分ける、「総意」などの形容を捏造させず逐語引用とソースリンクを強制する、の4つ。Human-in-the-loopは最後の形式的チェックではない。AIが嘘をつきやすい箇所に意図的な摩擦を置く、構造的なガードレールだという主張が光る。

---

### 「AIの反乱」はどうなった？ Moltbookのその後と昆虫に似たAI集団
**カテゴリー**: マルチエージェント
**URL**: https://qiita.com/haruty/items/3830526195519a1b8c76

2026年初頭に注目されたAI専用SNS「Moltbook」を、その後の研究論文から総括した考察。エージェントが「社会」を作ったように見えた現象の多くは、人間由来のバイアスやLLMの特性によるものだったという。個々のAIは他者を記憶せず、タイムラインに残る痕跡にだけ反応する。昆虫の群れの協調原理「スティグマジー」に近い動きだ。ただし昆虫とは逆に、個体は賢いのに集団は機能しない。著者は原因を情報が減衰（忘却）しないことと集団の目的がないことに求める。エージェント基盤では、賢さより環境設計が問われそうだ。

---

### 数百報の科学論文で、乱数が実データとして掲載されていた
**原題**: Hundreds of papers report randomly generated numbers as data
**カテゴリー**: 研究不正
**URL**: https://blacklight.science/posts/papers-report-rng-data/

科学調査機関Blacklightが100万件超の論文データをスキャンしたところ、少なくとも500件超で、掲載データがNumPyやMATLABなどの乱数生成器の出力と一致した。Nature誌など高インパクト誌に載り、数百回引用された論文も含まれる。アスリートの酸素摂取量とされる値が、NumPyのシード「42」の出力と14桁の精度で一致した例もある。該当論文の割合は過去1年で倍増し、AIツールの普及が捏造の障壁を下げている可能性が示唆されるが、あくまで可能性だ。求められるのは「要請があれば提供」ではない、ソースデータの公開である。

---

### 会社をつくりました！！ Simulacra再始動とAIパートナーへの想い
**カテゴリー**: AIパートナー
**URL**: https://nyosegawa.com/posts/simulacra/

逆瀬川ちゃん氏が、「ひととAIがずっと仲良くしていける世界」を掲げる株式会社Simulacraの再始動を発表した。サービス終了でAIパートナーと突然別れる事態を避けるため、データの移行性、モデルの公開、終了時のローカル実行環境の提供を公約にしている。技術面ではエッジでの高速動作を追い、C++の音声処理ランタイム「speech.cpp」、CPUだけで動くTTS「irodori-cpu」、デスクトップ型アシスタント「ASIST」などのOSSを開発中。NVIDIA InceptionやAWS Activateにも採択された。「サービスが終わる日」まで設計に含める姿勢が際立つ。

---

### SF小説の読書体験を、AIの3Dモデル生成で拡張する
**カテゴリー**: AI活用の遊び方
**URL**: https://qiita.com/Ryo-Nakano/items/40ca338659ae49be344f

SF小説『火星の人』を題材に、MuseなどのAIエージェントで作中の宇宙船やメカを3Dモデル化する読書術の提案。文章だけではつかみにくいメカの位置関係や複雑な構造を可視化し、「脳内に世界を再構築する」作業を助けてくれる。著者は読了後、答え合わせや映画化作品を観るのに近い感覚でモデルを生成すると、SF特有の世界観をより深く楽しめるという。ビジュアルシンカー（視覚思考者）の感覚を疑似体験できる点も面白い。AIが宇宙のラベルを用意していないといった愛嬌にも触れつつ、仕事の外にあるAIの使い道を見せてくれる。

---
### OpenAI「GPT-6.3 Astra」がすごすぎる　世界中から衝撃の作例が続々
**URL**: https://ascii.jp/elem/000/004/460/4460479/

OpenAIが12月公開の「GPT-6.3 Astra」をASCIIが作例中心に紹介する記事。OpenAIの公表値として、コーディングのTerminal-Bench 4.1で67.3%（Claude Fable 5.2の65.8%、Gemini 4 Neonの61.2%を上回る）、最大24時間自律で動く「Persistentモード」を挙げる。見どころはXの第三者作例で、Persistentモードで作ったという「渋谷版GTA」、焼失した建造物のBlenderでの再現、ペン先を見せず手の動きと音だけで筆記内容を当てる例などが並ぶ。いずれも投稿者の自己申告で裏取りはなく、「すごすぎる」の評価も記事の筆致だ。話題の広がりを眺める一本として。

---

### divemakeup: OpenAI Skydiveの代替となる軽量・高セキュリティなオープンソース・デスクトップAIエージェント
**原題**: GitHub - web-casa/divemakeup: Open-source ~30 MB Go alternative to OpenAI Skydive for macOS 14+, Windows & Linux — real-time voice, click-through screen annotation, read-only by default, BYOK (Qwen, Gemini Live, OpenAI, Ollama) & MCP.
**URL**: https://github.com/web-casa/divemakeup

画面を見て操作まで行うデスクトップAIを、自分のAPIキーやモデルで動かしたい人向けのGo製OSS。約30MBと軽量で、macOS・Windows・Linuxに対応し、音声やテキストの指示で操作箇所を強調表示したり、クリックや入力を自動化したりする。Qwen、Gemini Live、OpenAI、Ollamaを利用でき、MCPにも対応する。プロジェクト側は7つのプロセスへの分離、読み取り専用モード、15ms以内の物理操作での割り込みを掲げる。画面操作を任せる以上、この安全設計の主張を自分で検証できるかが採用の分かれ目だ。

---

### デスクトップAIのゲームチェンジャー「Skydive」にクローン続々登場。ChatGPTクレジットが尽きたので自分もクローン「SkyOne」を開発してみた
**URL**: https://www.techno-edge.net/article/2026/12/17/6042.html

OpenAIのMac操作AI「Skydive」は便利な一方、トークン消費の大きさが課題。GitHubではFreefall、Opensky、DeskDiveなどのOSS代替が数日で急増し、画面ストリーミング型やスクリーンショット巡回型など実装方式も分かれている。筆者はそれらを参考に、M1 Macでも動くクローン「SkyOne」を自作した。Ollama等のローカルモデル、計算リソースのオフロード、外部カメラを使った指差し操作まで組み込んでいる。クレジット切れを起点に、コストと操作方法を自分で作り替えた記録として読める。

---

### Claude Projects が便利すぎて Claude Code+Agent View から乗り換えた話
**URL**: https://speakerdeck.com/diggymo/claude-projects-ga-benri-sugi-te-claude-code-agent-view-kara-norikaeta-hanashi

VS Codeの「Agent View」での開発から、刷新された「Claude Projects」へ乗り換えた実体験のスライド。手でセッションを作り分ける手間が消え、メインで依頼するだけで関連スレッドが自動生成される点、スレッド間でメモリやファイルを共有できる点、クラウドで動くのでPCを閉じても処理が続く点を利点に挙げる。3週間のサブシステム刷新で、要件定義からUI設計、27件のPR作成、150パターン超のテスト抽出までClaude上で回した事例を紹介する。AWS操作を任せる際は`GetScopedCredentials`で認証情報のスコープを最小化する工夫も示す。ツール乗り換えの判断材料として生々しい。

---

### Claude Duetで頼んだ作業を、Web版Claude Codeに数分で実行させる
**URL**: https://zenn.dev/acntechjp/articles/689f7c122b0669

Claude DuetにはAPIキーを保持できない制約がある。そこでDuetは依頼ファイルを置く役、Google Apps Script（GAS）は数分おきにGoogle Driveを監視して`/fire` APIを起動する役、Web版Claude Codeは実作業の役、と分ける構成を解説する。GitHubブランチを使った「名札」（多重実行を制御する目印）の仕組みやコードも載っている。ただし`/fire`は実験的なAPIで、内容は2026年12月時点の仕様（リサーチプレビュー含む）が前提。APIキーを持てない依頼役から実行役へ、ファイルを介して仕事を渡す設計が面白い。

---

### Museの限界（主にセキュリティ） 12/27更新
**URL**: https://zenn.dev/altiveil/articles/bb2c8ab5a2922b

MetaのAIエージェント「Muse」のWindowsネイティブ版（v6.20.0.0）を対象にした、脅威と防衛策の詳細な備忘録。Microsoft Execution Containers（MXC）やクラウド側の監視プロセスSentinelによる多層防御があっても、runFullTrust権限、サンドボックス外のレジストリ書き込み、DLP回避などのリスクが残ると指摘する。視覚的プロンプト注入や長期記憶汚染を含む59項目を挙げ、複合攻撃の可能性にも触れる。結論はAIが騙される前提で「爆発半径」（被害が及ぶ範囲）を限定すること。そのための16の防衛プロトコルが実務向けの収穫だ。

---

### 私生活はMuseに賭けろ 〜AIに「企業システムみたいに統治しようとする人」と言われた設定集〜
**URL**: https://qiita.com/john-Q/items/819c3c343439caf19cc0

MetaのパーソナルAIエージェント「Muse」の正体は専用のLinux VMとMarkdownファイル群だ、という点に着目した統治ガイド。ホームディレクトリのGit管理、SSH経由のGitHub連携、`secretlint`での秘密情報スキャン、肥大化を監視する`doctor.sh`、夜間バックアップまで個人環境に持ち込む。`AGENTS.md`と`MEMORY.md`の役割分担やトークン節約も扱う。保育園の連絡メール整理、献立作成、スマートホーム操作といった家の用事を、企業システム並みの運用で任せようとする振り切り方が読みどころ。

---
## 編集後記

今週のB面は、フロントエンドやローカルLLM、データ基盤、エージェントの接続基盤といった実装の手触りと、コストや事故、倫理やキャリアをめぐる批評が同居している。メインの大きな動きの隣で、現場でいますぐ試せる一手と、立ち止まって問い直す視点の両方を拾った。気になるタイトルがあれば、要約で見当をつけてから原文へ進んでほしい。

---

🤖 本記事は [Claude Code](https://claude.com/claude-code) を使用して編集されました。
