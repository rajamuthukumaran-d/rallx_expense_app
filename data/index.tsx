import React, { useCallback, useEffect, useState } from 'react'
import { Connection, createConnection } from 'typeorm'
import SplashScreen from '../screens/SplashScreen'
import { logError } from '../utils/commonFunctions'
import { UserController } from './controller/user'
import { User } from './entities/user'

export type DataConn = {
  userRepo: UserController
  conn: Connection | null
}

const DataConn = React.createContext<DataConn>({} as DataConn)

const DataProvider: React.FC = ({ children }): React.ReactElement => {
  const [conn, setConn] = useState<Connection | null>(null)

  const connect = useCallback(() => {
    createConnection({
      type: 'expo',
      database: `rallx_expense.db`,
      // eslint-disable-next-line global-require
      driver: require('expo-sqlite'),
      entities: [User],
      synchronize: true,
      logging: true,
    })
      .then(res => {
        setConn(res)
      })
      .catch(err => {
        logError(err)
      })
  }, [])

  useEffect(() => {
    if (!conn) {
      connect()
    }
  }, [conn, connect])

  if (!DataConn) {
    return <SplashScreen />
  }

  return (
    <DataConn.Provider
      value={{
        userRepo: new UserController(conn),
        conn,
      }}
    >
      {children}
    </DataConn.Provider>
  )
}

export default DataProvider
