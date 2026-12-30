import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { useRepositories } from './repositories'

/** The signed-in user's ID, null when signed out, undefined while unknown. */
export function useUserId() {
  const { auth } = useRepositories()
  const queryClient = useQueryClient()
  const [userId, setUserId] = useState<string | null>()
  useEffect(
    () =>
      auth.onUserChange((id) => {
        // Another account must never see the previous one's cached data.
        if (id === null) queryClient.clear()
        setUserId(id)
      }),
    [auth, queryClient],
  )
  return userId
}

export function useSession(userId: string | null | undefined) {
  const { store } = useRepositories()
  return useQuery({ queryKey: ['session', userId], queryFn: store.session, enabled: !!userId })
}

/** On success useUserId notices the new user. Data is true when the email must be confirmed first. */
export function useSignIn() {
  const { auth } = useRepositories()
  return useMutation({
    mutationFn: async ({ name, email, password }: { name?: string; email: string; password: string }) => {
      if (name !== undefined) return auth.register(name, email, password)
      await auth.signIn(email, password)
      return false
    },
  })
}

export function useGoogleSignIn() {
  const { auth } = useRepositories()
  return useMutation({ mutationFn: auth.signInWithGoogle })
}

export const useSignOut = () => useRepositories().auth.signOut
