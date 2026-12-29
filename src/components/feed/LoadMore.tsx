'use client'

import { useEffect } from 'react'
import { useInView } from 'react-intersection-observer'
import { Spinner } from '@/components/ui/Spinner'

// Loads the next page when the end of the list scrolls into view
export function LoadMore({ hasMore, loading, onLoad }: { hasMore: boolean; loading: boolean; onLoad: () => void }) {
  const { ref, inView } = useInView({ rootMargin: '400px' })

  useEffect(() => {
    if (inView && hasMore && !loading) onLoad()
  }, [inView, hasMore, loading, onLoad])

  if (!hasMore && !loading) return null
  return (
    <div ref={ref} className="flex justify-center py-6">
      <Spinner />
    </div>
  )
}
