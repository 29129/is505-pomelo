import assert from 'node:assert/strict'
import { test } from 'node:test'
import { example, validate } from './server/domain.mjs'

test('Pomelo solo admite sesiones de 1 a 1440 minutos enteros', () => {
  const dataWithDuration = minutes => ({
    projects: example.projects,
    sessions: [{ ...example.sessions[0], minutes }]
  })

  for (const minutes of [1, 1440]) {
    assert.equal(validate(dataWithDuration(minutes)), undefined, `${minutes} debe ser válido`)
  }

  for (const minutes of [0, 1.5, 1441]) {
    assert.match(validate(dataWithDuration(minutes)), /duración válida/, `${minutes} debe rechazarse`)
  }
})
