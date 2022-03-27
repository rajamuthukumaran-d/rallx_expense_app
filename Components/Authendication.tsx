import React, { useEffect, useMemo, useState, useContext } from 'react'
import { getAuth, onAuthStateChanged } from 'firebase/auth'

export type AuthObject = {
  uid: string | null
  name?: string
  email?: string
  isAuthendicated: boolean
}

const Auth = React.createContext<AuthObject>({
  uid: null,
  isAuthendicated: false,
})

const Authendication: React.FC = ({ children }): React.ReactElement => {
  const [authInfo, setAuthInfo] = useState<AuthObject>({
    uid: null,
    isAuthendicated: false,
  })
  const authMemo = useMemo(() => authInfo, [authInfo])

  const checkIfLoggedIn = () => {
    const auth = getAuth()
    const unSubscribe = onAuthStateChanged(auth, user => {
      if (user) {
        setAuthInfo({
          uid: user.uid,
          name: user.displayName,
          email: user.email,
          isAuthendicated: true,
        })
      } else {
        setAuthInfo({
          uid: null,
          isAuthendicated: false,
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
