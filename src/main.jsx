import React from 'react'
import { createRoot } from 'react-dom/client'
import { configureStore } from '@reduxjs/toolkit'
import { Provider } from 'react-redux'
import tasks from './tasks'
import Addtask from './Addtask'
import ListTask from './ListTask'
import './style.css'

function loadTasks() {
  try {
    const items = JSON.parse(localStorage.getItem('todo.items'))
    if (Array.isArray(items)) return { items, filter: 'all' }
  } catch {
    // Le navigateur peut bloquer le stockage local.
  }
}

const store = configureStore({ reducer: tasks, preloadedState: loadTasks() })
store.subscribe(() => {
  try {
    localStorage.setItem('todo.items', JSON.stringify(store.getState().items))
  } catch {
    // Les tâches restent utilisables en mémoire.
  }
})

function App() {
  const date = new Date().toLocaleDateString('fr-FR', { dateStyle: 'full' })
  return (
    <main>
      <header>
        <div><time>{date}</time><h1>Mes tâches</h1></div>
        <svg viewBox="0 0 100 100" aria-hidden="true" className="sun">
          <g stroke="#23294b" strokeWidth="3.5" strokeLinecap="round" fill="none">
            {Array.from({ length: 12 }, (_, i) =>
              <path key={i} transform={`rotate(${i * 30} 50 50)`} d="M50 5v9" />
            )}
            <circle cx="50" cy="50" r="29" fill="#ffda62" />
            <path d="M42 43v5m16-5v5M40 56q10 13 20 0" />
          </g>
        </svg>
      </header>
      <Addtask />
      <ListTask />
    </main>
  )
}

createRoot(document.getElementById('root')).render(<Provider store={store}><App /></Provider>)
