import { useState } from 'react'

export default function TodoInput({ onAdd, disabled }) {
  const [text, setText] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed || disabled) return

    await onAdd(trimmed)
    setText('')
  }

  return (
    <form className="todo-input" onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="할 일을 입력하세요"
        aria-label="새 할 일"
        disabled={disabled}
      />
      <button type="submit" disabled={disabled}>
        추가
      </button>
    </form>
  )
}
