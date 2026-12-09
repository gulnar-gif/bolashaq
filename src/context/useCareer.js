import { createContext, useContext } from 'react'

export const CareerContext = createContext(null)

export function useCareer() {
  const context = useContext(CareerContext)
  if (!context) throw new Error('useCareer must be used inside CareerProvider')
  return context
}
