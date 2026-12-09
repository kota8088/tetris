# tetris

## GitHub Pages の設定

GitHub リポジトリの **Settings → Secrets and variables → Actions** で以下を設定してください。

- Repository variable または Repository secret `SUPABASE_URL`: Supabase プロジェクトの URL
- Repository secret `SUPABASE_API`: Supabase のブラウザー用 anon/publishable key

`main` ブランチへの push、または Actions の `workflow_dispatch` で GitHub Pages にデプロイされます。初回は **Settings → Pages → Build and deployment → Source** を **GitHub Actions** に設定してください。

デプロイ時に Actions がこれらの値から `config.js` を生成し、ページが読み込みます。GitHub Pages は静的サイトのため、生成された設定値はブラウザーから参照できます。`SUPABASE_API` には anon/publishable key のみを指定し、service_role key は絶対に設定しないでください。Supabase 側で Row Level Security (RLS) を有効にしてください。