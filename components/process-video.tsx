'use client'

import { useState } from 'react'

interface ProcessVideoProps {
  src: string
  poster: string
  title: string
  className?: string
}

export default function ProcessVideo({ src, poster, title, className = '' }: ProcessVideoProps) {
  const [isReady, setIsReady] = useState(false)
  const [hasError, setHasError] = useState(false)

  return (
    <div className={`relative overflow-hidden bg-[#211f1b] ${className}`}>
      <video
        controls
        preload="metadata"
        poster={poster}
        aria-label={title}
        onCanPlay={() => setIsReady(true)}
        onError={() => setHasError(true)}
        className="h-full w-full object-cover"
      >
        <source src={src} type="video/mp4" />
        Your browser does not support video playback.
      </video>
      {!isReady && (
        <div className="pointer-events-none absolute inset-x-0 bottom-14 flex justify-center px-4">
          <p className="rounded-full border border-[#c8a96b]/30 bg-[#11110f]/85 px-4 py-2 text-center text-xs tracking-wide text-[#e6dfd2]">
            {hasError ? `Add video: ${src.replace(/^\//, '')}` : 'Production film'}
          </p>
        </div>
      )}
    </div>
  )
}
