import type { Product, Shift } from '@/domain/models'
import type { StoreRepository } from '@/domain/repositories'
import { api } from './api'

export const storeRepository: StoreRepository = {
  session: () => api('GET', '/session'),
  createStore: (store) => api('POST', '/store', store),
  summary: (date) => api('GET', `/reports/summary?date=${date}`),
  products: () => api<{ products: Product[] }>('GET', '/products').then((res) => res.products),
  saveProduct: ({ id, ...body }) => api('PUT', `/products/${id}`, body),
  archiveProduct: (id) => api('DELETE', `/products/${id}`),
  shifts: () => api<{ shifts: Shift[] }>('GET', '/shifts').then((res) => res.shifts),
  orders: (before) => api('GET', `/orders${before && `?before=${before}`}`),
}
