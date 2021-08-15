export type CurrencyProps = (
  cur: number | string,
  curType?: 'INR' | 'USD' | string,
) => string | null
export const currency: CurrencyProps = (cur, curType = 'INR') => {
  if (cur) {
    const curConv = typeof cur === 'string' ? parseInt(cur) : cur
    return Intl.NumberFormat(curType !== 'INR' ? 'en-US' : 'en-IN', {
      style: 'currency',
      currency: curType,
    }).format(curConv)
  }
  return null
}
