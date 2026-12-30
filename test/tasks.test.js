import test from 'node:test'
import assert from 'node:assert/strict'
import reducer, { addTask, editTask, removeTask, toggleTask, setFilter, visibleTasks } from '../src/tasks.js'

test('Ajout et validation des descriptions', () => {
  const state = reducer(undefined, addTask('  Lire  '))
  assert.equal(state.items[0].description, 'Lire')
  assert.equal(state.items[0].isDone, false)
  assert.equal(reducer(state, addTask('  ')), state)
})

test('Filtres, modification et suppression par identifiant', () => {
  let state = reducer(undefined, addTask('Lire'))
  const { id } = state.items[0]
  state = reducer(state, addTask('Courir'))
  state = reducer(state, toggleTask(id))
  state = reducer(state, editTask({ id, description: 'Lire un roman' }))
  assert.equal(visibleTasks(state).length, 2)
  assert.deepEqual(visibleTasks(reducer(state, setFilter('done'))),
    [{ id, description: 'Lire un roman', isDone: true }])
  assert.equal(visibleTasks(reducer(state, setFilter('todo')))[0].description, 'Courir')
  assert.equal(reducer(state, toggleTask(id)).items[1].isDone, false)
  assert.equal(reducer(state, removeTask(id)).items.length, 1)
})
