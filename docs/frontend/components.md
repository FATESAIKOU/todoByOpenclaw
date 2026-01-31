# 前端模組設計

## 組件概覽
| 元件 | 角色 | 備註 |
|------|------|------|
| `App` | 根組件，初始化 Router、全局 context | 載入 API provider、全局 theme |
| `TaskDashboard` | 主畫面，包括清單與表單 | 鏈結 `TaskList`、`TaskForm`、`FilterBar` |
| `TaskList` | 顯示所有任務 cards | 接收 `tasks` prop 並呈現 `TaskCard` |
| `TaskCard` | 單筆任務摘要 | 包含標題、期限、狀態按鈕、編輯按鈕 |
| `TaskForm` | 新增/編輯任務 | Controlled form，送出後 refresh list |
| `FilterBar` | 提供 status/project/text filter | Debounce input，送 API 查詢 |

## 資料與狀態
- `TaskDashboard` 維護 `filters` state（包括 `status`, `projectId`, `searchTerm`）與 `selectedTask`。
- 利用 `useEffect` 或 React Query 的 `useQuery` 監聽 filters，呼叫 `GET /api/tasks`。
- `TaskForm` 接收 `onSuccess` callback，成功後呼叫 `refetchTasks()`。

## 互動流程
```mermaid
flowchart TB
  subgraph Frontend
    FilterBar -->|change filters| TaskDashboard
    TaskDashboard -->|fetch tasks| API
    TaskForm -->|submit| API
    API -->|updated tasks| TaskDashboard
  end
  API --> Backend(Rails API)
  Backend --> DB(PostgreSQL)
```

## 測試策略
1. `TaskList` 渲染測試：給定 sample tasks、檢查 title/priority/狀態按鈕。
2. `TaskForm` 驗證測試：模擬輸入、觸發 submit、確定 `onSuccess` 被呼叫。
3. `FilterBar` 渲染 + debounce：輸入後 300ms，確認 callback。使用 Vitest + React Testing Library + `userEvent`。

## 样式／Tailwind 準則
- 使用 `@apply` 在 `src/styles/components.css` 統一定義 card/btn 樣式。
- flex + gap + responsive breakpoints (`sm`, `md`, `lg`) 來控制 layout。
