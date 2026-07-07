import TodoItem from './TodoItem'

export default function TodoList({ todos, onEdit, onDelete }) {
  if (todos.length === 0) {
    return <p className="empty">할 일이 없습니다. 새로 추가해 보세요.</p>
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo._id}
          todo={todo}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}
