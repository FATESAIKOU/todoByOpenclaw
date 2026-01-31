# Task 模組詳細設計

## 目標
Task 模組負責所有代辦紀錄的 CRUD，包含分類、狀態、應完成日期、優先順序，並提供 API 讓前端可以篩選與分頁。

## 資料模型
| 欄位 | 型態 | 限制 | 備註 |
|------|------|------|------|
| id | serial | PK | 自動生成 |
| title | string | not null, max 120 | 任務標題 |
| description | text | optional | 詳細內容 |
| status | string | enum: [pending, in_progress, done] | 預設 pending |
| priority | integer | 1~5 | 1=最高 |
| due_date | date | optional | 完成期限 |
| project_id | integer | FK projects | 可選專案 |
| created_at / updated_at | timestamptz | | Rails 自動欄位 |

## API
| Method | Path | 描述 | 輸入/輸出 |
|--------|------|------|------------|
| GET | `/api/tasks` | 取得任務列表，支援 `status`, `project_id`, `query`, `sort`, `due` | Query params；回傳 `tasks: [...]` |
| POST | `/api/tasks` | 新增任務 | JSON body；回傳 created task |
| GET | `/api/tasks/:id` | 單一任務 | 回傳 task |
| PUT | `/api/tasks/:id` | 更新任務 | JSON body；回傳 updated task |
| DELETE | `/api/tasks/:id` | 刪除任務 | 回傳 204 |

## 重要行為
- 所有 task 的 `title` 需存在且不超過 120 字。
- `status` 必須是 enum 中的值。
- `priority` 介於 1~5，可在前端以 short/long press 方式切換。
- `due_date` 若為空，API 仍能處理。
- 若有 `project_id`，需驗證該 project 存在。
- 建立/更新時，觸發 `Task::SyncToJson` Service 以統一回傳格式（可在 serializer 中實作）。

## 測試策略
1. 模型驗證測試（必填欄位、enum、project 外鍵）。
2. controller request specs：含 GET list/filter、POST create, PUT update, DELETE。
3. API 測試會檢查 JSON 格式、狀態碼與錯誤訊息。

## 圖形
```plantuml
@startuml
actor Frontend
participant "TasksController" as Controller
participant "Task" as Model
participant PostgreSQL
Frontend -> Controller : POST /api/tasks
Controller -> Model : Task.new(params)
Model -> PostgreSQL : INSERT
Controller -> Frontend : 201 + task JSON
@enduml
```
