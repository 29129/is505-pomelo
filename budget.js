export function previewBudget(project, sessions, minutes, editingId) {
  const previous = sessions
    .filter(s => s.projectId === project.id && s.id !== editingId)
    .reduce((sum, s) => sum + s.minutes, 0)
  const used = previous + minutes
  const limit = project.budget * 60
  return { percent: Math.round(100 * used / limit), remaining: limit - used }
}
