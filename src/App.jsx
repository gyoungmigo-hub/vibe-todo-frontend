import { useEffect, useState } from 'react'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import * as todoApi from './api/todos'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadTodos()
  }, [])

  async function loadTodos() {
    try {
      setLoading(true)
      setError(null)
      const data = await todoApi.fetchTodos()
      setTodos(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function addTodo(title) {
    try {
      setError(null)
      const todo = await todoApi.createTodo(title)
      setTodos((prev) => [todo, ...prev])
    } catch (err) {
      setError(err.message)
    }
  }

  async function editTodo(id, title) {
    try {
      setError(null)
      const todo = await todoApi.updateTodo(id, title)
      setTodos((prev) => prev.map((item) => (item._id === id ? todo : item)))
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  async function removeTodo(id) {
    try {
      setError(null)
      await todoApi.deleteTodo(id)
      setTodos((prev) => prev.filter((item) => item._id !== id))
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Todo</h1>
        <p className="subtitle">{todos.length}개의 할 일</p>
      </header>

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      <TodoInput onAdd={addTodo} disabled={loading} />

      {loading ? (
        <p className="status">불러오는 중...</p>
      ) : (
        <TodoList todos={todos} onEdit={editTodo} onDelete={removeTodo} />
      )}
    </div>
  )
}

export default App
