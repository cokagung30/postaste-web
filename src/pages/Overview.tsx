import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { Empty, ErrorState, Loading, PageTitle } from '@/components/states'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { api, type Store, type Summary } from '@/lib/api'
import { rupiah, today } from '@/lib/format'

export default function Overview({ store }: { store: Store }) {
  const [date, setDate] = useState(() => today(store.timezone))
  const { data, error, isPending, refetch } = useQuery({
    queryKey: ['summary', date],
    queryFn: () => api<Summary>('GET', `/reports/summary?date=${date}`),
  })
  const figures = data && [
    ['Penjualan', rupiah(data.total)],
    ['Transaksi', String(data.order_count)],
    ['Tunai', rupiah(data.cash)],
    ['QRIS', rupiah(data.qris)],
    ['Pajak terkumpul', rupiah(data.tax)],
  ]

  return (
    <>
      <PageTitle
        action={
          <Input
            type="date"
            aria-label="Tanggal"
            className="w-auto bg-card"
            value={date}
            max={today(store.timezone)}
            onChange={(event) => event.target.value && setDate(event.target.value)}
          />
        }
      >
        Ringkasan
      </PageTitle>
      {isPending && <Loading />}
      {error && <ErrorState error={error} onRetry={refetch} />}
      {data && (
        <div className="grid gap-6">
          <dl className="grid grid-cols-2 gap-3 lg:grid-cols-5">
            {figures!.map(([label, value]) => (
              <div key={label} className="rounded-xl border bg-card p-4">
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="mt-1 text-xl font-bold tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
          {data.top_products.length === 0 ? (
            <Empty>Belum ada penjualan yang tersinkron pada tanggal ini.</Empty>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>Menu terlaris</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Menu</TableHead>
                      <TableHead className="text-right">Terjual</TableHead>
                      <TableHead className="text-right">Penjualan (sebelum pajak)</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data.top_products.map((product) => (
                      <TableRow key={product.name}>
                        <TableCell className="font-medium">{product.name}</TableCell>
                        <TableCell className="text-right tabular-nums">{product.quantity}</TableCell>
                        <TableCell className="text-right tabular-nums">{rupiah(product.revenue)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </>
  )
}
