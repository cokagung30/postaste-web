import { Archive, Pencil, Plus } from 'lucide-react'
import { type FormEvent, useState } from 'react'
import { useArchiveProduct, useProducts, useSaveProduct } from '@/application/store'
import { EmptyState, ErrorAlert, ErrorState, Loading, PageTitle } from '@/components/states'
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Spinner } from '@/components/ui/spinner'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { newProduct, type Product } from '@/domain/models'
import { rupiah } from '@/lib/format'

export default function Products() {
  const [editing, setEditing] = useState<Product | null>(null)
  const [archiving, setArchiving] = useState<Product | null>(null)
  const { data, error, isPending, refetch } = useProducts()
  const save = useSaveProduct()
  const archive = useArchiveProduct()

  function edit(product: Product) {
    save.reset()
    setEditing(product)
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    save.mutate(
      {
        id: editing!.id,
        name: String(form.get('name')).trim(),
        category: String(form.get('category')).trim(),
        price: Number(form.get('price')),
      },
      { onSuccess: () => setEditing(null) },
    )
  }

  const categories = [...new Set(data?.map((product) => product.category))]
  const isNew = !data?.some((product) => product.id === editing?.id)

  const addButton = (
    <Button size="lg" onClick={() => edit(newProduct())}>
      <Plus aria-hidden /> Tambah menu
    </Button>
  )

  return (
    <>
      <PageTitle action={!!data?.length && addButton}>Menu</PageTitle>
      {isPending && <Loading />}
      {error && <ErrorState error={error} onRetry={refetch} />}
      {data?.length === 0 && (
        <EmptyState image="menu" title="Belum ada menu" action={addButton}>
          Tambahkan menu pertama agar kasir bisa mulai berjualan.
        </EmptyState>
      )}
      {!!data?.length && (
        <Card className="py-2">
          <CardContent className="px-2">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nama</TableHead>
                  <TableHead>Kategori</TableHead>
                  <TableHead className="text-right">Harga</TableHead>
                  <TableHead>
                    <span className="sr-only">Aksi</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell className="font-medium">{product.name}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{product.category}</Badge>
                    </TableCell>
                    <TableCell className="text-right tabular-nums">{rupiah(product.price)}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Ubah ${product.name}`}
                        onClick={() => edit(product)}
                      >
                        <Pencil aria-hidden />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Arsipkan ${product.name}`}
                        onClick={() => {
                          archive.reset()
                          setArchiving(product)
                        }}
                      >
                        <Archive aria-hidden />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      <Dialog open={!!editing} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{isNew ? 'Tambah menu' : 'Ubah menu'}</DialogTitle>
            <DialogDescription>Kasir melihat perubahan setelah memuat ulang menu.</DialogDescription>
          </DialogHeader>
          <ErrorAlert error={save.error} />
          <form key={editing?.id} onSubmit={onSubmit}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="name">Nama</FieldLabel>
                <Input id="name" name="name" required maxLength={80} defaultValue={editing?.name} />
              </Field>
              <Field>
                <FieldLabel htmlFor="category">Kategori</FieldLabel>
                <Input
                  id="category"
                  name="category"
                  required
                  maxLength={40}
                  list="categories"
                  defaultValue={editing?.category}
                  placeholder="Makanan"
                />
                <datalist id="categories">
                  {categories.map((category) => (
                    <option key={category} value={category} />
                  ))}
                </datalist>
              </Field>
              <Field>
                <FieldLabel htmlFor="price">Harga (Rp)</FieldLabel>
                <Input
                  id="price"
                  name="price"
                  type="number"
                  required
                  min={0}
                  max={1_000_000_000}
                  step={1}
                  defaultValue={isNew ? '' : editing?.price}
                />
              </Field>
              <Button type="submit" size="lg" disabled={save.isPending}>
                {save.isPending && <Spinner aria-label="Menyimpan" />}
                Simpan
              </Button>
            </FieldGroup>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!archiving} onOpenChange={(open) => !open && setArchiving(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Arsipkan {archiving?.name}?</AlertDialogTitle>
            <AlertDialogDescription>
              Menu ini hilang dari kasir. Transaksi lama tetap tersimpan. Menu yang diarsipkan belum bisa dikembalikan
              dari dashboard.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <ErrorAlert error={archive.error} />
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <Button
              variant="destructive"
              disabled={archive.isPending}
              onClick={() => archive.mutate(archiving!.id, { onSuccess: () => setArchiving(null) })}
            >
              Arsipkan
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
