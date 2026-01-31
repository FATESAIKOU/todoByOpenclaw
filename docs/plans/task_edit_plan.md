# Task Edit Plan

## 目的
讓前端編輯任務時能依賴 `PUT/PATCH /api/tasks/:id`，確保 API 會驗證資料、回傳錯誤，且前端能顯示錯誤與成功訊息。

## 範圍
- Rails：補 `TasksController` test，驗證 title 缺失時會返回 422；保持 `update` 成功流程。
- 測試：新增 controller 測試案例，模擬 `PATCH` 失敗，確認錯誤訊息包含 `Title can't be blank`。
- 前端：保持現有 form 行為，但確認發生錯誤時會 show toast/message （已在 `App.jsx`）。

## 步驟
1. 寫下本計劃檔案（完成）。
2. 擴 `test/controllers/api/tasks_controller_test.rb`，加一個 `update` 失敗 case。
3. 透過 `docker compose exec backend bundle exec rails test` 確認所有測試通過。
4. 若 needed，微調 controller response 格式。之前 response already `errors.full_messages`，可保持。

## 驗收
- `PATCH /api/tasks/:id` success 回 `200` 且 task 更新。
- 缺 `title` 或 `priority` 無效會返回 `422` 並附錯誤。
- 所有測試在 container 內跑過。
