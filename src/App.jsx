import React, { useEffect, useRef, useState } from 'react'

export default function App() {
  const [todos, setTodos] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('todos') || '[]')
    } catch (e) {
      return []
    }
  })
  const [text, setText] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  function addTodo(e) {
    e.preventDefault()
    const value = text.trim()
    if (!value) return
    const item = { id: Date.now(), text: value, completed: false }
    setTodos((s) => [item, ...s])
    setText('')
    inputRef.current?.focus()
  }

  function toggle(id) {
    setTodos((s) => s.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)))
  }

  function remove(id) {
    setTodos((s) => s.filter((t) => t.id !== id))
  }

  return (
    <div className="app">
      <h1>Simple Todo</h1>

      <form className="todo-form" onSubmit={addTodo} aria-label="Add todo">
        <input
          ref={inputRef}
          className="todo-input"
          placeholder="Add a new todo..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="btn" type="submit">Add</button>
      </form>

      <ul className="todo-list" aria-live="polite">
        {todos.length === 0 && <li className="empty">No todos yet — add one above.</li>}
        {todos.map((t) => (
          <li key={t.id} className={"todo-item" + (t.completed ? ' completed' : '')}>
            <label>
              <input type="checkbox" checked={t.completed} onChange={() => toggle(t.id)} />
              <span className="todo-text">{t.text}</span>
            </label>
            <button className="btn delete" onClick={() => remove(t.id)} aria-label={`Delete ${t.text}`}>
              &times;
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
