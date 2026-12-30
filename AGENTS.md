# AGENTS.md

## 專案概覽

`hello-ts` 是一個簡單的 TypeScript 入門專案，使用 **Bun** 作為執行環境與套件管理器，**Biome** 作為 linter 與 formatter。

- **語言**：TypeScript（target: ESNext）
- **執行環境**：Bun（版本由 [mise](https://mise.jdx.dev) 固定於 `mise.toml`）
- **Linter / Formatter**：Biome
- **模組系統**：ESM（`"type": "module"`）

## 環境設置

```bash
# 安裝 mise.toml 指定的 Bun 版本
mise trust
mise install

# 安裝相依套件
bun install
```

> 建議使用 Dev Container，環境會自動配置完成。

若 shell 尚未啟用 mise，請在指令前加上 `mise exec --`。

**升級 Bun**：修改 `mise.toml` 的版本，執行 `mise lock`，並一起提交 `mise.toml` 與 `mise.lock`。Dependabot 不會更新這兩個檔案。`package.json` 的 `@types/bun` 與 `engines.bun` 需與 Bun 的 major.minor 版本一致，請一併調整。

## 開發工作流程

```bash
# 執行主程式
bun run start

# 監看模式（檔案變更時自動重啟）
bun run dev
```

## 測試

```bash
# 執行所有測試
bun run test
```

- 測試檔案以 `*.test.ts` 命名，與原始碼放在同一目錄
- 使用 Bun 內建測試框架（`bun:test`）

## 程式碼風格

```bash
# 自動修正 lint 與格式問題
bun run lint:fix

# 只修正格式
bun run format

# 只檢查 TypeScript 型別
bun run typecheck

# 只執行 Biome 檢查（lint 與格式）
bun run lint

# 完整檢查（型別、Biome、測試）
bun run check
```

**Biome 格式規則**（除縮排外皆為 Biome 預設值，適用 TS / JS / JSON / CSS / HTML / Markdown / YAML）：

- 縮排：2 個空格
- 行寬：80 字元
- 引號：雙引號
- 分號：必要
- Trailing commas：`all`（多行時一律保留，包含函式參數；JSON 除外）

**額外的 lint 規則**（其餘採用 Biome `recommended`）：

- 使用 ESM，不使用 `require` / `module.exports`
- Node 內建模組必須加上 `node:` 前綴（例如 `node:fs`）
- 只 `throw` `Error` 物件，不丟字串等其他值
- 不可提交 `it.only` 等只執行部分測試的寫法
- Promise 必須處理（`await`、`return` 或 `.catch()`），不可放著不管
- 不可誤用 Promise（例如 `forEach(async ...)`，或在 `if` 條件中漏掉 `await`）
- 檔案之間不可循環 import
- `switch` 必須涵蓋 union 型別的所有值

## 建置

```bash
# 建置（打包為 dist/index.js，以 Bun 執行）
bun run build

# 清除建置產物
bun run clean
```

## PR 提交規範

- 提交前務必通過 `bun run check`（型別檢查、lint、測試全部綠燈）與 `bun run build`，CI 兩者都會執行
- 修改程式碼邏輯時，需同步更新或新增對應測試
