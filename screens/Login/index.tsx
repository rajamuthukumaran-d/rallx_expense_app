import React from 'react'
import { Box, Button } from 'native-base'
import * as Google from 'expo-google-app-auth'
import firebase from 'firebase'
import { NativeStackScreenProps } from '@react-navigation/native-stack'

import { AntDesign } from '@expo/vector-icons'
import { Text } from '../../Components/Input'
import env from '../../config/env'
import { logError } from '../../utils/commonFunctions'

const Login: React.FC<NativeStackScreenProps<any>> = ({
  navigation,
}): React.ReactElement => {
  // --------------------------- Google SSO -----------------------------------
  const isUserEqual = (googleUser, firebaseUser) => {
    if (firebaseUser) {
      const { providerData } = firebaseUser
      for (let i = 0; i < providerData.length; i += 1) {
        if (
          providerData[i].providerId ===
            firebase.auth.GoogleAuthProvider.PROVIDER_ID &&
          providerData[i].uid === googleUser.getBasicProfile().getId()
        ) {
          // We don't need to reauth the Firebase connection.
          return true
        }
      }
    }
    return false
  }

  const onSignIn = googleUser => {
    // console.log('Google Auth Response', googleUser)
    // We need to register an Observer on Firebase Auth to make sure auth is initialized.
    const unsubscribe = firebase.auth().onAuthStateChanged(firebaseUser => {
      unsubscribe()
      // Check if we are already signed-in Firebase with the correct user.
      if (!isUserEqual(googleUser, firebaseUser)) {
        // Build Firebase credential with the Google ID token.
        const credential = firebase.auth.GoogleAuthProvider.credential(
          // googleUser.getAuthResponse().id_token,
          googleUser.idToken,
          googleUser.accessToken,
        )

        // Sign in with credential from the Google user.
        firebase
          .auth()
          .signInWithCredential(credential)
          .then(res => {
            if (res.additionalUserInfo.isNewUser) {
              firebase
                .database()
                .ref(`/users/${res.user.uid}`)
                .set({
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
              firebase
                .database()
                .ref(`/users/${res.user.uid}`)
                .set({
                  last_login: Date.now(),
                })
                .then(() => {
                  navigation.navigate('home')
                })
                .catch(err => logError(err))
            }
          })
          .catch(error => {
            logError(error)
          })
      } else {
        // console.log('User already signed-in Firebase.')
      }
    })
  }

  const signInWithGoogle = async () => {
    try {
      const result = await Google.logInAsync({
        androidClientId: env.google.clientID,
        scopes: ['profile', 'email'],
      })

      if (result.type === 'success') {
        onSignIn(result)
        return result.accessToken
      }
      return { cancelled: true }
    } catch (e) {
      return { error: true }
    }
  }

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
          onPress={signInWithGoogle}
          startIcon={<AntDesign name="google" size={24} color="black" />}
        >
          Sign in
        </Button>
      </Box>
    </Box>
  )
}

export default Login
