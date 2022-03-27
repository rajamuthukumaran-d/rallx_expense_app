import React, { useEffect } from 'react'
import { Box, Button, Toast } from 'native-base'
import { useAuthRequest } from 'expo-auth-session/providers/google'
import { maybeCompleteAuthSession } from 'expo-web-browser'
import {
  getAuth,
  signInWithCredential,
  GoogleAuthProvider,
  onAuthStateChanged,
} from 'firebase/auth'
import { getDatabase, ref, set, update } from 'firebase/database'
import { NativeStackScreenProps } from '@react-navigation/native-stack'

import { AntDesign } from '@expo/vector-icons'
import { Text } from '../../components/Input'
import env from '../../config/env'
import { logError } from '../../utils/commonFunctions'

maybeCompleteAuthSession()

const Login: React.FC<NativeStackScreenProps<any>> = ({
  navigation,
}): React.ReactElement => {
  const auth = getAuth()
  const database = getDatabase()

  // --------------------------- Google SSO -----------------------------------
  const [request, response, promptAsync] = useAuthRequest({
    expoClientId: env.google.expoClientID,
    androidClientId: env.google.clientID,
    scopes: [
      'openid',
      'https://www.googleapis.com/auth/userinfo.profile',
      'https://www.googleapis.com/auth/userinfo.email',
    ],
  })

  // const isUserEqual = (googleUser, firebaseUser) => {
  //   if (firebaseUser) {
  //     const { providerData } = firebaseUser
  //     for (let i = 0; i < providerData.length; i += 1) {
  //       if (
  //         providerData[i].providerId === GoogleAuthProvider.PROVIDER_ID &&
  //         providerData[i].uid === googleUser.getBasicProfile().getId()
  //       ) {
  //         // We don't need to reauth the Firebase connection.
  //         return true
  //       }
  //     }
  //   }
  //   return false
  // }

  const onSignIn = googleUser => {
    // console.log('Google Auth Response', googleUser)
    // We need to register an Observer on Firebase Auth to make sure auth is initialized.
    const unsubscribe = onAuthStateChanged(auth, () => {
      unsubscribe()
      // Check if we are already signed-in Firebase with the correct user.
      // if (!isUserEqual(googleUser, firebaseUser)) {
      // Build Firebase credential with the Google ID token.
      const credential = GoogleAuthProvider.credential(
        googleUser.idToken,
        googleUser.accessToken,
      )

      // Sign in with credential from the Google user.
      signInWithCredential(auth, credential)
        .then(res => {
          if (
            res.user.metadata.creationTime === res.user.metadata.lastSignInTime
          ) {
            const userRef = ref(database, `/users/${res.user.uid}`)
            set(userRef, {
              email: res.user.email,
              name: res.user.displayName,
              picture: res.user.photoURL,
              created_at: Date.now(),
              last_login: Date.now(),
            })
              .then(() => {
                navigation.navigate('home')
              })
              .catch(err => logError(err))
          } else {
            const userRef = ref(database, `/users/${res.user.uid}`)
            update(userRef, {
              last_login: Date.now(),
            })
              .then(() => {
                navigation.navigate('home')
              })
              .catch(err => {
                logError(err)
                Toast.show({
                  description: JSON.stringify(err),
                })
              })
          }
        })
        .catch(error => {
          logError(error)
          Toast.show({
            description: JSON.stringify(error),
          })
        })
      // } else {
      //   // console.log('User already signed-in Firebase.')
      // }
    })
  }

  useEffect(() => {
    if (response?.type === 'success') {
      if (!response?.error) {
        onSignIn(response?.authentication)
      } else {
        logError(response.error)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [response])

  //-------------------------------------------------------------------------

  return (
    <Box flex={1} px="12" py="24" bg="black.100" justifyContent="space-between">
      <Box>
        <Text fontSize="6xl" textAlign="center">
          RallX
        </Text>
        <Text fontSize="2xl" textAlign="center" color="primary.300">
          Expense
        </Text>
      </Box>
      <Box>
        <Button
          isDisabled={!request}
          onPress={() => promptAsync()}
          startIcon={<AntDesign name="google" size={24} color="black" />}
        >
          Sign in
        </Button>
      </Box>
    </Box>
  )
}

export default Login
