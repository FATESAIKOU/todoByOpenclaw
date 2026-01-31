# Project 模組詳細設計

## 目標
Project 模組提供代辦的指標分類，允許使用者把任務分派到不同專案/列表，並在 UI 上以 chip 與分區展示。

## 資料模型
| 欄位 | 型態 | 限制 | 備註 |
|------|------|------|------|
| id | serial | PK | |
| name | string | not null, unique | 專案名稱 |
| color | string | optional | hex，供 UI 樣式 |
| description | text | optional | |
| created_at / updated_at | timestamptz | | |

## API
| Method | Path | 描述 |
|--------|------|------|
| GET | `/api/projects` | 回傳清單，前端用於篩選與 UI Chip |
| POST | `/api/projects` | 新增專案 |
| PUT | `/api/projects/:id` | 更新專案 |
| DELETE | `/api/projects/:id` | 刪除專案（若 project 有 tasks，回傳 422 需先移除） |

## 業務規則
- `name` 不可重複。
- 刪除前需確認無 task 關聯。
- 前端可用顏色項目呈現滴管式選項。

## 測試
- model validation + unique。
- request spec: CRUD。刪除時，確認關聯任務仍存在但 `project_id` 變為 null（或直接禁止刪除）。

## 圖片
```mermaid
sequenceDiagram
  participant FE as 前端
  participant BE as Rails
  participant DB as PostgreSQL
  FE->>BE: POST /api/projects (name)
  BE->>DB: INSERT project
  DB-->>BE: 返回 id
  BE-->>FE: 返回 project JSON
```
