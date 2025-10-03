# Slack 翻訳Bot

英語のメッセージを自動的に日本語に翻訳するSlack Botです。

## 特徴

- 英語のメッセージを自動検出して日本語に翻訳
- 完全無料（Vercel無料枠 + MyMemory Translation API無料枠）
- サーバーレスアーキテクチャ
- スレッド形式で翻訳を返信

## セットアップ手順

### 1. Slack Appの設定

1. [Slack API](https://api.slack.com/apps)にアクセス
2. 作成済みのアプリを選択
3. OAuth & Permissionsで以下のBot Token Scopesを追加:
   - `channels:history`
   - `channels:read`
   - `chat:write`
   - `groups:history`（プライベートチャンネル用、オプション）
   - `groups:read`（プライベートチャンネル用、オプション）
4. Install Appからワークスペースにインストール
5. Bot User OAuth Token（`xoxb-`で始まる）をコピー

### 2. ローカル環境の準備

```bash
npm install
```

### 3. Vercelへのデプロイ

```bash
npm install -g vercel
vercel login
vercel --prod
```

### 4. Vercelの環境変数設定

Vercelのダッシュボードで以下を設定:
- Settings > Environment Variables
- `SLACK_BOT_TOKEN`: Slackのbot token
- `SLACK_SIGNING_SECRET`: Slackのsigning secret

### 5. Slack Event Subscriptionsの設定

1. Slack Appの設定画面でEvent Subscriptionsを開く
2. Enable Eventsをオンに
3. Request URLに `https://your-project.vercel.app/api/slack-event` を入力
4. Subscribe to bot eventsで以下を追加:
   - `message.channels`
   - `message.groups`（オプション）
5. Save Changes

### 6. Botをチャンネルに追加

1. Slackでチャンネルを開く
2. インテグレーション > アプリを追加
3. 作成したBotを追加

## 使い方

チャンネルに英語でメッセージを投稿すると、Botが自動的に日本語翻訳をスレッドで返信します。

## 制限事項

### Vercel無料枠
- 月100GBのバンド幅
- 月100GB-時間の実行時間
- デプロイメント数: 無制限
- 関数実行時間: 最大10秒
- 月1,000,000回のサーバーレス関数実行

### MyMemory Translation API無料枠
- 1日あたり1,000リクエスト
- 1リクエストあたり最大500文字
- レート制限: 制限なし（ただし妥当な使用範囲内）
- 登録不要で使用可能

### Bot仕様
- テキストは500文字まで翻訳可能（超過分は切り詰め）
- 末尾のURLは自動的に除外
- 通常のメッセージのみ処理（編集メッセージは無視）
- スレッド形式で返信

### 推奨使用量
小規模チーム（10〜50人）で1日あたり数百メッセージ程度なら無料枠内で十分に運用可能です。

## トラブルシューティング

### Botが反応しない場合

1. `vercel logs` でログを確認
2. Event SubscriptionsのRequest URLが正しいか確認
3. 環境変数が正しく設定されているか確認
4. BotがチャンネルにInviteされているか確認

## ライセンス

MIT
