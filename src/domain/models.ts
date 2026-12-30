/** Field names match the API (openapi.yaml in the backend), so no mapping layer is needed. */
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
export type OrderPage = { orders: Order[]; next: string | null }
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

/** Counted minus expected cash. Null while the till is open. */
export const cashDifference = (shift: Shift) =>
  shift.counted_cash === null ? null : shift.counted_cash - shift.expected_cash

/** The ID is made here, so pressing save again after a lost reply cannot add the product twice. */
export const newProduct = (): Product => ({ id: crypto.randomUUID(), name: '', category: '', price: 0 })
