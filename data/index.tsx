import React, { useCallback, useContext, useEffect, useState } from 'react'
import { Connection, createConnection, getConnectionManager } from 'typeorm'
import { AuthObject, useAuth } from '../components/Authendication'
import { MoneyLoader } from '../components/FullscreenLoader'
import { logError } from '../utils/commonFunctions'
import { AccountController } from './controller/account'
import { CategoryController } from './controller/category'
import { ExpenseController } from './controller/expense'
import { LoanController } from './controller/loan'
import { Account } from './entities/account'
import { Category } from './entities/category'
import { Expense } from './entities/expense'
import { Loan } from './entities/loan'

export type DataConn = {
  accountRepo: AccountController
  expenseRepo: ExpenseController
  loanRepo: LoanController
  categoryRepo: CategoryController
  conn: Connection | null
}

export type RepoData = {
  conn: Connection
  authInfo: AuthObject
}

const DataConn = React.createContext<DataConn>({} as DataConn)

const DataProvider: React.FC = ({ children }): React.ReactElement => {
  const [conn, setConn] = useState<Connection | null>(null)
  const authInfo = useAuth()

  const repoData: RepoData = {
    conn,
    authInfo,
  }

  const connect = useCallback(async () => {
    try {
      const currentConn = getConnectionManager()
      if (currentConn.has('rallx_expense.db')) {
        setConn(currentConn.get('rallx_expense.db'))
      } else {
        const res = await createConnection({
          type: 'expo',
          database: `rallx_expense.db`,
          // eslint-disable-next-line global-require
          driver: require('expo-sqlite'),
          entities: [Account, Expense, Loan, Category],
          synchronize: true,
          logging: true,
        })
        setConn(res)
      }
    } catch (e) {
      logError(e)
      setConn(null)
    }
  }, [])

  useEffect(() => {
    if (!conn) {
      connect()
    }

    return () => conn && (conn.close() as any)
  }, [conn, connect])

  if (!conn) {
    return <MoneyLoader />
  }

  return (
    <DataConn.Provider
      value={{
        accountRepo: new AccountController(repoData),
        expenseRepo: new ExpenseController(repoData),
        loanRepo: new LoanController(repoData),
        categoryRepo: new CategoryController(repoData),
        conn,
      }}
    >
      {children}
    </DataConn.Provider>
  )
}

export const useDatabase = () => {
  const conn = useContext(DataConn)

  return conn
}

export default DataProvider
