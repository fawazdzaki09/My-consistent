import { useEffect, useState } from 'react'

const CATEGORIES = ['Spiritual', 'Health', 'Learning', 'Productivity', 'Personal']
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

export function isValidHabit(habit) {
  if (!habit || typeof habit !== 'object') return false

  const uniqueDates = Array.isArray(habit.completedDates)
    ? new Set(habit.completedDates)
    : new Set()

  return (
    Number.isInteger(habit.id) &&
    typeof habit.name === 'string' &&
    habit.name.trim() !== '' &&
    CATEGORIES.includes(habit.category) &&
    (habit.targetType === undefined || ['daily', 'weekly'].includes(habit.targetType)) &&
    Number.isInteger(habit.target) &&
    habit.target >= 1 &&
    habit.target <= 7 &&
    Array.isArray(habit.completedDates) &&
    habit.completedDates.every((date) => typeof date === 'string' && DATE_PATTERN.test(date)) &&
    uniqueDates.size === habit.completedDates.length &&
    typeof habit.createdAt === 'string' &&
    DATE_PATTERN.test(habit.createdAt)
  )
}

function isValidHabitList(parsedValue) {
  if (!Array.isArray(parsedValue) || !parsedValue.every(isValidHabit)) {
    return false
  }

  const uniqueIds = new Set(parsedValue.map((habit) => habit.id))
  return uniqueIds.size === parsedValue.length
}

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const storedValue = window.localStorage.getItem(key)

      if (storedValue === null) {
        return initialValue.map(normalizeHabit)
      }

      const parsedValue = JSON.parse(storedValue)

      if (!isValidHabitList(parsedValue)) {
        window.localStorage.removeItem(key)
        return initialValue
      }

      return parsedValue.map(normalizeHabit)
    } catch {
      window.localStorage.removeItem(key)
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Aplikasi tetap dapat berjalan jika penyimpanan browser tidak tersedia.
    }
  }, [key, value])

  return [value, setValue]
}

export function normalizeHabit(habit) {
  const targetType = habit.targetType === 'daily' ? 'daily' : 'weekly'
  return {
    ...habit,
    targetType,
    target: targetType === 'daily' ? 1 : habit.target,
  }
}

export default useLocalStorage
