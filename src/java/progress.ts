import { useEffect, useState } from 'react'
import { availableTopicIds } from './routes'

interface Progress {
  completed: string[]
  last: string | null
  scores: Record<string, number>
}

const storageKey = 'codekarke.core-java.progress.v1'
const emptyProgress: Progress = { completed: [], last: null, scores: {} }
const isTopic = (id: unknown): id is string => availableTopicIds.some((topicId) => topicId === id)

export function progressPercentage(completed: number) {
  return Math.round(completed / availableTopicIds.length * 100)
}

export function readCourseProgress(): Progress {
  try {
    const saved: Partial<Progress> | null = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    const completed = Array.isArray(saved?.completed) ? [...new Set(saved.completed.filter(isTopic))] : []
    const scores = Object.fromEntries(availableTopicIds.flatMap((id) => {
      const score = saved?.scores?.[id]
      return typeof score === 'number' && Number.isInteger(score) && score >= 0 && score <= 5 ? [[id, score]] : []
    }))

    return { completed, last: isTopic(saved?.last) ? saved.last : null, scores }
  } catch {
    return emptyProgress
  }
}

export function useCourseProgress(topicId?: string) {
  const [progress, setProgress] = useState(readCourseProgress)
  const [storageError, setStorageError] = useState(false)

  useEffect(() => {
    if (topicId) setProgress((current) => current.last === topicId ? current : { ...current, last: topicId })
  }, [topicId])

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(progress))
    } catch {
      setStorageError(true)
    }
  }, [progress])

  return {
    progress,
    storageError,
    toggleCompleted: (id: string) => setProgress((current) => ({
      ...current,
      completed: current.completed.includes(id)
        ? current.completed.filter((completed) => completed !== id)
        : [...current.completed, id],
    })),
    saveScore: (id: string, score: number) => setProgress((current) => ({
      ...current,
      scores: { ...current.scores, [id]: score },
    })),
    reset: () => setProgress(emptyProgress),
  }
}
