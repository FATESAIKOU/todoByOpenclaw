# Task Creation Plan

## 目的
確認 API 與前端的任務建立流程正確：從 `TaskForm` 發出 `POST /api/tasks` 到 `TasksController#create`，建立一筆有效任務並回傳成功回應；若驗證失敗要提供明確錯誤。

## 範圍
- Rails：`TasksController#create` 現在會回 `task` JSON / `errors`，要覆蓋成功與失敗流程的 controller test。
- 測試：新增 request spec 驗證成功/失敗行為（標題必填、priority 應該在 1~5）。
- 單元測試：`rails test` 確認整組測試通過。

## 步驟
1. 撰寫 `docs/plans/task_create_plan.md` 描述計劃細節（已完成）。
2. 在 `test/controllers/api/tasks_controller_test.rb` 新增 `create` 失敗情境。使用 fixture 中的 status/priority。
3. 確認 `bundle exec rails test`（透過 `docker compose`）執行完畢。
4. 若有需要，調整 controller 或 model 以讓錯誤訊息一致（目前已有 `errors.full_messages`）。

## 驗收
- `POST /api/tasks` 在資料齊全時回 `201` 且 `Task.count` +1。
- 缺 `title` 時回 `422`，payload 包含錯誤訊息。
- 所有 Rails 測試在 `docker compose exec backend bundle exec rails test` 下跑過。EOF