import { useState } from 'react'
import TaskInput from './TaskInput.jsx'
import TaskList from './TaskList.jsx'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [taskText, setTaskText] = useState('')

  function addTask(event) {
    event.preventDefault()
    const text = taskText.trim()
    if (!text) return
    const newTask = { id: crypto.randomUUID(), text }
    setTasks(prev => [...prev, newTask])
    setTaskText('')
  }

  function deleteTask(id) {
    setTasks(prev => prev.filter(task => task.id !== id))
  }

  return (
    <main className="todo-app">
      <h1>Список дел</h1>
      <TaskInput
        taskText={taskText}
        onTextChange={setTaskText}
        onAdd={addTask}
      />
      <TaskList tasks={tasks} onDelete={deleteTask} />
    </main>
  )
}

export default App