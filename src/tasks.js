import { createSlice, nanoid } from '@reduxjs/toolkit'

const tasks = createSlice({
  name: 'tasks',
  initialState: { items: [], filter: 'all' },
  reducers: {
    addTask: {
      prepare(description) {
        return { payload: { id: nanoid(), description: description.trim(), isDone: false } }
      },
      reducer(state, { payload }) {
        if (!payload.description) return
        state.items.unshift(payload)
        if (state.filter === 'done') state.filter = 'all'
      },
    },
    editTask(state, { payload }) {
      const task = state.items.find(item => item.id === payload.id)
      if (task && payload.description.trim()) task.description = payload.description.trim()
    },
    toggleTask(state, { payload }) {
      const task = state.items.find(item => item.id === payload)
      if (task) task.isDone = !task.isDone
    },
    removeTask(state, { payload }) {
      state.items = state.items.filter(item => item.id !== payload)
    },
    setFilter(state, { payload }) {
      state.filter = payload
    },
  },
})

export function visibleTasks({ items, filter }) {
  if (filter === 'all') return items
  return items.filter(task => task.isDone === (filter === 'done'))
}

export const { addTask, editTask, toggleTask, removeTask, setFilter } = tasks.actions
export default tasks.reducer
