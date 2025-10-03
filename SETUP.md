# セットアップガイド

## Step 1: Vercelへのデプロイ

```bash
npm install -g vercel
vercel login
vercel --prod
```

デプロイ完了後、URLをメモしてください。

## Step 2: Vercelの環境変数設定

1. [Vercelダッシュボード](https://vercel.com/dashboard)にアクセス
2. プロジェクトを選択
3. Settings > Environment Variables
4. 以下を追加:
   - `SLACK_BOT_TOKEN`: Slackのbot token（xoxb-で始まる）
   - `SLACK_SIGNING_SECRET`: Slackのsigning secret
5. 保存

## Step 3: Slack Event Subscriptionsの設定

1. [Slack API Apps](https://api.slack.com/apps)で作成済みアプリを選択
2. Event Subscriptionsを開く
3. Enable Eventsをオンにする
4. Request URLに入力:
   ```
   https://your-project.vercel.app/api/slack-event
   ```
5. Verifiedと表示されることを確認
6. Subscribe to bot eventsで以下を追加:
   - `message.channels`
   - `message.groups`（プライベートチャンネル用、オプション）
7. Save Changes
8. 再インストールが必要な場合は、Install Appから再インストール

## Step 4: Botをチャンネルに招待

1. Slackで翻訳機能を使いたいチャンネルを開く
2. インテグレーション > アプリを追加
3. 作成したBotを追加

## テスト

英語でメッセージを投稿してみてください。Botがスレッドで翻訳を返信すれば成功です。

## トラブルシューティング

### Botが反応しない場合

```bash
vercel logs
```

チェックポイント:
- Event SubscriptionsのRequest URLが正しいか
- URLがVerifiedになっているか
- Vercelの環境変数が正しく設定されているか
- Botがチャンネルに招待されているか

## コスト

完全無料で使用できます:
- Vercel: 月100GBのバンド幅、100GB-時間の実行時間
- MyMemory Translation API: 1日1,000リクエスト
- Slack: 無料プラン
