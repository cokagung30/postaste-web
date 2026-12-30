import { supabase } from './supabase'

export type Store = { id: string; name: string; timezone: string; tax_percent: number }
export type Product = { id: string; name: string; category: string; price: number }
export type Shift = {
  id: string
  cashier_name: string
  opened_at: string
  opening_cash: number
  closed_at: string | null
  counted_cash: number | null
  order_count: number
  cash_sales: number
  qris_sales: number
  expected_cash: number
}
export type OrderItem = {
  product_id: string
  product_name: string
  unit_price: number
  quantity: number
  note: string | null
}
export type Order = {
  id: string
  receipt_number: string
  customer_name: string | null
  subtotal: number
  tax_percent: number
  tax: number
  total: number
  payment_method: 'CASH' | 'QRIS'
  paid: number
  cashier_name: string
  created_at: string
  items: OrderItem[]
}
export type Session = { user: { id: string; email: string; name: string }; store: Store | null }
export type Summary = {
  date: string
  order_count: number
  total: number
  tax: number
  cash: number
  qris: number
  top_products: { name: string; quantity: number; revenue: number }[]
}

export class ApiError extends Error {
  code: string
  constructor(code: string, message: string) {
    super(message)
    this.code = code
  }
}

export async function api<T>(method: string, path: string, body?: unknown): Promise<T> {
  const { data } = await supabase.auth.getSession()
  let res: Response
  try {
    res = await fetch(`${import.meta.env.VITE_API_URL}/v1${path}`, {
      method,
      headers: {
        Authorization: `Bearer ${data.session?.access_token ?? ''}`,
        'Content-Type': 'application/json',
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    throw new ApiError('network', 'Tidak bisa terhubung ke server. Periksa koneksi internet.')
  }
  if (res.status === 204) return undefined as T
  const json = await res.json().catch(() => null)
  if (!res.ok) {
    throw new ApiError(json?.error?.code ?? 'unknown', json?.error?.message ?? 'Terjadi gangguan. Coba lagi.')
  }
  return json as T
}
