import React, { useState } from 'react'
import { useTasks, useTasksDispatch } from './Hook/useTask'

interface Task {
  id: number
  text: string
  done: boolean
}

export default function TaskList(): React.ReactNode {
  const tasks = useTasks()
  const dispatch = useTasksDispatch()
  const [editId, setEditId] = useState<number | null>(null)
  const [editText, setEditText] = useState<string>('')

  function handleEdit(task: Task) {
    setEditId(task.id)
    setEditText(task.text)
  }

  function handleSaveEdit(task: Task): void {
    dispatch({ type: 'changed', id: task.id, text: editText, done: task.done })
    setEditId(null)
  }

  function handleToggle(task: Task):void {
    dispatch({ type: 'changed', id: task.id, text: task.text, done: !task.done })
  }

  function handleDelete(id: number) : void{
    dispatch({ type: 'deleted', id })
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {tasks.map(task => (
        <li key={task.id}>
          <input
            type="checkbox"
            checked={task.done}
            onChange={() => handleToggle(task)}
          />

          {editId === task.id ? (
            <>
              <input
                value={editText}
                onChange={e => setEditText(e.target.value)}
              />
              <button onClick={() => handleSaveEdit(task)}>Save</button>
            </>
          ) : (
            <span >
              {task.text}
            </span>
          )}

          {editId !== task.id && (
            <button onClick={() => handleEdit(task)}>Edit</button>
          )}
          <button onClick={() => handleDelete(task.id)}>Delete</button>
        </li>
      ))}
    </ul>
  )
}