const API_ROOT = import.meta.env.VITE_API_URL ?? "http://localhost:3001/api";

const buildUrl = (path, params = {}) => {
  const url = new URL(`${API_ROOT}${path}`);

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.append(key, value);
    }
  });

  return url;
};

const parseResponse = async (response) => {
  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message = payload.errors ? payload.errors.join(", ") : response.statusText;
    throw new Error(message || "Unknown error");
  }

  return payload;
};

export const fetchTasks = async (params = {}) => {
  const response = await fetch(buildUrl("/tasks", params));
  return parseResponse(response);
};

export const createTask = async (attrs) => {
  const response = await fetch(`${API_ROOT}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ task: attrs }),
  });
  return parseResponse(response);
};

export const updateTask = async (id, attrs) => {
  const response = await fetch(`${API_ROOT}/tasks/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ task: attrs }),
  });

  return parseResponse(response);
};

export const deleteTask = async (id) => {
  const response = await fetch(`${API_ROOT}/tasks/${id}`, {
    method: "DELETE",
  });

  if (!response.ok && response.status !== 204) {
    throw new Error(response.statusText || "Unable to delete");
  }

  return true;
};
