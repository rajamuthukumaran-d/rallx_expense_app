import React, { useCallback, useContext, useEffect, useState } from 'react'
import { Connection, createConnection, getConnectionManager } from 'typeorm'
import { AuthObject, useAuth } from '../Components/Authendication'
import SplashScreen from '../screens/SplashScreen'
import { logError } from '../utils/commonFunctions'
import { AccountController } from './controller/account'
import { Account } from './entities/account'

export type DataConn = {
  accountRepo: AccountController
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

  const connect = useCallback(() => {
    try {
      const currentConn = getConnectionManager()
      if (currentConn.has('rallx_expense.db')) {
        setConn(currentConn.get('rallx_expense.db'))
      } else {
        createConnection({
          type: 'expo',
          database: `rallx_expense.db`,
          // eslint-disable-next-line global-require
          driver: require('expo-sqlite'),
          entities: [Account],
          synchronize: true,
          logging: true,
        })
          .then(res => {
            setConn(res)
          })
          .catch(err => {
            logError(err)
          })
      }
    } catch (e) {
      logError(e)
    }
  }, [])

  useEffect(() => {
    if (!conn) {
      connect()
    }

    return () => conn && conn.close()
  }, [conn, connect])

  if (!conn) {
    return <SplashScreen />
  }

  return (
    <DataConn.Provider
      value={{
        accountRepo: new AccountController(repoData),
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
