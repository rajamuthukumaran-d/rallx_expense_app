import 'reflect-metadata'
import 'intl'
import 'intl/locale-data/jsonp/en'
import React from 'react'
import { initializeApp } from 'firebase/app'
import { NavigationContainer } from '@react-navigation/native'
import { StatusBar } from 'expo-status-bar'
import { SSRProvider } from '@react-aria/ssr'

import ThemeProvider from './components/ThemeProvider'
import { useMontserrat, usePoppins } from './hooks/fonts'
import SplashScreen from './screens/SplashScreen'
import SafeView from './components/SafeView'
import env from './config/env'
import AppNavigator from './AppNavigator'
import Authendication from './components/Authendication'
import DataProvider from './data'
import GlobalValue from './GlobalValue'

// if (!getApp()?.name?.length) {
initializeApp(env.firebase)
// }

const App: React.FC<any> = () => {
  // fonts
  const { isPoppinsloaded } = usePoppins()
  const { isMontserratLoaded } = useMontserrat()

  if (!isPoppinsloaded || !isMontserratLoaded) {
    return <SplashScreen />
  }

  return (
    <SSRProvider>
      <ThemeProvider>
        {/* eslint-disable-next-line react/style-prop-object */}
        <StatusBar style="inverted" backgroundColor="#000" />
        <SafeView>
          <Authendication>
            <DataProvider>
              <GlobalValue>
                <NavigationContainer>
                  <AppNavigator />
                </NavigationContainer>
              </GlobalValue>
            </DataProvider>
          </Authendication>
        </SafeView>
      </ThemeProvider>
    </SSRProvider>
  )
}

export default App
