import { useShifts } from '@/application/store'
import { EmptyState, ErrorState, Loading, PageTitle } from '@/components/states'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { cashDifference, type Shift, type Store } from '@/domain/models'
import { dateTime, rupiah } from '@/lib/format'

export default function Shifts({ store }: { store: Store }) {
  const { data, error, isPending, refetch } = useShifts()

  return (
    <>
      <PageTitle>Shift</PageTitle>
      {isPending && <Loading />}
      {error && <ErrorState error={error} onRetry={refetch} />}
      {data?.length === 0 && (
        <EmptyState image="history" title="Belum ada shift">
          Shift muncul di sini setelah kasir dibuka dari aplikasi.
        </EmptyState>
      )}
      {!!data?.length && (
        <Card className="py-2">
          <CardContent className="px-2">
            {/* On an upright tablet, tighter cells and wrapped text keep the last column in view. */}
            <Table className="md:max-lg:[&_td]:px-1 md:max-lg:[&_td]:whitespace-normal md:max-lg:[&_th]:px-1 md:max-lg:[&_th]:whitespace-normal">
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
                      {shift.closed_at ? (
                        dateTime(shift.closed_at, store.timezone)
                      ) : (
                        <Badge variant="secondary">Sedang buka</Badge>
                      )}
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
          </CardContent>
        </Card>
      )}
    </>
  )
}

function Difference({ shift }: { shift: Shift }) {
  const difference = cashDifference(shift)
  if (difference === null) return '-'
  if (difference === 0) return <Badge className="bg-green-100 text-green-800">Pas</Badge>
  return (
    <Badge variant="destructive">
      {difference > 0 ? 'Lebih' : 'Kurang'} {rupiah(Math.abs(difference))}
    </Badge>
  )
}
