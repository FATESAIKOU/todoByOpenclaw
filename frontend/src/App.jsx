import { useEffect, useMemo, useState } from "react";
import {
  fetchTasks,
  createTask,
  updateTask,
  deleteTask,
} from "./services/tasks";

const STATUS_OPTIONS = [
  { value: "", label: "Any" },
  { value: "pending", label: "Pending" },
  { value: "in_progress", label: "In Progress" },
  { value: "done", label: "Done" },
];

const emptyForm = {
  title: "",
  description: "",
  priority: 3,
  status: "pending",
  due_date: "",
};

function App() {
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState({ q: "", status: "" });
  const [form, setForm] = useState(emptyForm);
  const [selectedTask, setSelectedTask] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  const loadTasks = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchTasks({ q: filters.q, status: filters.status });
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, [filters.q, filters.status]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "priority" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setStatusMessage("");

    if (!form.title.trim()) {
      setError("Title is required");
      setSaving(false);
      return;
    }

    const payload = {
      title: form.title.trim(),
      description: form.description.trim() || null,
      priority: form.priority,
      status: form.status,
      due_date: form.due_date || null,
    };

    try {
      if (selectedTask) {
        await updateTask(selectedTask.id, payload);
        setStatusMessage("Task updated");
      } else {
        await createTask(payload);
        setStatusMessage("Task created");
      }

      setForm(emptyForm);
      setSelectedTask(null);
      loadTasks();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (task) => {
    setSelectedTask(task);
    setForm({
      title: task.title,
      description: task.description || "",
      priority: task.priority ?? 3,
      status: task.status ?? "pending",
      due_date: task.due_date || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (task) => {
    if (!window.confirm("Delete this task permanently?")) {
      return;
    }

    setError("");
    setStatusMessage("");

    try {
      await deleteTask(task.id);
      setStatusMessage("Task deleted");
      loadTasks();
      if (selectedTask?.id === task.id) {
        setSelectedTask(null);
        setForm(emptyForm);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const statusOptionsByValue = useMemo(
    () => STATUS_OPTIONS.filter((option) => option.value !== ""),
    [],
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-5xl px-4 py-8 space-y-6">
        <header className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
              TodoByOpenclaw
            </p>
            <h1 className="text-3xl font-semibold text-slate-900">
              預設代辦板
            </h1>
          </div>
          <div className="text-sm text-slate-500">
            Rails API · React + Tailwind · Docker Compose
          </div>
        </header>

        <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-3 md:flex-row md:items-end">
            <label className="flex-1 text-sm text-slate-500" htmlFor="search">
              搜尋標題 / 描述
              <input
                id="search"
                className="mt-2 w-full rounded border border-slate-200 px-3 py-2 shadow-sm focus:border-slate-400 focus:outline-none"
                placeholder="輸入關鍵字"
                value={filters.q}
                onChange={(event) => handleFilterChange("q", event.target.value)}
              />
            </label>

            <label className="text-sm text-slate-500" htmlFor="status-filter">
              狀態
              <select
                id="status-filter"
                className="mt-2 block rounded border border-slate-200 bg-white px-3 py-2 shadow-sm focus:border-slate-400 focus:outline-none"
                value={filters.status}
                onChange={(event) => handleFilterChange("status", event.target.value)}
              >
                {STATUS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
          <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-slate-800">任務清單</h2>
              <p className="text-sm text-slate-500">{tasks.length} 筆</p>
            </div>

            {error && (
              <p className="mt-3 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                {error}
              </p>
            )}

            {!error && statusMessage && (
              <p className="mt-3 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
                {statusMessage}
              </p>
            )}

            <div className="mt-4 space-y-3">
              {loading ? (
                <p className="text-sm text-slate-500">載入任務中…</p>
              ) : tasks.length === 0 ? (
                <p className="text-sm text-slate-500">目前沒有任務。</p>
              ) : (
                tasks.map((task) => (
                  <article
                    key={task.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 shadow-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-slate-600">
                          #{task.id}
                        </p>
                        <h3 className="text-lg font-semibold text-slate-900">
                          {task.title}
                        </h3>
                        {task.description && (
                          <p className="text-sm text-slate-600">
                            {task.description}
                          </p>
                        )}
                        <div className="mt-1 flex flex-wrap gap-3 text-xs uppercase tracking-wide text-slate-500">
                          <span>優先度：{task.priority}</span>
                          <span>
                            狀態：
                            {
                              STATUS_OPTIONS.find((option) => option.value === task.status)
                                ?.label ?? task.status
                            }
                          </span>
                          <span>
                            到期：{task.due_date ?? "未設定"}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          className="rounded border border-slate-300 bg-white px-3 py-1 text-sm text-slate-700 transition hover:border-slate-500"
                          onClick={() => handleEdit(task)}
                        >
                          編輯
                        </button>
                        <button
                          className="rounded border border-transparent bg-red-500 px-3 py-1 text-sm text-white transition hover:bg-red-600"
                          onClick={() => handleDelete(task)}
                        >
                          刪除
                        </button>
                      </div>
                    </div>
                  </article>
                ))
              )}
            </div>
          </article>

          <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-800">
              {selectedTask ? "編輯任務" : "新增任務"}
            </h2>
            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <label className="block text-sm text-slate-600">
                標題
                <input
                  className="mt-1 w-full rounded border border-slate-200 px-3 py-2 shadow-sm focus:border-slate-400 focus:outline-none"
                  name="title"
                  value={form.title}
                  onChange={handleFormChange}
                  required
                />
              </label>

              <label className="block text-sm text-slate-600">
                描述
                <textarea
                  className="mt-1 h-24 w-full rounded border border-slate-200 px-3 py-2 shadow-sm focus:border-slate-400 focus:outline-none"
                  name="description"
                  value={form.description}
                  onChange={handleFormChange}
                />
              </label>

              <div className="flex flex-wrap gap-3 text-sm text-slate-600">
                <label className="flex-1">
                  優先度（1~5）
                  <input
                    className="mt-1 w-full rounded border border-slate-200 px-3 py-2 shadow-sm focus:border-slate-400 focus:outline-none"
                    name="priority"
                    type="number"
                    min="1"
                    max="5"
                    value={form.priority}
                    onChange={handleFormChange}
                  />
                </label>
                <label className="flex-1">
                  狀態
                  <select
                    className="mt-1 w-full rounded border border-slate-200 bg-white px-3 py-2 shadow-sm focus:border-slate-400 focus:outline-none"
                    name="status"
                    value={form.status}
                    onChange={handleFormChange}
                  >
                    {statusOptionsByValue.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block text-sm text-slate-600">
                到期日
                <input
                  className="mt-1 w-full rounded border border-slate-200 px-3 py-2 shadow-sm focus:border-slate-400 focus:outline-none"
                  name="due_date"
                  type="date"
                  value={form.due_date}
                  onChange={handleFormChange}
                />
              </label>

              <div className="flex items-center gap-2">
                <button
                  className="inline-flex items-center justify-center rounded bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
                  type="submit"
                  disabled={saving}
                >
                  {selectedTask ? "更新" : "建立"} 任務
                </button>
                {selectedTask && (
                  <button
                    className="rounded border border-slate-300 bg-white px-4 py-2 text-sm text-slate-600 transition hover:border-slate-500"
                    type="button"
                    onClick={() => {
                      setSelectedTask(null);
                      setForm(emptyForm);
                    }}
                  >
                    取消編輯
                  </button>
                )}
              </div>
            </form>
          </article>
        </section>
      </div>
    </div>
  );
}

export default App;
