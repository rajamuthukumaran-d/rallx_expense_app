import React, { useEffect, useMemo, useState, useContext } from 'react'
import { getAuth, onAuthStateChanged } from 'firebase/auth'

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

  const checkIfLoggedIn = () => {
    const auth = getAuth()
    setAuthInfo(prev => ({
      ...prev,
      isCheckingAuth: true,
    }))

    const unSubscribe = onAuthStateChanged(auth, user => {
      if (user) {
        setAuthInfo({
          uid: user.email,
          name: user.displayName,
          email: user.email,
          isAuthendicated: true,
          isCheckingAuth: false,
        })
      } else {
        setAuthInfo({
          uid: null,
          isAuthendicated: false,
          isCheckingAuth: false,
        })
      }
    })

    return () => unSubscribe()
  }

  useEffect(() => {
    checkIfLoggedIn()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return <Auth.Provider value={authMemo}>{children}</Auth.Provider>
}

export const useAuth = () => {
  const auth = useContext(Auth)

  return auth
}

export default Authendication
