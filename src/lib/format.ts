const money = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 })

export const rupiah = (amount: number) => money.format(amount)

/** Times are shown in the store's timezone, not the browser's. */
export const dateTime = (iso: string, timeZone: string) =>
  new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeStyle: 'short', timeZone }).format(new Date(iso))

/** Today in the store's timezone, as YYYY-MM-DD. */
export const today = (timeZone: string) => new Intl.DateTimeFormat('en-CA', { timeZone }).format(new Date())
