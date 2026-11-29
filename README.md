# sample-web-fe

React 19 + Vite + TypeScript + Storybook のスケルトン。

## 必要環境

- Node.js >= 22.12.0

## セットアップ

```sh
npm ci
```

## スクリプト

| コマンド | 内容 |
| --- | --- |
| `npm run dev` | Vite 開発サーバー |
| `npm run build` | 型チェック (`tsc -b`) + アプリのビルド → `dist/` |
| `npm run preview` | ビルド済みアプリのプレビュー |
| `npm run typecheck` | 型チェックのみ |
| `npm run storybook` | Storybook 開発サーバー (http://localhost:6006) |
| `npm run build-storybook` | Storybook の静的ビルド → `storybook-static/` |
| `npm run preview-storybook` | ビルド済み Storybook のローカル確認 (http://localhost:6007) |
| `npm run audit` | 脆弱性 (`npm audit`) と署名 (`npm audit signatures`) の検証 |

## Storybook のリモートデプロイ

`npm run build-storybook` で生成される `storybook-static/` は相対パスで出力されるため、
静的ホスティング (S3 + CloudFront, Cloudflare Pages, Netlify, GitHub Pages 等) の
任意のパス配下にそのまま配置できます。

```sh
npm ci
npm run build-storybook
# storybook-static/ をデプロイ先へアップロード
```

## サプライチェーン対策 (`.npmrc`)

- `min-release-age=7` : 公開から 7 日未満のバージョンは解決しない
- `ignore-scripts=true` : 依存パッケージの install スクリプトを実行しない
- `save-exact=true` : バージョンを固定で保存

### overrides について

`@storybook/react-vite@10.6.8` が依存する
`@joshwooding/vite-plugin-react-docgen-typescript@0.7.x` は `glob@13` (および `minimatch@10`) を使用しており、
以下の moderate 脆弱性に該当するため `glob@14.0.6` に上書きしています。

- GHSA-3g3m-2fjr-6pw4 (glob)
- GHSA-g3hv-75wg-m249 (minimatch)

Storybook 側で修正版に追従したら `overrides` は削除してください。
