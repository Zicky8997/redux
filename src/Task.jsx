import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Check, Pencil, Trash2, X } from 'lucide-react'
import { editTask, removeTask, toggleTask } from './tasks'

export default function Task({ task }) {
  const { id, description, isDone } = task
  const [draft, setDraft] = useState(null)
  const dispatch = useDispatch()

  function save(event) {
    event.preventDefault()
    if (!draft.trim()) return
    dispatch(editTask({ id, description: draft }))
    setDraft(null)
  }

  if (draft !== null) {
    return (
      <li>
        <form onSubmit={save} onKeyDown={event => {
          if (event.key === 'Escape') setDraft(null)
        }}>
          <input aria-label="Description" autoFocus required value={draft}
            onChange={event => setDraft(event.target.value)} />
          <button aria-label="Enregistrer" disabled={!draft.trim()}><Check /></button>
          <button type="button" aria-label="Annuler" onClick={() => setDraft(null)}><X /></button>
        </form>
      </li>
    )
  }

  return (
    <li>
      <label>
        <input type="checkbox" checked={isDone} onChange={() => dispatch(toggleTask(id))} />
        <span>{description}</span>
      </label>
      <button aria-label={`Modifier ${description}`} onClick={() => setDraft(description)}><Pencil /></button>
      <button className="delete" aria-label={`Supprimer ${description}`}
        onClick={() => dispatch(removeTask(id))}><Trash2 /></button>
    </li>
  )
}
