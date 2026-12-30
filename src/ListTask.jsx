import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setFilter, visibleTasks } from './tasks'
import Task from './Task'

const labels = { all: 'Toutes', todo: 'À faire', done: 'Terminées' }

export default function ListTask() {
  const items = useSelector(state => state.items)
  const filter = useSelector(state => state.filter)
  const dispatch = useDispatch()
  const visible = visibleTasks({ items, filter })
  const done = items.filter(task => task.isDone).length

  return (
    <>
      <nav aria-label="Filtrer les tâches">
        {Object.entries(labels).map(([key, label]) =>
          <button key={key} aria-pressed={filter === key} onClick={() => dispatch(setFilter(key))}>
            {label}
          </button>
        )}
      </nav>
      {visible.length ? (
        <ul>{visible.map(task => <Task key={task.id} task={task} />)}</ul>
      ) : (
        <p role="status">{!items.length ? 'Ajoute ta première tâche pour commencer.'
          : filter === 'done' ? 'Aucune tâche terminée.' : 'Tout est fait !'}</p>
      )}
      <footer aria-live="polite">
        <progress aria-label="Progression" value={done} max={items.length || 1} />
        {done} / {items.length} {done > 1 ? 'terminées' : 'terminée'}
      </footer>
    </>
  )
}
