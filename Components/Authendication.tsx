import React, { useEffect, useMemo, useState, useContext } from 'react'

export type AuthObject = {
  uid: string | null
  name?: string
  email?: string
  isAuthendicated: boolean
  isCheckingAuth: boolean
}

const Auth = React.createContext<AuthObject>({
  uid: null,
  isAuthendicated: false,
  isCheckingAuth: false,
})

const Authendication: React.FC = ({ children }): React.ReactElement => {
  const [authInfo, setAuthInfo] = useState<AuthObject>({
    uid: null,
    isAuthendicated: false,
    isCheckingAuth: false,
  })
  const authMemo = useMemo(() => authInfo, [authInfo])

  useEffect(() => {
    setAuthInfo({
      uid: 'rajamuthukumaran333@gmail.com',
      name: 'Rajamuthukumaran D',
      email: 'rajamuthukumaran333@gmail.com',
      isAuthendicated: true,
      isCheckingAuth: false,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return <Auth.Provider value={authMemo}>{children}</Auth.Provider>
}

export const useAuth = () => {
  const auth = useContext(Auth)

  return auth
}

export default Authendication
