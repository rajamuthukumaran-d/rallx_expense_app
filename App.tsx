import React from 'react'
import { SafeView, Text } from './Components'
import ThemeProvider from './Components/ThemeProvider'
import { useMontserrat, usePoppins } from './hooks/fonts'
import SplashScreen from './screens/SplashScreen'
import { colors, palatte } from './config/theme'

const App: React.FC = () => {
  const { isPoppinsloaded } = usePoppins()
  const { isMontserratLoaded } = useMontserrat()

  if (!isPoppinsloaded || !isMontserratLoaded) {
    return <SplashScreen />
  }

  return (
    <ThemeProvider>
      <SafeView>
        <Text fontFamily="Poppins400" fontSize="6xl">
          Hello RMK
        </Text>
      </SafeView>
    </ThemeProvider>
  )
}

export default App
