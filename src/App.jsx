import { useState } from 'react'
import useLocalStorage from './hooks/useLocalStorage'
import TodoHeader from './components/TodoHeader'
import TodoForm from './components/TodoForm'
import TodoFilter from './components/TodoFilter'
import TodoList from './components/TodoList'
import TodoFooter from './components/TodoFooter'
import './App.css'

function App() {
  const [tasks, setTasks] = useLocalStorage('todo-tasks', [])
  const [inputValue, setInputValue] = useState('')
  const [filter, setFilter] = useState('all')

  const totalCount = tasks.length
  const remainingCount = tasks.filter(t => !t.completed).length
  const completedCount = tasks.filter(t => t.completed).length

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  })

  const addTask = () => {
    if (inputValue.trim() === '') return
    const newTask = {
      id: Date.now(),
      text: inputValue.trim(),
      completed: false,
    }
    setTasks([newTask, ...tasks])
    setInputValue('')
  }

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const deleteTask = (id) => {
    if (window.confirm('Удалить задачу?')) {
      setTasks(tasks.filter(task => task.id !== id))
    }
  }

  const editTask = (id, newText) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, text: newText } : task
    ))
  }

  const clearCompleted = () => {
    setTasks(tasks.filter(task => !task.completed))
  }

  const deleteAllTasks = () => {
    setTasks([])
  }

  return (
    <div className="todo-container">
      <TodoHeader />
      <TodoForm
        inputValue={inputValue}
        setInputValue={setInputValue}
        onAddTask={addTask}
      />
      <TodoFilter
        filter={filter}
        setFilter={setFilter}
        totalCount={totalCount}
        remainingCount={remainingCount}
        completedCount={completedCount}
        onClearCompleted={clearCompleted}
      />
      <TodoList
        tasks={filteredTasks}
        onToggleTask={toggleTask}
        onDeleteTask={deleteTask}
        onEditTask={editTask}
      />
      {tasks.length > 0 && (
        <TodoFooter
          remainingCount={remainingCount}
          completedCount={completedCount}
          onDeleteAll={deleteAllTasks}
        />
      )}
      <div className="tips">
        <small>💡 Дважды кликните по задаче для редактирования</small>
      </div>
    </div>
  )
}

export default App
