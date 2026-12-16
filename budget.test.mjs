import test from 'node:test'
import assert from 'node:assert/strict'
import { previewBudget } from './budget.js'

const project = { id: 'biblioteca', budget: 4 }
const sessions = [
  { id: 'a', projectId: 'biblioteca', minutes: 60 },
  { id: 'b', projectId: 'portal', minutes: 120 }
]

test('La vista previa suma solo las sesiones del proyecto seleccionado', () => {
  assert.deepEqual(previewBudget(project, sessions, 60), { percent: 50, remaining: 120 })
})

test('Editar reemplaza la duración anterior sin duplicar la sesión', () => {
  assert.deepEqual(previewBudget(project, sessions, 30, 'a'), { percent: 13, remaining: 210 })
})

test('La vista previa distingue el límite exacto del exceso de tiempo', () => {
  assert.deepEqual(previewBudget(project, sessions, 180), { percent: 100, remaining: 0 })
  assert.deepEqual(previewBudget(project, sessions, 240), { percent: 125, remaining: -60 })
})
