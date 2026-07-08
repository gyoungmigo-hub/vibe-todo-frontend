const API_BASE = `${import.meta.env.VITE_API_URL}/todos`

async function request(url, options) {
  const res = await fetch(url, options)
  const data = await res.json().catch(() => ({}))

  if (!res.ok) {
    throw new Error(data.message || '요청에 실패했습니다.')
  }

  return data
}

export function fetchTodos() {
  return request(API_BASE)
}

export function createTodo(title) {
  return request(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  })
}

export function updateTodo(id, title) {
  return request(`${API_BASE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  })
}

export function deleteTodo(id) {
  return request(`${API_BASE}/${id}`, { method: 'DELETE' })
}
