export enum AccountTypes {
  'bank' = 'bank',
  'wallet' = 'wallet',
  'cash' = 'cash',
  'credit_card' = 'credit_card',
  'loan' = 'loan',
}

export const accountType = [
  {
    id: 'bank',
    name: 'Bank',
  },
  {
    id: 'wallet',
    name: 'Wallet',
    hasExp: true,
  },
  {
    id: 'cash',
    name: 'Cash',
  },
  {
    id: 'credit_card',
    name: 'Credit card',
    isLoan: true,
  },
  {
    id: 'loan',
    name: 'Loan',
    isLoan: true,
  },
]

export const getAccountType = accountType.reduce((a, entry) => {
  return {
    ...a,
    [entry.id]: entry.name,
  }
}, {})
