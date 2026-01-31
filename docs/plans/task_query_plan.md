# Task Query Fix Plan

## 目的
修正目前 `Task.query` scope 在沒有關鍵字時回傳 `none`（導致即使清空搜尋也看不到任何任務），並確保該 scope 行為透過單元測試自動驗證。

## 範圍
- 後端：調整 `Task.query` 以支援空值時回傳全部資料。
- 測試：補上針對 `query` 的情境測試（空字串與模糊字串皆有覆蓋）；確認 controller 測試能順利訪問 `GET /api/tasks`。
- 整合：執行 `rails test` 確定變更沒有破壞其他用例。

## 步驟
1. 修改 `app/models/task.rb` 中的 `scope :query`，讓 term blank 時回傳 `all`，只有在有值時才 filter 標題/描述。
2. 在 `test/models/task_test.rb` 新增兩個 testcase：
   - 空字串，應該回傳所有 fixture（assert `Task.query("")`.match_array`）
   - 關鍵字會回傳對應任務。
3. 執行 `rails test`，確認模型與 controller 測試通過。
4. 若需要，更新測試資料或 fixture 以反映新的假設。

## 驗收
- `Task.query("" || nil)` 回傳 `Task.all`。
- 關鍵字過濾仍然有效。
- `rails test` 經過。
