import { useState } from 'react'
import { useSummary } from '@/application/store'
import { EmptyState, ErrorState, Loading, PageTitle } from '@/components/states'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import type { Store } from '@/domain/models'
import { rupiah, today } from '@/lib/format'

export default function Overview({ store }: { store: Store }) {
  const [date, setDate] = useState(() => today(store.timezone))
  const { data, error, isPending, refetch } = useSummary(date)
  const figures = data && [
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
        <div className="grid gap-4">
          <Card>
            <CardHeader>
              <CardDescription>Penjualan</CardDescription>
              <CardTitle className="text-3xl font-bold tabular-nums md:text-4xl">{rupiah(data.total)}</CardTitle>
            </CardHeader>
          </Card>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {figures!.map(([label, value]) => (
              <Card key={label} size="sm">
                <CardHeader>
                  <CardDescription>{label}</CardDescription>
                  <CardTitle className="text-lg font-bold tabular-nums group-data-[size=sm]/card:text-lg">
                    {value}
                  </CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
          {data.top_products.length === 0 ? (
            <EmptyState image="cart" title="Belum ada penjualan">
              Penjualan pada tanggal ini muncul di sini setelah aplikasi kasir tersinkron.
            </EmptyState>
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
