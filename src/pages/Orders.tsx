import { useOrders } from '@/application/store'
import { EmptyState, ErrorState, Loading, PageTitle } from '@/components/states'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Spinner } from '@/components/ui/spinner'
import type { Store } from '@/domain/models'
import { dateTime, rupiah } from '@/lib/format'

export default function Orders({ store }: { store: Store }) {
  const { data, error, isPending, refetch, hasNextPage, fetchNextPage, isFetchingNextPage } = useOrders()
  const orders = data?.pages.flatMap((page) => page.orders)

  return (
    <>
      <PageTitle>Transaksi</PageTitle>
      {isPending && <Loading />}
      {error && <ErrorState error={error} onRetry={refetch} />}
      {orders?.length === 0 && (
        <EmptyState image="history" title="Belum ada transaksi">
          Transaksi muncul di sini setelah aplikasi kasir tersinkron.
        </EmptyState>
      )}
      {!!orders?.length && (
        <Card className="py-0">
          <Accordion type="multiple">
            {orders.map((order) => (
              <AccordionItem key={order.id} value={order.id}>
                <AccordionTrigger className="items-center gap-3 rounded-none px-4 py-4 hover:bg-muted/50 hover:no-underline">
                  <span className="flex flex-1 flex-wrap items-center gap-x-4 gap-y-1">
                    <span className="min-w-40 flex-1">
                      <span className="block font-semibold">{order.customer_name ?? order.receipt_number}</span>
                      <span className="font-normal text-muted-foreground">
                        {order.receipt_number} · {dateTime(order.created_at, store.timezone)} · {order.cashier_name}
                      </span>
                    </span>
                    <Badge variant={order.payment_method === 'CASH' ? 'outline' : 'secondary'}>
                      {order.payment_method === 'CASH' ? 'Tunai' : 'QRIS'}
                    </Badge>
                    <span className="text-base font-bold tabular-nums sm:min-w-28 sm:text-right">
                      {rupiah(order.total)}
                    </span>
                  </span>
                </AccordionTrigger>
                {/* h-auto: the shadcn default measures its own height and cuts the content off. */}
                <AccordionContent className="h-auto px-4 pb-4">
                  <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 rounded-lg bg-muted p-4">
                    {order.items.map((item, index) => (
                      <Row
                        key={index}
                        label={`${item.quantity} × ${item.product_name}`}
                        note={item.note}
                        amount={item.unit_price * item.quantity}
                      />
                    ))}
                    {order.tax > 0 && <Row label={`Pajak ${order.tax_percent}%`} amount={order.tax} />}
                    <Row label="Dibayar" amount={order.paid} />
                    <Row label="Kembalian" amount={order.paid - order.total} />
                  </dl>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Card>
      )}
      {hasNextPage && (
        <Button variant="outline" className="mt-4" disabled={isFetchingNextPage} onClick={() => fetchNextPage()}>
          {isFetchingNextPage && <Spinner aria-label="Memuat" />}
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
