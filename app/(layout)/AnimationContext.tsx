'use client'

import type { ReactNode } from 'react'
import { createContext, useContext, useState } from 'react'

type AnimationContextType = {
  heroReady: boolean
  setHeroReady: (ready: boolean) => void
}

const AnimationContext = createContext<AnimationContextType | undefined>(
  undefined,
)

export const AnimationProvider = (props: { children: ReactNode }) => {
  const [heroReady, setHeroReady] = useState(false)

  return (
    <AnimationContext.Provider
      value={{
        heroReady,
        setHeroReady,
      }}
    >
      {props.children}
    </AnimationContext.Provider>
  )
}

export const useAnimation = () => {
  const context = useContext(AnimationContext)
  if (context === undefined) {
    throw new Error('useAnimation must be used within an AnimationProvider')
  }
  return context
}
