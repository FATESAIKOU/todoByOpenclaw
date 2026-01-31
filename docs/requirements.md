# 要件定義書

## 目標
1. 提供一個簡潔、可視化的 ToDo Web 應用，讓使用者能夠建立、編輯、分類、篩選和完成代辦。
2. 前端使用 React + Tailwind 套件快速構建介面，後端以 Rails API 提供一個穩定的資料點和商業邏輯，PostgreSQL 作為資料庫，並以 Docker Compose 綁定整體啟動流程。
3. 團隊可重複部署、測試且可擴展（例如新增提醒或多使用者）時不需要重構整個架構。

## 使用者故事
| 編號 | 使用者故事 | 接受條件 |
|-----|-------------|--------------|
| US-01 | 作為一個個人，當我想記下一件待辦時，我可以在列表中新增一筆任務並為它指定標題、期限、優先順序與所屬專案。 | 任務可建立；必要欄位驗證；儲存在資料庫。 |
| US-02 | 作為一個使用者，我想看到目前所有任務並能依據完成狀態、專案、關鍵字與優先排序篩選。 | API 支援狀態/專案/關鍵字查詢；前端提供切換按鈕與輸入欄位。 |
| US-03 | 作為一位精細控，我希望可以修改任務、切換完成狀態、刪除，並且變更會即時反映在畫面上。 | 編輯/刪除 API；前端更新範圍；操作後自動 refresh。 |
| US-04 | 作為一個愛美的使用者，我希望畫面簡潔且可在桌機與平板、手機上觀看。 | UI 建議使用 Tailwind 的響應式樣式；列表在各 breakpoints 呈現良好。 |

## 非功能性需求
- **安全與可移植**：所有 API 皆以 JSON 回應；錯誤有一致格式。
- **測試**：backend 使用 Rails 的測試框架（RSpec 或 MiniTest）；frontend 導入 Vitest/React Testing Library 的單元測試。
- **可觀察性**：啟動 Docker Compose 時，能看到 Rails 與 React 服務各自的 logs，並透過 `docker-compose logs` 快速定位。
- **開發流程**：採用功能切小步驟、每步 commit、一週一次 review。

## 成功衡量指標
1. `GET /api/tasks` 傳回 JSON 列表且含過濾資訊；React 能渲染整個列表。
2. 使用者能從 UI 建立、編輯、完成、刪除任務；所有操作有對應 API。
3. Docker Compose 只需 `docker compose up --build` 就能同時啟動 web/frontend/db，並能運作測試。

## 圖形化描述
```mermaid
  usecaseDiagram
    actor User as 使用者
    User --> (建立代辦)
    User --> (編輯代辦)
    User --> (篩選/排序)
    User --> (標記完成/刪除)
    (建立代辦) --> (提交表單)
    (篩選/排序) --> (從 API 取得分頁)
```
