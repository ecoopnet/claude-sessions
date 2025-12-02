# Claude Sessions Manager

Claude Codeのセッション管理TUIツール

## 機能

- 現在のディレクトリのClaude Codeセッション一覧表示
- セッションステータス表示 (running/waiting/inactive)
- キーボード操作でセッション選択・継続
- メッセージのインライン展開

## インストール

```bash
npm install
npm run build  # distディレクトリにビルド
npm link       # グローバルにインストール
```

**注意**: TypeScriptのビルドには`moduleResolution: "bundler"`を使用しているため、
すべてのローカルimportには`.js`拡張子が必要です。

## 使い方

Claude Codeを使用しているプロジェクトディレクトリで実行：

```bash
cd /path/to/your/project
claude-sessions
```

または開発モードで：

```bash
npm run dev
```

## キー操作

- `↑/↓` または `j/k`: セッション選択
- `Enter`: 選択したセッションを継続
- `Tab`: メッセージの展開/折りたたみ
- `q`: 終了

## 開発

```bash
# 開発モードで起動
npm run dev

# ビルド
npm run build

# 本番実行
npm start
```

## データソース

セッション情報は以下から読み込まれます：

```
~/.claude/projects/-Users-{project-path}/{session-id}.jsonl
```

## ステータス判定

- `● (green)`: プロセスが実行中で、最後がユーザーメッセージ
- `○ (yellow)`: プロセスが実行中で、最後がアシスタントメッセージ（ユーザー入力待ち）
- `✕ (gray)`: プロセスが停止中

## トラブルシューティング

### セッションが見つからない

- 対象ディレクトリでClaude Codeを一度でも実行したか確認
- `~/.claude/projects/` 配下に該当ディレクトリのフォルダが存在するか確認

### プロセス検出が機能しない

- `ps aux | grep claude` で実際にプロセスが走っているか確認
- macOS/Linuxのみ対応（Windowsは未対応）
