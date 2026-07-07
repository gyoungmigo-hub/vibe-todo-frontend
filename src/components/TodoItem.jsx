import { useState } from 'react'

export default function TodoItem({ todo, onEdit, onDelete }) {
  const [editing, setEditing] = useState(false)
  const [text, setText] = useState(todo.title)
  const [saving, setSaving] = useState(false)

  function startEdit() {
    setText(todo.title)
    setEditing(true)
  }

  function cancelEdit() {
    setText(todo.title)
    setEditing(false)
  }

  async function saveEdit() {
    const trimmed = text.trim()
    if (!trimmed || trimmed === todo.title) {
      cancelEdit()
      return
    }

    try {
      setSaving(true)
      await onEdit(todo._id, trimmed)
      setEditing(false)
    } catch {
      // error is shown in App
    } finally {
      setSaving(false)
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      e.preventDefault()
      saveEdit()
    }
    if (e.key === 'Escape') {
      cancelEdit()
    }
  }

  if (editing) {
    return (
      <li className="todo-item editing">
        <input
          className="edit-input"
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
          disabled={saving}
          aria-label="할 일 수정"
        />
        <div className="todo-actions">
          <button
            type="button"
            className="save-btn"
            onClick={saveEdit}
            disabled={saving}
          >
            저장
          </button>
          <button
            type="button"
            className="cancel-btn"
            onClick={cancelEdit}
            disabled={saving}
          >
            취소
          </button>
        </div>
      </li>
    )
  }

  return (
    <li className="todo-item">
      <span className="todo-title">{todo.title}</span>
      <div className="todo-actions">
        <button type="button" className="edit-btn" onClick={startEdit}>
          수정
        </button>
        <button
          type="button"
          className="delete-btn"
          onClick={() => onDelete(todo._id)}
          aria-label="삭제"
        >
          삭제
        </button>
      </div>
    </li>
  )
}
