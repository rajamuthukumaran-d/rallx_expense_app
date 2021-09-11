import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import Login from './screens/Login'
import Dashboard from './screens/Dashboard'
import { useAuth } from './Components/Authendication'

const Stack = createNativeStackNavigator()

const AppNavigator: React.FC = (): React.ReactElement => {
  const authInfo = useAuth()

  return (
    <Stack.Navigator
      initialRouteName="root"
      screenOptions={{
        headerShown: false,
      }}
    >
      {authInfo.isAuthendicated ? (
        <Stack.Screen name="home" component={Dashboard} />
      ) : (
        <>
          <Stack.Screen name="login" component={Login} />
        </>
      )}
    </Stack.Navigator>
  )
}

export default AppNavigator
