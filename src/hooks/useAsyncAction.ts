'use client'

import { useState } from 'react'
import { useErrorMessage } from './useErrorMessage'

/** Runs a form action with a loading flag and a translated error message */
export function useAsyncAction() {
  const errorMessage = useErrorMessage()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const run = async (action: () => Promise<void>) => {
    setIsLoading(true)
    setError('')
    try {
      await action()
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setIsLoading(false)
    }
  }

  return { run, isLoading, error }
}
