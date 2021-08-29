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

export const getEnv = (value?: string): string => {
  if (value) {
    return process.env[value] as string
  }
  return undefined
}

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
export const logError = (message: any): void => {
  if (__DEV__) {
    console.error(message)
  }
}
