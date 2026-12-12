# 建築エンジニアリング実験室管理システム · 契約リポジトリ

[English](README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | 日本語

建築エンジニアリング実験室管理システムファミリー全体の契約の源泉 —— TypeSpec を真の情報源とし、OpenAPI 3.1 と SQL DDL を生成します（ファミリー唯一の真の情報源）。

本リポジトリは『（書籍情報未定）』のケース（未定）の実行可能な配套プロジェクトであり、書籍コードブロックの **source of truth** です。

## クイックスタート

```bash
npm install       # 依存関係のインストール（@typespec/* dev）
npm run build     # tsp compile → emit:openapi のみ実行
npm test          # 全量テスト（キーなし / Docker なし / オフラインで実行可）
```

## 機能特性

- `tsp/*.tsp` 契約の真の情報源：API レイヤ契約（OpenAPI 3.1）は `tsp compile` で生成し、手書き yaml は禁止
- `src/db/schema.ts`：データベース DDL の真の情報源（ADR-0025 schema-first、`db:generate` で `drizzle/` に materialize して git にコミット）
- 消費者：react / vue / nextjs / springboot / aspnetcore / msw の 6 リポジトリがそれぞれ言語固有の成果物を generate し、真の DB から pull/scaffold

## 技術スタック

| 技術 | バージョン |
| :--- | :--- |
| TypeSpec compiler | ^1.0.0 |
| @typespec/http | ^1.15.0 |
| @typespec/openapi3 | ^1.0.0 |
| TypeScript | ^5.7.0 |
| Vitest | ^2.1.0 |

> 依存バージョンは `version-lock.json` の `version_lock` と一致しており、lock 外のライブラリは導入しません。

## 配套書籍および章マッピング

| 章 | テーマ | 対応ソースファイル |
| :--- | :--- | :--- |
| （未定） | | |

## クイックリンク

- [CLAUDE.md](CLAUDE.md) —— 開発規約とコーディング規範
- [アーキテクチャ](ARCHITECTURE.md) —— DeepWiki 風 7 章速覧（構造 / 境界 / データフロー / ゲート）
- [機能仕様](docs/functions/function-tree.md) —— 機能名・説明・受入基準
- [今後の開発計画](PLAN.md) —— TODO とイテレーション方針
- [更新履歴](CHANGELOG.md) —— バージョン変更記録
