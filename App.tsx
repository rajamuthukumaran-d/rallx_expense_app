import 'reflect-metadata'
import React from 'react'
import firebase from 'firebase'
import { NavigationContainer } from '@react-navigation/native'

import ThemeProvider from './Components/ThemeProvider'
import { useMontserrat, usePoppins } from './hooks/fonts'
import SplashScreen from './screens/SplashScreen'
import SafeView from './Components/SafeView'
import env from './config/env'
import AppNavigator from './AppNavigator'
import Authendication from './Components/Authendication'
import DataProvider from './data'

if (!firebase.apps.length) {
  firebase.initializeApp(env.firebase)
} else {
  firebase.app()
}
// firebase.analytics()

const App: React.FC<any> = () => {
  // fonts
  const { isPoppinsloaded } = usePoppins()
  const { isMontserratLoaded } = useMontserrat()

  if (!isPoppinsloaded || !isMontserratLoaded) {
    return <SplashScreen />
  }

  return (
    <ThemeProvider>
      <SafeView>
        <Authendication>
          <DataProvider>
            <NavigationContainer>
              <AppNavigator />
            </NavigationContainer>
          </DataProvider>
        </Authendication>
      </SafeView>
    </ThemeProvider>
  )
}

export default App
