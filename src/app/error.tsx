'use client' // Error components must be Client Components
 
import { TravelBag } from '@/components/svgs'
import Link from 'next/link'
import { useEffect } from 'react'
 
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error)
  }, [error])
 
  return (
    <div className="not-found-container">
      <div className="travel-bag-container">
        <div className="not-found-title">Oops!</div>
        <div className="not-found-sub">
          Something went wrong! Please try again later
        </div>
        <div className="travel-bag">
          <TravelBag />
        </div>
      </div>
    </div>
  )
}