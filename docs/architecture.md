# 系統架構設計書

## 系統上下文
使用者透過瀏覽器（桌機或行動）連上 React/Tailwind 的單頁應用；前端向 Rails API 發出 JSON 請求，API 使用 PostgreSQL 進行 CRUD，並且整組服務透過 Docker Compose 統一啟動。後端與資料庫位於同一個 compose network，方便 local 開發。

```plantuml
@startuml
actor "使用者 (瀏覽器)" as User
rectangle "React + Tailwind SPA" as FE
rectangle "Rails API" as BE
database "PostgreSQL" as DB
User --> FE : HTTP(S)
FE --> BE : fetch/axios
BE --> DB : SQL
@enduml
```

## 核心子系統
1. **前端**：React (Vite) + Tailwind，將 API 連線封裝在 `services/api.ts`，使用 hooks 與 context 管理 `tasks`、`filters` 等狀態。
2. **後端**：Rails API 模式；提供 `Task`、`Project`、`Tag` 資料的 RESTful 路徑，路由放在 `namespace :api` 下，並輸出一致的 JSON 物件。
3. **資料庫**：PostgreSQL，初始化 schema 包含 `tasks`、`projects`，每個 task 具有 `status`、`priority`、`due_date`、`project_id` 等欄位，並透過外鍵維持完整性。
4. **部署/啟動**：使用 `docker-compose.yml` 定義 `frontend`（Node）、`backend`（Rails）、`db`（Postgres），將 volume、環境變數、網路一併管理，確保 `docker compose up --build` 即可啟動整組系統。

## 資料流程
前端在 `TaskDashboard` 掛載時呼叫 `GET /api/tasks`，並依照 `filters` 參數（status、project、query、sort）組成 query string。後端在 controller 中觸發 service object，依照 filter 過濾 tasks 並使用 serializer 產生一致 response。使用者在 `TaskForm` 送出後觸發 `POST /api/tasks` 或 `PUT /api/tasks/:id`，API 回應後再由前端重新抓取列表或更新單一項。

## 持續整合與測試
- **後端**：Rails 的 Minitest / RSpec，覆蓋模型驗證、request spec（包含過濾條件與錯誤情況）、serializer output。
- **前端**：Vitest + React Testing Library，測試主要元件（`TaskList`、`TaskForm`、`FilterBar`）、自訂 hook，以及 API service stubs。
- **Docker Compose**：提供 `docker compose run backend rails test`、`docker compose run frontend npm test` 作壓測，並在 `Makefile` 或 doc 中記錄啟動與測試命令。
