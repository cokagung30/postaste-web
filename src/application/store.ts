import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useRepositories } from './repositories'

export function useCreateStore() {
  const { store } = useRepositories()
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: store.createStore,
    // Also after an error: the store may exist already, created from the phone.
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['session'] }),
  })
}

export function useSummary(date: string) {
  const { store } = useRepositories()
  return useQuery({ queryKey: ['summary', date], queryFn: () => store.summary(date) })
}

export function useProducts() {
  const { store } = useRepositories()
  return useQuery({ queryKey: ['products'], queryFn: store.products })
}

export function useSaveProduct() {
  const { store } = useRepositories()
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: store.saveProduct,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['products'] }),
  })
}

export function useArchiveProduct() {
  const { store } = useRepositories()
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: store.archiveProduct,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['products'] }),
  })
}

export function useShifts() {
  const { store } = useRepositories()
  return useQuery({ queryKey: ['shifts'], queryFn: store.shifts })
}

export function useOrders() {
  const { store } = useRepositories()
  return useInfiniteQuery({
    queryKey: ['orders'],
    initialPageParam: '',
    queryFn: ({ pageParam }) => store.orders(pageParam),
    getNextPageParam: (page) => page.next,
  })
}
