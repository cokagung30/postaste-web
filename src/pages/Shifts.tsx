import { useQuery } from '@tanstack/react-query'
import { Empty, ErrorState, Loading, PageTitle } from '@/components/states'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { api, type Shift, type Store } from '@/lib/api'
import { dateTime, rupiah } from '@/lib/format'

export default function Shifts({ store }: { store: Store }) {
  const { data, error, isPending, refetch } = useQuery({
    queryKey: ['shifts'],
    queryFn: () => api<{ shifts: Shift[] }>('GET', '/shifts').then((res) => res.shifts),
  })

  return (
    <>
      <PageTitle>Shift</PageTitle>
      {isPending && <Loading />}
      {error && <ErrorState error={error} onRetry={refetch} />}
      {data?.length === 0 && <Empty>Belum ada kasir yang dibuka.</Empty>}
      {!!data?.length && (
        <div className="rounded-xl border bg-card p-2">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Kasir</TableHead>
                <TableHead>Dibuka</TableHead>
                <TableHead>Ditutup</TableHead>
                <TableHead className="text-right">Transaksi</TableHead>
                <TableHead className="text-right">Tunai</TableHead>
                <TableHead className="text-right">QRIS</TableHead>
                <TableHead className="text-right">Seharusnya di laci</TableHead>
                <TableHead className="text-right">Selisih</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((shift) => (
                <TableRow key={shift.id}>
                  <TableCell className="font-medium">{shift.cashier_name}</TableCell>
                  <TableCell>{dateTime(shift.opened_at, store.timezone)}</TableCell>
                  <TableCell>
                    {shift.closed_at ? dateTime(shift.closed_at, store.timezone) : <Badge>Sedang buka</Badge>}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">{shift.order_count}</TableCell>
                  <TableCell className="text-right tabular-nums">{rupiah(shift.cash_sales)}</TableCell>
                  <TableCell className="text-right tabular-nums">{rupiah(shift.qris_sales)}</TableCell>
                  <TableCell className="text-right tabular-nums">{rupiah(shift.expected_cash)}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    <Difference shift={shift} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </>
  )
}

function Difference({ shift }: { shift: Shift }) {
  if (shift.counted_cash === null) return '-'
  const difference = shift.counted_cash - shift.expected_cash
  if (difference === 0) return <span className="font-semibold text-green-800">Pas</span>
  return (
    <span className="font-semibold text-destructive">
      {difference > 0 ? 'Lebih' : 'Kurang'} {rupiah(Math.abs(difference))}
    </span>
  )
}
