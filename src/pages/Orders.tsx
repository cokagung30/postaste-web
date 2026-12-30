import { useInfiniteQuery } from '@tanstack/react-query'
import { Empty, ErrorState, Loading, PageTitle } from '@/components/states'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { api, type Order, type Store } from '@/lib/api'
import { dateTime, rupiah } from '@/lib/format'

export default function Orders({ store }: { store: Store }) {
  const { data, error, isPending, refetch, hasNextPage, fetchNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey: ['orders'],
    initialPageParam: '',
    queryFn: ({ pageParam }) =>
      api<{ orders: Order[]; next: string | null }>('GET', `/orders${pageParam && `?before=${pageParam}`}`),
    getNextPageParam: (page) => page.next,
  })
  const orders = data?.pages.flatMap((page) => page.orders)

  return (
    <>
      <PageTitle>Transaksi</PageTitle>
      {isPending && <Loading />}
      {error && <ErrorState error={error} onRetry={refetch} />}
      {orders?.length === 0 && <Empty>Belum ada transaksi yang tersinkron.</Empty>}
      <ul className="grid gap-2">
        {orders?.map((order) => (
          <li key={order.id}>
            <details className="rounded-xl border bg-card">
              <summary className="flex cursor-pointer flex-wrap items-center gap-x-4 gap-y-1 p-4">
                <span className="min-w-40 flex-1">
                  <span className="block font-semibold">{order.customer_name ?? order.receipt_number}</span>
                  <span className="text-sm text-muted-foreground">
                    {order.receipt_number} · {dateTime(order.created_at, store.timezone)} · {order.cashier_name}
                  </span>
                </span>
                <Badge variant="secondary">{order.payment_method === 'CASH' ? 'Tunai' : 'QRIS'}</Badge>
                <span className="font-bold tabular-nums">{rupiah(order.total)}</span>
              </summary>
              <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 border-t p-4 text-sm">
                {order.items.map((item, index) => (
                  <Row key={index} label={`${item.quantity} × ${item.product_name}`} note={item.note} amount={item.unit_price * item.quantity} />
                ))}
                {order.tax > 0 && <Row label={`Pajak ${order.tax_percent}%`} amount={order.tax} />}
                <Row label="Dibayar" amount={order.paid} />
                <Row label="Kembalian" amount={order.paid - order.total} />
              </dl>
            </details>
          </li>
        ))}
      </ul>
      {hasNextPage && (
        <Button variant="outline" className="mt-4" disabled={isFetchingNextPage} onClick={() => fetchNextPage()}>
          Muat lebih banyak
        </Button>
      )}
    </>
  )
}

function Row({ label, note, amount }: { label: string; note?: string | null; amount: number }) {
  return (
    <>
      <dt>
        {label}
        {note && <span className="block text-muted-foreground">{note}</span>}
      </dt>
      <dd className="text-right tabular-nums">{rupiah(amount)}</dd>
    </>
  )
}
