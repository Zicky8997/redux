import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Plus } from 'lucide-react'
import { addTask } from './tasks'

export default function Addtask() {
  const [text, setText] = useState('')
  const dispatch = useDispatch()

  function submit(event) {
    event.preventDefault()
    if (!text.trim()) return
    dispatch(addTask(text))
    setText('')
    event.currentTarget.elements.description.focus()
  }

  return (
    <form onSubmit={submit} className="add">
      <input name="description" aria-label="Nouvelle tâche" placeholder="Ajouter une tâche…"
        value={text} onChange={event => setText(event.target.value)} required />
      <button className="primary" aria-label="Ajouter"><Plus /><span>Ajouter</span></button>
    </form>
  )
}
