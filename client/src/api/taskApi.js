const API_BASE = '/api/tasks';

async function request(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const text = await res.text();
  let data = {};
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      throw new Error('Server returned a non-JSON response. Ensure the backend is running on port 5000.');
    }
  }
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export async function fetchTasks(filters = {}) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value && value !== 'All') params.append(key, value);
  });
  const query = params.toString();
  return request(query ? `${API_BASE}?${query}` : API_BASE);
}

export async function fetchStats() {
  return request(`${API_BASE}/stats`);
}

export async function createTask(payload) {
  return request(API_BASE, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function updateTask(id, payload) {
  return request(`${API_BASE}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export async function deleteTask(id) {
  return request(`${API_BASE}/${id}`, {
    method: 'DELETE',
  });
}
