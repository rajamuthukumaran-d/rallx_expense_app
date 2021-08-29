/* eslint-disable no-console */
import 'reflect-metadata'
import React, { useEffect } from 'react'
import firebase from 'firebase'
import ThemeProvider from './Components/ThemeProvider'
import { useMontserrat, usePoppins } from './hooks/fonts'
import SplashScreen from './screens/SplashScreen'
import SafeView from './Components/SafeView'
import Login from './screens/Login'
import env from './config/env'

firebase.initializeApp(env.firebase)
// firebase.analytics()

const App: React.FC = () => {
  const { isPoppinsloaded } = usePoppins()
  const { isMontserratLoaded } = useMontserrat()

  const checkIfLoggedIn = () => {
    firebase.auth().onAuthStateChanged(user => {
      if (user) {
        console.log('loggedin')
      } else {
        console.log('not authendicated')
      }
    })
  }

  useEffect(() => {
    checkIfLoggedIn()
  }, [])

  if (!isPoppinsloaded || !isMontserratLoaded) {
    return <SplashScreen />
  }

  return (
    <ThemeProvider>
      <SafeView>
        {/* <Text fontFamily="Poppins400" fontSize="6xl">
          Hello RMK
        </Text> */}
        <Login />
      </SafeView>
    </ThemeProvider>
  )
}

export default App
