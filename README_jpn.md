<!-- =============================================================================
HYDRA-UMC-DASHBOARD-AI - Statistical summaries and anomaly highlights for the STUDIO web dashboard
Copyright (C) JuanenRac (Electro Hobby 3D) <electrohobby3d@gmail.com>
GPL-3.0-or-later - see LICENSE
============================================================================= -->

<p align="center">
  <img src="images/HYDRA_UMC_BANNER.svg" alt="HYDRA-UMC-DASHBOARD-AI banner" width="100%">
</p>

# 🧠 HYDRA-UMC-DASHBOARD-AI

<p align="center"><a href="README.md">🇺🇸 English</a> | <a href="README_spa.md">🇪🇸 Español</a> | <a href="README_fra.md">🇫🇷 Français</a> | <a href="README_ita.md">🇮🇹 Italiano</a> | <a href="README_deu.md">🇩🇪 Deutsch</a> | <a href="README_zho.md">🇨🇳 简体中文</a> | 🇯🇵 <b>日本語</b> | <a href="README_por.md">🇵🇹 Português</a></p>

### 📈 STUDIO Web ダッシュボード向けの統計サマリーと異常ハイライト(言語モデルなし)

<p align="center">
  <img src="https://img.shields.io/badge/License-GPL%203.0--or--later-blue.svg" alt="GPL 3.0 or later">
  <img src="https://img.shields.io/badge/Stack-React%20%2F%20Vite%20%2F%20TypeScript-61DAFB.svg" alt="Stack">
  <img src="https://img.shields.io/badge/Feature-AI%20Insights-blueviolet.svg" alt="Feature">
  <img src="https://img.shields.io/badge/Tests-317%20passing-2ea44f.svg" alt="Tests">
  <img src="https://img.shields.io/badge/Version-0.3.0-0f6cbd.svg" alt="Version">
  <img src="https://img.shields.io/badge/Maturity-functional-0F6CBD.svg" alt="Maturity">
</p>

---

> **誠実性チェック - 今日実際に動くもの:** トレンド要約統計（`lib/summary.ts`）、AI プロバイダーゲートとその誠実な統計フォールバック（`lib/aiProvider.ts`）、外部契約ガード、本物の HTTP クライアント（`api/datalakeClient.ts`、`api/anomalyClient.ts`）、およびパネル単位のレンダリング失敗の分離（`components/ErrorBoundary.tsx` - 1つのパネルのレンダリングでのクラッシュは、アプリ全体をアンマウントすることなく、そのパネル自身のカード内に封じ込められる）は本物であり、149件の通過する Vitest テストで検証されている（`npm test` - `summary.test.ts`、`aiProvider.test.ts`、`anomalyClient.test.ts`、`datalakeClient.test.ts`、`TrendSummaryPanel.test.tsx`、`ErrorBoundary.test.tsx`）。CM5 向けの静的ファイルサーバー（`scripts/serve_static.py`）には独自の11件の通過する `unittest` テスト（ディレクトリ一覧なし、堅牢化ヘッダー、アイドル接続のタイムアウト、パストラバーサルなし）がある。本リポジトリのどこにも本物の LLM ベースの AI プロバイダーは存在しない - `aiProvider.ts` のゲート自体は本物だが、今日表示されるすべてのナラティブは `NO_PROVIDER_CONFIGURED` の統計フォールバックであり、そのように明確にラベル付けされている。トレンド予測は95 %の範囲付きの短期的な直線近似（`lib/forecast.ts`）であり、機械のモデルではない。最適化のヒントは完全に構想段階であり、コードはまだ存在しない。異常ハイライト機能は HYDRA-UMC-ANOMALY-DETECTOR 自身の既に適合済みのベースラインを確認するだけであり、自らベースラインを適合させることは一切ない。これまでに実際に出荷された内容は `CHANGELOG.md` を参照。

---

> **安全性とセキュリティの現状:** このエコシステムは認証された安全システムではありません。ハードウェアの E-STOP 経路、ファームウェアが強制する制限やインターロックはまだありません。動作コマンドで実機が動いたのは 3D プリンターとピックアンドプレース機だけで(CNC やレーザーは未実施)、ここでの停止はいずれも安全機能ではありません。ファームウェアイメージは CRC-32 と Ed25519 署名で検査し、リリースビルドは公開済みの開発用鍵を拒否します(リレーの先の URTC のブートローダーは共有鍵を使わなくなりました。メイン基板が公開鍵の表に対して Ed25519 のレコードを検証し、拡張ボードはメイン基板がそのイメージ自体を確認した場合にだけイメージをインストールします)。TLS と相互 TLS は任意で、既定では無効です。独自基板はまだ実装も試験もされていません。ここに書かれた内容を人の安全のために頼る前に、[セキュリティベースライン](https://github.com/JuanenRac/HYDRA-UMC-DOCS/blob/main/docs/SECURITY_BASELINE.md)と[脅威モデル](https://github.com/JuanenRac/HYDRA-UMC-DOCS/blob/main/docs/THREAT_MODEL.md)をお読みください。

---

## 📋 ひと目で

| | |
|---|---|
| バージョン | `0.3.0` |
| 成熟度 | 機能する |
| テスト | 317 (`npm test`) |
| 技術 | TypeScript/React / Vite |
| 対象 | HYDRA-UMC セルの Raspberry Pi CM5 |
| 実機での確認 | 対象外：ここにあるものはハードウェア上では動きません |

**移動：** [概要](#-概要) · [アーキテクチャ](#-アーキテクチャ) · [セキュリティと安全](#-セキュリティと安全) · [インターフェース](#-インターフェース) · [設定](#-設定) · [クイックスタート](#-クイックスタート) · [テスト](#-テスト) · [トラブルシューティング](#-トラブルシューティング) · [リポジトリの構成](#-リポジトリの構成) · [関連プロジェクト](#-関連プロジェクト)

## 🚦 プロジェクトの状況

各行はこのリポジトリの一部分で、信号は今日どこまで進んでいるかを示します。計画ではなく、リポジトリが示せるもの（テスト、ビルド、実行）に基づいて書かれています。

🟢 完了・検証済み · 🟡 動作する（既知の制限あり） · 🟠 一部のみ、または未検証 · 🔴 未実装または動作しない · ⚪ 対象外

| 領域 | 状態 | ここでの意味 |
|---|---|---|
| ソフトウェア | 🟡 | 主な目的では動作します。足りない点はこの README の正直さの確認に書かれています |
| テスト | 🟢 | 自動テスト 317 件。変更のたびに実行されます |
| 実機 | ⚪ | 対象外：ここにあるものはハードウェア上では動きません |
| インターフェースとプロトコル | 🟡 | 提供するルートやメッセージは文書化され、クライアントで試験済みです。すべてのクライアントがまだ使ったわけではありません |
| 連携 | 🟡 | CM5 のテストベンチで他のサービスと一緒に動作し、メッセージは SDK の共通契約に従います |
| セキュリティ | 🟡 | アクセス制御、入力の制限、署名のいずれかは実装されコンピューター上で試験済みですが、プロジェクト外の誰もレビューしていません |
| デプロイ | 🟡 | CM5 のテストベンチにインストーラーとユニット付きのサービスとして導入され、更新のたびに再起動されます |
| アップデート | 🟡 | HYDRA-UMC-UPDATER で更新します（署名付きトレイン、バックアップ、ロールバックはコンピューター上で試験済み） |
| 言語とアクセシビリティ | 🟡 | インターフェースとヘルプは 8 言語ですが、キーボード操作とスクリーンリーダーでの利用は試していません |
| ドキュメント | 🟢 | 8 言語の README。変更のたびにマニフェストと照合されます |

## 🎯 概要

**HYDRA-UMC-DASHBOARD-AI** は STUDIO の Web インターフェース向けの分析プラグインです。保存された履歴から計算したサマリー(最小値、最大値、平均、最新値、トレンドの方向)と、異常検知器の統計に基づく異常のハイライトを追加します。言語モデルも予測もまだ使っていません。

生のテレメトリを、スウォームの性能やエネルギー消費パターンの実用的なサマリーに変えてブラウザー内に直接表示することを目指しています(計画中:予知保全アラートと AI 生成のインサイト)。新しいスタックを導入せず HYDRA-UMC-STUDIO 自身のスタック(React 19 + Vite + TypeScript)を再利用するため、いずれ STUDIO 自体にパネルとして組み込めます。

### 主な機能：
* 🧠 **スマートサマリー（v0）** — HYDRA-UMC-DATALAKE の実際の履歴データから計算された、実際の最小値/最大値/平均値/最新値/傾向の統計。最小値/最大値/最新値はそれぞれ、それを生み出した実際の観測タイムスタンプにひも付けられている。*（実際の統計値として実装済み、AI 生成のサマリーはまだ——下記の「ビルドとリリース」を参照）*
* 🔒 **AI プロバイダーゲート（v0）** — 将来の LLM ベースのナラティブに向けた実際の入力/出力スキーマ検証と、AI プロバイダーが設定されていない、またはプロバイダーが失敗/非構造化出力を返した場合に常に使われる、実際の、正直にラベル付けされた統計的フォールバック。*（今日実装済みでトレンドサマリーパネルに組み込まれています。実際の LLM ベースのプロバイダー自体は計画中です）*
* 🛡️ **外部契約ガード（v0）** — パネルが計算または表示する前に、Datalake と異常サービスの各レスポンスを検証します。不正な数値・フラグ・過大な識別子・安全でない制御文字は拒否されます。*（実装済み。[`docs/SECURITY.md`](docs/SECURITY.md) を参照）*
* 📈 **トレンド予測** — 系列の最小二乗直線から、照会した期間の4分の1だけ先を95 %の範囲付きで予測します。期間が短すぎる、またはデータが少なすぎる場合は予測を出しません。*（直線近似として実装済み。それ以上のモデルは計画中）*
* 🚨 **異常ハイライト（v0）：** 最新の実際のサンプルを、HYDRA-UMC-ANOMALY-DETECTOR の実際に適合済みのベースラインと照合します。*（実際のテキストパネルとして実装済み。STUDIO 自身の 3D ビューへの重ね合わせは計画中）*
* 🛠️ **最適化のヒント：** サイクルタイムやモーター寿命を改善するパラメーター変更を提案します。*（計画中）*
* ⏳ **残存耐用期間（v0、既定でオフ）** — 異常スコアの傾向が限界に達するまでの日数を HYDRA-UMC-ANOMALY-DETECTOR に問い合わせるカード。範囲、明示的な状態（データ不足・上昇なし・限界到達）、小さなグラフ、設定可能な警告を備え、模擬のデータレイクと検出器でテスト済みです。*（実装済み。[`docs/REMAINING_USEFUL_LIFE.md`](docs/REMAINING_USEFUL_LIFE.md) を参照）* サーバーでこのオプションが閉じられている場合は、管理者だけに、カードがサーバーによって閉じられている旨の通知が表示されます。
* ✅ **ツールチェーンの足場** — `tsc --noEmit` で問題なくビルドでき、Vite で提供される実際の React/Vite/TypeScript アプリ。*（実装済み——下記の「ビルドとリリース」を参照）*
* 🧯 **パネル単位のレンダリング失敗の分離** — 各パネルは独自の `ErrorBoundary` でラップされており、あるパネルのレンダリング時に例外が発生しても、ダッシュボード全体をアンマウントすることなく、そのパネル内に収まったフォールバックカードが表示される。*（実装済み——`components/ErrorBoundary.tsx` を参照）*

## 🧩 HYDRA-UMC での役割

**HYDRA-UMC-DASHBOARD-AI** は STUDIO の隣に置く読み取り専用のパネルです。HYDRA-UMC-DATALAKE に保存された実際の履歴を傾向の要約（最小・最大・平均・最新値と向き。それぞれを生んだサンプルに結び付く）にし、最新のサンプルを HYDRA-UMC-ANOMALY-DETECTOR のベースラインと照合します。独自の言語モデルは持たず、AI プロバイダーが未設定のときは統計に基づく文章を表示し、そのことを明示します。

> **プラットフォーム：** この README の「CM5」は、現在動作している試験用ベンチを指します。HYDRA-UMC の目標プラットフォームは NVIDIA Jetson Orin NX 16 GB ですが、これは製作も試験もされていない設計です。

## 🏛️ アーキテクチャ

<p align="center">
  <img src="images/architecture.svg" alt="HYDRA-UMC-DASHBOARD-AI architecture" width="100%">
</p>

<details>
<summary>図のテキスト版（Mermaid）</summary>

```mermaid
flowchart LR
    STUDIO["HYDRA-UMC-STUDIO"] --> DASH_AI["DASHBOARD-AI (Plugin)"]
    LAKE["HYDRA-UMC-DATALAKE"] --> ANALY["AI Analysis Engine"]
    ANALY --> DASH_AI
    DASH_AI --> INSIGHTS["Smart Widgets & Alerts"]
    INSIGHTS --> OPERATOR["Web Browser View"]
```

</details>

### アーキテクチャと設計上の決定

* **他の AI 関連プロジェクトのような Python ではなく、Node/TS プロジェクトである理由。** これは独立した AI サービスではなく、HYDRA-UMC-STUDIO 自身の React/Vite フロントエンドの直接的な拡張です——STUDIO 自身の技術スタックに合わせる（HYDRA-UMC-COGNITIVE-NODE の Python スタックではなく）ことが、後にユーザーが切り替える必要のある別アプリとしてではなく、実際の STUDIO パネルとしてマウントできることを可能にします。
* **STUDIO の内部のフォルダではなく、STUDIO の兄弟プロジェクトである理由。** これを独自のリポジトリ/ビルドとして保つことで、AI ダッシュボード層が STUDIO 自身のロボット制御リリースのペースとは独立してバージョン管理・出荷できるようになります。これは、そもそも HYDRA-UMC-SERVER を STUDIO から分離した理由と同じです。
* **エントリポイントが今日は身元/バージョン/役割のみを表示する理由。** 足場（アンダミアヘ、スキャフォールディング）段階にあります：本パッケージが問題なくビルドされることを証明することが、実際のダッシュボードパネルに先立ちます。
* **エコシステムの他の部分との関係。** HYDRA-UMC-STUDIO を統計サマリーと異常ハイライトで拡張します。HYDRA-UMC-COGNITIVE-NODE による言語モデルのバックエンドは計画中で、現時点では接続されていません。
* **異常チェックパネルが、何かをスコアリングする前に `/stats` を確認する理由。** HYDRA-UMC-ANOMALY-DETECTOR 自身の検出器は、メモリ上で適合された単一の共有ベースラインです（そのプロジェクト自身の `api.py` を参照）——このダッシュボードは意図的にその適合処理を管理しません（読み取り志向のダッシュボードから共有の検出器状態を変更することは、本当に望ましくない結合になります）。実際の「まだ適合されていない」状態は、汎用的なエラーに丸め込まれることなく、まさにその状態として表示されます。
* **トレンドサマリーが予測ではなく「方向」を報告する理由。** 実際の初期値から最新値への差分の符号（フラットな信号が「上昇」/「下降」の間でちらつかないよう、小さな相対ノイズ閾値付き）は、v0 が実際に計算している内容について正直です——実際の予測モデルは独立した、本物の将来の作業であり、「予測」を装った線形外挿でごまかすようなものではありません。
* **`safeGenerateNarrative()` がリクエストを検証しつつ、悪いレスポンスに対して決してエラーを投げない理由。** 不正なリクエストはこのコード内の本物の配線バグです——正直に頼れるサマリーが存在しないため、エラーを投げることが許されています。プロバイダーからの*不正な/非構造化な*レスポンスは、実際の外部 API では避けられない現実です——そのパスは常に、パネルをクラッシュさせる代わりに実際の統計的フォールバックに降格します。呼び出し側はすでに真実を語るために必要なすべて(実際のサマリー)を持っているからです。
* **`NO_PROVIDER_CONFIGURED` が独立したフォールバック実装ではなく `summary.ts` を再利用する理由。** 独立した第二の「フォールバックナラティブ」の計算式は、パネルがすでに信頼し、すでに数値で表示している実際の統計から乖離してしまいます——同じ `TrendSummary` の値を再利用することで、フォールバックナラティブがすぐ隣にある数値と証明可能な形で一致し続けます。

## 🖼️ スクリーンショット

テストベンチで架空のサンプルデータを使って撮影したもので、実際の設備は接続されていません。

<p align="center">
  <img src="images/screenshots/dashboard.png" alt="2 つのパネル" width="100%">
</p>

<p align="center"><em>2 つのパネル：データレイクから読み取った振動系列のトレンド要約と、最新のウィンドウをフィット済みのベースラインに対して採点する異常チェック。</em></p>

## 🔒 セキュリティと安全

| 脅威 | 防御 | 場所 |
|---|---|---|
| 静的サーバーが許可以上のものを転送する | 転送するのは `/api/datalake` と `/api/anomaly` だけで、トークン付きは `TOKEN_ALLOWED_CALLS` の呼び出しのみ。本文は 4 MiB まで | `scripts/serve_static.py` |
| サービストークンがネットワークに露出する | サービストークンがある場合、明示しない限りループバック以外のアドレスでは起動を拒否します。制御文字を含むトークンは拒否されます | `scripts/serve_static.py` |
| ページが想定外のスクリプトを読み込む、または想定外のホストを呼ぶ | すべての応答に Content-Security-Policy を付けます。スクリプトはページ自身のみ、フレーム禁止、接続は自身のオリジンのみ。追加のオリジンは `--connect-src` で 1 つずつ、単純なオリジンに限ります | `scripts/serve_static.py` |
| AI プロバイダーの文章に制御文字や双方向文字が含まれる、または応答が不正 | 文章は 2000 文字までで、危険な文字は捨てられます。不正な応答はパネルを壊さず統計の文章に戻ります | `src/lib/aiProvider.ts` |
| サービスの停止でページが固まる | 各リクエストには 5 秒の制限があり、1 回の問い合わせは 1 ウィンドウ最大 5000 サンプル・12 回までです。パネルが壊れても枠内のカードを出し、もう一方は動き続けます | `src/api/fetchWithTimeout.ts`, `src/api/datalakeClient.ts`, `src/components/ErrorBoundary.tsx` |

**絶対にしないこと：** 履歴ストアへの書き込み、異常ベースラインの学習、ロボットへの操作。これは閲覧用のパネルです。

## 🔌 インターフェース

| トピックまたはルート | 内容 |
|---|---|
| `/api/datalake/*` | `127.0.0.1:8095` の HYDRA-UMC-DATALAKE へ転送（トークン使用時は読み取り呼び出しのみ） |
| `/api/anomaly/*` | `127.0.0.1:8097` の HYDRA-UMC-ANOMALY-DETECTOR へ転送 |
| `/dashboard-ai`, `/api/ai/datalake`, `/api/ai/anomaly-detector` | HYDRA-UMC-SERVER の背後ではページは `/dashboard-ai` にあり、そのサーバーのリレー経由で STUDIO セッションのアクセストークンを使って読みます |
| `/api/anomaly/rul` | 残存耐用期間のカードがオンのときのみ：ページは最新の異常スコアを送り、限界までの日数を範囲と明示的な状態つきで読みます。検出器は `--rul` で動かす必要があります |
| `/api/rul/config` | ビルドが残存耐用期間のカードを許可している場合のみ：ページを開くときに STUDIO のセッションで 1 回読み、サーバーがオプションを開いているか、どの上限を適用するかを確認します。明確な「開」以外の応答（閉、ルートなし、セッション拒否、エラー、応答なし）ではカードを表示しません |

## ⚙️ 設定

| 変数 | 既定値 | 設定する内容 |
|---|---|---|
| `--dir` | `dist/` | 配信するビルド済みページ |
| `--addr`, `--port` | `127.0.0.1`, `8115` | 待ち受け先 |
| `--datalake`, `--anomaly` | `http://127.0.0.1:8095`, `http://127.0.0.1:8097` | 2 つのサービスの場所 |
| `--connect-src` | なし | ページが呼べる追加のオリジン（`VITE_DATALAKE_URL` / `VITE_ANOMALY_URL` を使うビルド用）。オリジンごとに繰り返します |
| `--csp`, `HYDRA_DASHBOARD_CSP` | `default` | `default`、または独自の完全なポリシー |
| `HYDRA_UMC_DATALAKE_READ_TOKEN`, `HYDRA_UMC_DATALAKE_TOKEN`, `HYDRA_UMC_ANOMALY_TOKEN` | トークンなし | サーバーが各サービスに示すトークン。`_FILE` 版はファイルから読みます |
| `VITE_DATALAKE_URL`, `VITE_ANOMALY_URL` | `/api/datalake`, `/api/anomaly` | ビルド時に設定するブラウザから見えるサービス URL。認証情報は絶対に入れないでください |
| `VITE_RUL_ENABLED` | `false` | `true`（この文字列のみ）で残存耐用期間のカードを許可します。カードは、稼働中のサーバーがこのオプションを開いている間だけ表示されます（`GET /api/rul/config`）。それ以外ではカードも、検出器やサーバーへのリクエストもありません |
| `VITE_RUL_URL`, `VITE_RUL_SOURCE_ID`, `VITE_RUL_KIND`, `VITE_RUL_FIELD`, `VITE_RUL_LIMIT`, `VITE_RUL_POINTS` | the anomaly URL, `robot-1`, `anomaly_score`, `value`, `1`, `200` | `POST /rul` に答える検出器、データレイクから読む異常スコアの系列、限界とみなすスコア、送る最新サンプルの数（1〜1000） |
| `VITE_RUL_WARN_DAYS`, `VITE_RUL_CRITICAL_DAYS`, `VITE_RUL_TIMEOUT_MS` | `30`, `7`, `5000` | 最も早い妥当な日が日数以内になると警告し、2 番目の数（1 番目を超えない）以内で重大になります。リクエストの制限時間（ミリ秒） |
| `--allowed-host HOST:PORT` (`scripts/serve_static.py`, repeatable) | アドレス、`localhost`、またはマシン名 | それ以外の `Host` からの呼び出し、または別のページの `Origin` を持つ呼び出しは転送されず拒否されます。転送されるのはダッシュボードが行う呼び出しだけです。指定すると、転送される呼び出しは `Host` ヘッダーが指定値（ブラウザーが送る `host:port`）のいずれかである場合にのみ応答され、DNS リバインディングでポートに到達したページは拒否されます。ブラウザーがダッシュボードを開くときに使うすべての名前を指定してください。 |
| `--log-proxy` (`scripts/serve_static.py`) | オフ | 中継した呼び出しごとに stderr へ 1 行（メソッド、クエリを除いたパス、ステータス、ミリ秒）を書き出します。トークンと本文は書きません |

## 🚀 クイックスタート

Node.js 20 以上と npm が必要です。静的サーバーには Python 3.10 以上が必要です。

```bash
./dev.sh                                    # installs the dependencies and starts the Vite dev server on port 5174 (dev.bat on Windows)
./build.sh                                  # runs the tests, type-checks and builds dist/ (build.bat on Windows)
python scripts/serve_static.py --port 8115  # serves dist/ and forwards /api/datalake and /api/anomaly
```

## 🧪 テスト

`npm test` で自動テスト 317 件を実行します。 静的サーバーには `scripts/test_serve_static.py` に独自の Python テストがあります。ハードウェアも稼働中のサービスも不要です。

CI は `HYDRA_UMC_CI=1 python tools/ci_validate.py` を実行し、マニフェスト、文書、8 つの README、図を検査します。

## 🏗️ ビルドとリリース

Node.js >= 20 が必要です。

```bash
# Linux/macOS
./dev.sh      # 依存関係をインストールし、:5174 で Vite 開発サーバーを起動します
./build.sh    # 依存関係をインストールし、実際のテストスイートを実行し、バージョンを増加させ、型チェックを行い、dist/ をビルドします

# Windows
dev.bat
build.bat
```

`npm run build` は `tsc --noEmit && vite build` を連鎖的に実行します——バージョンを変更することはないため、壊れたビルドが増加したバージョン番号を出荷することは決してありません。`npm run dev`
はポート `5174` で Vite を起動します（HYDRA-UMC-STUDIO 自身の `5173`
とは別のポートのため、両方を同時に並行して実行できます）。`npm test`
は実際の Vitest スイートを直接実行します。

デフォルトでは、2つの実際のパネルは同一オリジンのパス `/api/datalake` と
`/api/anomaly` を呼び出します。`scripts/serve_static.py`（および Vite 開発
サーバー）がこれらを `127.0.0.1:8095` の HYDRA-UMC-DATALAKE と
`127.0.0.1:8097` の HYDRA-UMC-ANOMALY-DETECTOR に転送します（どちらの
サービスも CORS ヘッダーを送らないため、ブラウザから直接は呼び出せません）
——`VITE_DATALAKE_URL`/
`VITE_ANOMALY_URL`（`vite build`/`vite dev` の前に設定、Vite がビルド時
にインライン化します）で上書きして、別のデプロイ先を指すことができます。

HYDRA-UMC-SERVER の背後では、このページは `/dashboard-ai` で配信されます（このリポジトリが隣にチェックアウトされていれば、HYDRA-UMC-SERVER の `build-frontend` がビルドしてコピーします）。そこでは、同じブラウザーで HYDRA-UMC-STUDIO にサインインした人のアクセストークン（トークンは同一オリジンのアドレスにのみ送られます）を使い、そのサーバーのリレー `/api/ai/datalake`（読み取り専用）と `/api/ai/anomaly-detector` を通して読み取ります。そのためサーバーのロールが適用され、各サービスは自分の Bearer トークンをサーバーだけに保ちます。拒否されたセッションはパネルに表示されます（STUDIO からサインインしてください。管理者またはオペレーターが必要です）。ダッシュボードがそこにあれば、HYDRA-UMC-ANOMALY-DETECTOR を `HYDRA_UMC_ANOMALY_PROTECT_READS=1` で起動できます。

`scripts/serve_static.py` はすべての応答に Content-Security-Policy を付けます。スクリプトはページ自身からのみ(インラインスクリプトとプラグインは不可)、フレームへの埋め込みは不可、接続先はページ自身のオリジンのみです。`VITE_DATALAKE_URL`/`VITE_ANOMALY_URL` を使うビルドでは、呼び出すオリジンを `--connect-src オリジン`(複数指定可)で追加します。`--csp off`(または `HYDRA_DASHBOARD_CSP=off`)はポリシーを送らず、前段のプロキシが設定する場合向けです。それ以外の `--csp` の値は完全なポリシーとしてそのまま使われます。`npm run lint` は ESLint(推奨ルール、typescript-eslint、React フックのルール)を実行し、CI では型チェックとテストと並んで実行されます。 スタンドアロンモードでは、同じスクリプトが、トークンを求めるサービスの Bearer トークン(`HYDRA_UMC_DATALAKE_READ_TOKEN`、なければ `HYDRA_UMC_DATALAKE_TOKEN`、および `HYDRA_UMC_ANOMALY_TOKEN`。いずれも `..._FILE` として、1 行目がトークンのファイルでも指定可能)を提示するため、ページがトークンを持つことはありません。トークンはダッシュボードが行う呼び出し(データレイクの読み取り、検出器の状態、ウィンドウの採点)でのみ送られます。ベースラインの適合、データレイクへの書き込みや保持期間の操作はトークンなしで送られ、サービスに拒否されます。ループバック以外のアドレスに bind したサーバーは、`--allow-tokens-off-loopback` を指定しない限り、トークン付きでは起動しません。

これらのブラウザから見える URL を設定する前、または実際の AI プロバイダーを
接続する前に、[`docs/SECURITY.md`](docs/SECURITY.md) を読んでください。レスポンス
検証、コンテンツ安全性、失敗時の動作、および秘密情報を含めないルールを定義しています。

すべての実際のトレンドサマリーの取得は、実際の AI プロバイダーゲートも
実行します。実際のプロバイダーが設定されていない場合(v0 の正直な
デフォルト)、パネルは実際の統計的フォールバックを、はっきりとラベル
付けして表示します：

```ts
import { safeGenerateNarrative, NO_PROVIDER_CONFIGURED } from './lib/aiProvider'

const narrative = await safeGenerateNarrative(NO_PROVIDER_CONFIGURED, { sourceId, kind, field, summary })
// { narrative: "robot-1/motor_temp/value: 4 sample(s), ranging 10.00 to 50.00,
//    averaging 29.00, latest 36.00 (rising).", generatedBy: 'statistical-fallback' }
```

エラーを投げる、または `narrative` が欠落/不正なレスポンスを返す
プロバイダーは、パネルをクラッシュさせたり何も表示しなかったりする
代わりに、まさにこの実際のフォールバックに降格します。

## 🩺 トラブルシューティング

| 表示 | 原因 | 対処 |
|---|---|---|
| パネルが空で、コンソールにリクエスト失敗と出る | 静的サーバーが動いていないか、DATALAKE または異常検知サービスが指定のアドレスにない | `scripts/serve_static.py` を起動し、`--datalake` と `--anomaly` を確認 |
| トークンがあるとサーバーが起動しない | サービストークンがあり、`--addr` がループバックではない | `127.0.0.1` で待ち受けるか、ページを HYDRA-UMC-SERVER の背後に置く |
| 要約に「統計によるフォールバック」と出る | AI プロバイダーが未設定、または検証に通らない応答が返った | これは想定どおりの既定の動作で、数値は実際のものです |
| 多数を同時に走らせるとテストがタイムアウトする | マシンの負荷が高く、Vitest のワーカーが時間内に応答しなかった | `npx vitest run --pool=threads` を実行するか、他のビルドが無いときに実行 |

## 📂 リポジトリの構成

<p align="center">
  <img src="images/repository-structure.svg" alt="Repository structure of HYDRA-UMC-DASHBOARD-AI" width="100%">
</p>

<details>
<summary>ツリーのテキスト版</summary>

```text
HYDRA-UMC-DASHBOARD-AI/
├── src/                                                     ソースコード
│   ├── api/                                                 実際の HTTP クライアント：datalakeClient.ts、anomalyClient.ts、rulClient.ts
│   ├── lib/                                                 統計、AI プロバイダーのゲート、セッション、エンドポイント、残存耐用期間の読み取りと文言
│   ├── components/                                          パネル（1 つは既定でオフ）、グラフ、エラー境界
│   ├── main.tsx                                             アプリケーションエントリポイント
│   ├── App.tsx                                              ルートコンポーネント——両方の実際のパネルをマウント
│   ├── index.css                                            ベーススタイルシート
│   └── vite-env.d.ts                                        VITE_DATALAKE_URL / VITE_ANOMALY_URL / VITE_RUL_* の型定義
├── tests/                                                   実際のテスト：HTTP ラウンドトリップ + コンポーネントテスト
├── e2e/                                                     固定版 Chromium のブラウザーテスト
├── scripts/                                                 静的サーバーとそのテスト
├── systemd/                                                 サービスユニット
├── tools/                                                   プロジェクトのツールと CI の検査
├── docs/                                                    プロジェクトの文書
├── images/                                                  README のバナーとスクリーンショット
├── .github/                                                 CI ワークフローと Issue テンプレート
├── index.html                                               Vite エントリ HTML
├── vite.config.ts                                           Vite バンドラー + Vitest 設定
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json   TypeScript 設定（アプリと node）
├── bump_manifest_version.py                                 hydra-umc.project.json のバージョンを package.json と同期(--sync)
├── dev.sh / dev.bat                                         実際の開発サーバー：依存関係のインストール + vite
├── build.sh / build.bat                                     実際のビルド：依存関係のインストール + 実際のテストスイート + tsc + vite build
├── package.json                                             パッケージのメタデータとスクリプト
├── CHANGELOG.md                                             各バージョンの変更点
├── build-test.sh                                            変更を伴わないビルド確認
├── hydra-umc.project.json                                   マニフェスト：バージョン、成熟度、ファミリー
└── test.sh                                                  テストを実行
```

</details>

## 🗺️ ロードマップと既知の制限

**現時点の既知の制限**

* **予定：** 本物の予測（傾向予測）、最適化のヒント、ゲートの背後に置く AI プロバイダー（想定バックエンドは HYDRA-UMC-COGNITIVE-NODE で、未接続）、STUDIO の 3D ビューへの異常判定の重ね表示。
* 要約は統計（最小・最大・平均・最新値と向き）であり、予測ではありません。
* コンピューター上で実際の兄弟サービスに対して試しており、実プラントのデータでは試していません。

## 🌍 言語

この README とリポジトリの文書は、英語・スペイン語・ドイツ語・フランス語・イタリア語・日本語・中国語・ポルトガル語（ポルトガル）の 8 言語で提供されています。8 つのファイルは同時に書かれ、同じ節と同じリンクを持つことを CI が確認します。

## 🔗 関連プロジェクト

本プロジェクトは、同じ作者(JuanenRac / Electro Hobby 3D)による HYDRA-UMC ロボティクスエコシステムの一部です。リクエストが実はこの中のどれかについてのものである可能性があるため、知っておく価値があります。

**直接関連**
- **[HYDRA-UMC-STUDIO](https://github.com/JuanenRac/HYDRA-UMC-STUDIO)** — リアルタイムのマルチロボット 3D 可視化を備えたウェブ制御ダッシュボード ——本プロジェクトが直接拡張するダッシュボード。
- **[HYDRA-UMC-COGNITIVE-NODE](https://github.com/JuanenRac/HYDRA-UMC-COGNITIVE-NODE)** — Hailo-10 コグニティブパイプライン(LLM/VLA/音声オーケストレーション)の統合ハブ ——本ダッシュボードにデータを供給する AI バックエンド。
- **[HYDRA-UMC-DATALAKE](https://github.com/JuanenRac/HYDRA-UMC-DATALAKE)** — 実際の取り込み/クエリ HTTP API を備えた、実際の sqlite3 ベースの時系列ストア ——スマートサマリーパネルが統計を算出する元となる実際の履歴。
- **[HYDRA-UMC-ANOMALY-DETECTOR](https://github.com/JuanenRac/HYDRA-UMC-ANOMALY-DETECTOR)** — ドリフト監視を備えた、実際の FFT + 統計ベースラインによる異常検知器 ——異常ハイライトパネルが直近のサンプルを評価する基準となる、フィッティング済みのベースライン。

**エコシステムの他のプロジェクト**

*コアハードウェア&プラットフォーム*
- **[HYDRA-UMC](https://github.com/JuanenRac/HYDRA-UMC)** — ロボットアームのマザーボードの設計——NVIDIA Jetson Orin NX ホスト + デュアルコア STM32H757(CM5 はパイロット試験台として残る)、CAN-OTA/SPI-OTA 経由で最大 8 本のツールアームを統括することを目指す(ファームウェアは初期段階で、実装済みの基板はまだない)。
- **[HYDRA-UMC-OS](https://github.com/JuanenRac/HYDRA-UMC-OS)** — CM5 向けの再現可能な Raspberry Pi OS プロダクト層——読み取り専用エージェント、検証済み設定/プロファイル、WiFi 初回接続プロビジョニング。
- **[HYDRA-UMC-SDK](https://github.com/JuanenRac/HYDRA-UMC-SDK)** — すべてのブリッジが自身のコマンドを検証する共有 JSON-Schema 契約とソフトウェアのジョブゲート境界(認証済みの安全機能ではない)。
- **[HYDRA-UMC-CONNECTOR-HUB](https://github.com/JuanenRac/HYDRA-UMC-CONNECTOR-HUB)** — 外部マシン用コネクタのための宣言的アダプターマニフェストのレジストリとバリデーター。SDK 自身の契約という発想を外部マシンにまで拡張し、産業用ゲートウェイ系のプロジェクトを置き換えることはありません。

*コアバックエンド&クライアント*
- **[HYDRA-UMC-SERVER](https://github.com/JuanenRac/HYDRA-UMC-SERVER)** — すべての制御クライアントが実際に通信する、本物のヘッドレスバックエンド(REST/WebSocket)。
- **[HYDRA-UMC-SUITE](https://github.com/JuanenRac/HYDRA-UMC-SUITE)** — 複数のサーバーを同時に扱えるデスクトップ(PySide6)スウォームコマンドセンター、スタンドアロン実行ファイルとしてパッケージ化。
- **[HYDRA-UMC-ANDROID-CONTROL](https://github.com/JuanenRac/HYDRA-UMC-ANDROID-CONTROL)** — 生体認証ログインとペアリングされた Wear OS コンパニオンを備えたネイティブ Android 制御アプリ。
- **[HYDRA-UMC-IOS-CONTROL](https://github.com/JuanenRac/HYDRA-UMC-IOS-CONTROL)** — リアルタイム WebSocket 同期を備えた iOS/iPadOS 制御アプリ(SwiftUI)。
- **[HYDRA-UMC-DSI](https://github.com/JuanenRac/HYDRA-UMC-DSI)** — 本体搭載の 7 インチ DSI タッチスクリーン向けネイティブタッチ UI、CM5 自体に組み込み。
- **[HYDRA-UMC-EDITOR-URDF](https://github.com/JuanenRac/HYDRA-UMC-EDITOR-URDF)** — 完成したモデルを STUDIO 自身のカタログへ送信するデスクトップ用グラフィカル URDF 作成/編集ツール。
- **[HYDRA-UMC-EDITOR-STL](https://github.com/JuanenRac/HYDRA-UMC-EDITOR-STL)** — HYDRA-UMC-EDITOR-URDF も編集する同じモデルカタログ内で、実在するパーツを変換/置換/削除/追加するデスクトップ STL モデルエディタ。
- **[HYDRA-UMC-BRIDGE-AMR](https://github.com/JuanenRac/HYDRA-UMC-BRIDGE-AMR)** — VDA 5050 MQTT パブリッシャーによる AGV/AMR フリートの調整境界(エミュレートしたフリートに対してのみテスト済み)。
- **[HYDRA-UMC-BRIDGE-CNC](https://github.com/JuanenRac/HYDRA-UMC-BRIDGE-CNC)** — GRBL ステータス/制御バイトへのアクセスを持つ、CNC セルの高レベルコーディネーター(エミュレーターに対してのみテスト済み)。
- **[HYDRA-UMC-BRIDGE-DROIDS](https://github.com/JuanenRac/HYDRA-UMC-BRIDGE-DROIDS)** — Boston Dynamics Spot コマンド送信機能を持つ、脚型/ヒューマノイドドロイドの調整境界(エミュレーターに対してのみテスト済み)。
- **[HYDRA-UMC-BRIDGE-LASER](https://github.com/JuanenRac/HYDRA-UMC-BRIDGE-LASER)** — キー/筐体/インターロックの GPIO 信号 3 系統を読み取るレーザーセルのコーディネーター(模擬チップに対してのみテスト済み。レーザーの武装や発射はできない)。
- **[HYDRA-UMC-BRIDGE-OPENPNP](https://github.com/JuanenRac/HYDRA-UMC-BRIDGE-OPENPNP)** — OpenPnP ピックアンドプレースの基板フローを安全に統括する高レベルコーディネーター。
- **[HYDRA-UMC-BRIDGE-PRINTER3D](https://github.com/JuanenRac/HYDRA-UMC-BRIDGE-PRINTER3D)** — 実際にゲート制御されたジョブコマンドを持つ、Moonraker/Klipper 3D プリンター向けの安全な調整境界。
- **[HYDRA-UMC-BRIDGE-ROS2](https://github.com/JuanenRac/HYDRA-UMC-BRIDGE-ROS2)** — 遅延インポートの rclpy ROS 2 トランスポートを持つコーディネーター(ROS 2 環境ではまだ実行していない)。
- **[HYDRA-UMC-BRIDGE-UAV](https://github.com/JuanenRac/HYDRA-UMC-BRIDGE-UAV)** — MAVLink コマンド送信機能を持つ、カメラ搭載 UAV の調整境界(エミュレーターに対してのみテスト済み)。

*URTC ツールプラットフォーム*
- **[URTC](https://github.com/JuanenRac/URTC)** — 物理的な Universal Robot Tool Controller 基板向けファームウェア、CAN バス経由の 25 以上のツールプロファイル。
- **[URTC-FLASHER](https://github.com/JuanenRac/URTC-FLASHER)** — URTC 基板用のデスクトップ GUI 書き込みツール、CAN-OTA およびフルチップ SWD/JTAG。
- **[URTC-TESTER](https://github.com/JuanenRac/URTC-TESTER)** — URTC 基板向けのデスクトップ CAN バスライブ診断ツール、ツールプロファイルごとに 1 パネル。
- **[URTC-WEB-STUDIO](https://github.com/JuanenRac/URTC-WEB-STUDIO)** — Web Serial API を使ったブラウザベースの URTC-TESTER の代替、ローカルインストール不要。
- **[URTC-GATEWAY](https://github.com/JuanenRac/URTC-GATEWAY)** — URTC の CAN バスの前に置くゲートウェイ：許可する識別子のリスト、レート制限、セッション鍵。コンピューター上でテスト済みで、実際のバスではまだ試していません。

*ビジョン AI ノード(Hailo-8)*
- **[HYDRA-UMC-VISION-NODE](https://github.com/JuanenRac/HYDRA-UMC-VISION-NODE)** — Hailo-8 ビジョンパイプラインの統合ハブ、段階ごとの実際のハードウェア準備状況チェック付き。
- **[HYDRA-UMC-DETECTION-HEF](https://github.com/JuanenRac/HYDRA-UMC-DETECTION-HEF)** — Hailo アーキテクチャ/チェックサムによる安全読み込み検証を備えた、実際のコンパイル済みモデルレジストリ。
- **[HYDRA-UMC-VISION-STREAMER](https://github.com/JuanenRac/HYDRA-UMC-VISION-STREAMER)** — 実際の HailoRT 統合境界を持つ、実際の GStreamer パイプライン + MediaMTX 設定生成器。
- **[HYDRA-UMC-VISUAL-SERVOING-API](https://github.com/JuanenRac/HYDRA-UMC-VISUAL-SERVOING-API)** — ゾーン状態を条件に承認する Position-Based Visual Servoing 補正則。カメラによる姿勢推定はまだない。
- **[HYDRA-UMC-SAFETY-ZONES](https://github.com/JuanenRac/HYDRA-UMC-SAFETY-ZONES)** — ファイルから物体位置を受け取る、ゾーン侵入・キャリブレーション鮮度・E-STOP 要求の v0 ロジック。検出器は接続されておらず、物理 E-STOP もまだ配線されていない。

*コグニティブ AI ノード(Hailo-10)*
- **[HYDRA-UMC-VLA-ENGINE](https://github.com/JuanenRac/HYDRA-UMC-VLA-ENGINE)** — Vision-Language-Action モデル向けの、実際のアクショントークンのエンコード/デコードと軌道生成。
- **[HYDRA-UMC-VOICE-UI](https://github.com/JuanenRac/HYDRA-UMC-VOICE-UI)** — 確認ゲート付きの限定的な Watch リレーを備えた、実際の音声フロントエンド(VAD + 意図解析)。
- **[HYDRA-UMC-SEMANTIC-PLANNER](https://github.com/JuanenRac/HYDRA-UMC-SEMANTIC-PLANNER)** — MCU エラーコードに対する、実際のルールベースのタスク分解と意味的エラー復旧。
- **[HYDRA-UMC-DOCS-QA](https://github.com/JuanenRac/HYDRA-UMC-DOCS-QA)** — このエコシステム自身の Markdown ドキュメントに対する、標準ライブラリのみの実際の TF-IDF 文書検索。
- **[HYDRA-UMC-LOCAL-TECHNICIAN](https://github.com/JuanenRac/HYDRA-UMC-LOCAL-TECHNICIAN)** — エコシステム自身のための、ローカルでポリシーゲート付きのAIメンテナンス技術者 — 観察、診断し、修正を提案する;最上位の2つのリスクレベルは意図的にまだ実装されていない。

*オーケストレーション&スウォーム*
- **[HYDRA-UMC-ORCHESTRATOR](https://github.com/JuanenRac/HYDRA-UMC-ORCHESTRATOR)** — 実際の gRPC/Protobuf ヘルスレポート契約とミッションステートマシンを持つ統合ハブ。
- **[HYDRA-UMC-JOB-DISPATCHER](https://github.com/JuanenRac/HYDRA-UMC-JOB-DISPATCHER)** — 実際の HTTP API 上に構築された、優先度ベースの実際のジョブキュー(重複排除付き)。
- **[HYDRA-UMC-NODE-HEALING](https://github.com/JuanenRac/HYDRA-UMC-NODE-HEALING)** — リトライ/バックオフとアイデンティティ不一致検出を備えた、実際の gRPC ベースのフリートヘルスウォッチドッグ。
- **[HYDRA-UMC-PATH-PLANNER-3D](https://github.com/JuanenRac/HYDRA-UMC-PATH-PLANNER-3D)** — 実際の障害物/ワークスペース衝突検証を備えた、実際の RRT ベースの 3D 経路プランナー。
- **[HYDRA-UMC-SWARM-SYNC](https://github.com/JuanenRac/HYDRA-UMC-SWARM-SYNC)** — 複数セルの収束についてプロパティテストされた、実際の CRDT LWW-Element-Map 状態同期。

*デジタルツイン&シミュレーション*
- **[HYDRA-UMC-TWIN](https://github.com/JuanenRac/HYDRA-UMC-TWIN)** — 実際のバージョン互換性同期契約を持つ、デジタルツインエンジンの統合ハブ。
- **[HYDRA-UMC-HIL-BRIDGE](https://github.com/JuanenRac/HYDRA-UMC-HIL-BRIDGE)** — シミュレーションと実機の間にソフトウェアの衝突インターロックを備えたハードウェア・イン・ザ・ループのルーター(実機なしでテスト済み)。
- **[HYDRA-UMC-PHYSICS-REPLICA](https://github.com/JuanenRac/HYDRA-UMC-PHYSICS-REPLICA)** — 実際の URDF サブセットに対する、実際の順運動学と関節限界検証。
- **[HYDRA-UMC-SYNTHETIC-DATA-GEN](https://github.com/JuanenRac/HYDRA-UMC-SYNTHETIC-DATA-GEN)** — YOLO/COCO アノテーションのエクスポート機能を持つ、実際のプロシージャル 2D シーンジェネレーター。

*データ&分析*
- **[HYDRA-UMC-PRODUCTION-REPORTS](https://github.com/JuanenRac/HYDRA-UMC-PRODUCTION-REPORTS)** — DATALAKE の履歴に対する実際の OEE/稼働率計算、再現可能な CSV エクスポート付き。
- **[HYDRA-UMC-TELEMETRY-COLLECTOR](https://github.com/JuanenRac/HYDRA-UMC-TELEMETRY-COLLECTOR)** — シーケンス重複排除機能を備えた、DATALAKE への実際の CAN/WebSocket 取り込みパイプライン。

*産業用ゲートウェイ*
- **[HYDRA-UMC-GATEWAY-INDUSTRIAL](https://github.com/JuanenRac/HYDRA-UMC-GATEWAY-INDUSTRIAL)** — 実際のコマンド許可リスト/バックプレッシャー層を持つ、産業用プロトコルへ中継する統合ハブ。
- **[HYDRA-UMC-OPCUA-SERVER](https://github.com/JuanenRac/HYDRA-UMC-OPCUA-SERVER)** — 実際のバイナリプロトコルクライアントセッションで検証された、実際の OPC-UA アドレス空間。
- **[HYDRA-UMC-MQTT-BROKER](https://github.com/JuanenRac/HYDRA-UMC-MQTT-BROKER)** — クライアント単位のオプション認証とトピック ACL を備えた、実際の MQTT ブローカー。
- **[HYDRA-UMC-MTCONNECT-ADAPTER](https://github.com/JuanenRac/HYDRA-UMC-MTCONNECT-ADAPTER)** — 縮退モード出力を備えた、実際の MTConnect `/probe` および `/current` XML エンドポイント。

*補完ツール&エコシステム運用*
- **[HYDRA-UMC-TOOL-CLI](https://github.com/JuanenRac/HYDRA-UMC-TOOL-CLI)** — 実際の安定した終了コード契約を持つフリート CLI、HYDRA-UMC-SERVER 自身の API の本物のライブクライアント。
- **[HYDRA-UMC-WATCH](https://github.com/JuanenRac/HYDRA-UMC-WATCH)** — 触覚アラートのパターンとペアリング済みスマートフォンへの音声リレーを備えた WearOS コンパニオンアプリ(物理的なウォッチではまだ実行していない)。
- **[URTC-SMART-RACK](https://github.com/JuanenRac/URTC-SMART-RACK)** — 実際の工具 ID デコードと Smart Idle 予熱ロジックを備えた、基板搭載ラック用ファームウェア。
- **[URTC-VISION-TOOL](https://github.com/JuanenRac/URTC-VISION-TOOL)** — サーマル/RGB 検査ツールヘッド向けの、ファームウェアと実際の Python ビジョンコンパニオン。
- **[HYDRA-UMC-UPDATER](https://github.com/JuanenRac/HYDRA-UMC-UPDATER)** — このエコシステム内のすべてのリポジトリを検出・クローン・更新する、管理用デスクトップツール。
- **[HYDRA-UMC-OS-REBUILDER](https://github.com/JuanenRac/HYDRA-UMC-OS-REBUILDER)** — エコシステムの最新バージョンをプリロードした、書き込み可能なCM5イメージを構築するWindows/Linuxデスクトップツール。Raspberry Pi Imager方式の初回起動Wi-Fi/ユーザー/SSH設定を備える。
- **[HYDRA-UMC-OPS-AGENT](https://github.com/JuanenRac/HYDRA-UMC-OPS-AGENT)** — 保守インシデントコーディネーター: 低権限のエッジ役割がサニタイズされたインベントリ/ヘルスのスナップショットを収集し、コントロールプレーン役割がそれを読み取り専用でレンダリングして AI プロバイダーに診断の提案を依頼します - パッチを適用することも、何かをデプロイすることも決してありません。
- **[HYDRA-UMC-DEV-SERVER](https://github.com/JuanenRac/HYDRA-UMC-DEV-SERVER)** — 再現可能な開発ホスト（Raspberry Pi 5 / CM5）。エコシステムのソースコードを保管し、永続キューのもとで境界の明確なビルド/テストタスクを実行する。運用中の CM5 とは明確に異なる、開発専用の役割。

## 📚 ドキュメント

さらに読むには：

* [エコシステムのセキュリティ基準](https://github.com/JuanenRac/HYDRA-UMC-DOCS/blob/main/docs/SECURITY_BASELINE.md)
* [エコシステムの脅威モデル](https://github.com/JuanenRac/HYDRA-UMC-DOCS/blob/main/docs/THREAT_MODEL.md)
* [このリポジトリの変更履歴](CHANGELOG.md)
* [このリポジトリのライセンス](LICENSE.md)

## 🤝 コントリビュートとコミュニティ

* プルリクエストの前に `HYDRA_UMC_CI=1 py -3 tools/ci_validate.py`（または `HYDRA_UMC_CI=1 python3 tools/ci_validate.py`）を実行してください。`CI_VALIDATION=PASS` と表示される必要があります。この確認に `build.sh` や `build.bat` は使わないでください。ビルドは検査ではありません。
* 8 つの README は HYDRA-UMC-DOCS の 1 つのソースから書かれます。手で編集しないでください。ソースを変更し、`tools/make_readmes.py` で書き直します。
* 実行していないことを README に書かないでください。事実であれば「シミュレーションのみ」「実機では未確認」と書きます。
* [CONTRIBUTING.md](CONTRIBUTING.md)、[行動規範](CODE_OF_CONDUCT.md)、[SECURITY.md](SECURITY.md)、[SUPPORT.md](SUPPORT.md) を参照してください。

## 👤 作者

**JuanenRac (Electro Hobby 3D)** · electrohobby3d@gmail.com

## 📜 ライセンス

GPL-3.0-or-later - [LICENSE](LICENSE).
