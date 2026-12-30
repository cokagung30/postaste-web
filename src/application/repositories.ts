import { createContext, useContext } from 'react'
import type { Repositories } from '@/domain/repositories'

/** main.tsx fills this in, so pages and hooks never import the data layer. */
export const RepositoriesContext = createContext<Repositories | null>(null)

export function useRepositories() {
  const repositories = useContext(RepositoriesContext)
  if (!repositories) throw new Error('RepositoriesContext belum diisi')
  return repositories
}
