import React from 'react'
import firebase from 'firebase'
import { Box, Button } from 'native-base'
import Heading from '../../components/Heading'
import { ScreenContainer } from '../../components/Layouts'

const Settings: React.FC = (): React.ReactElement => {
  const handleSignOut = () => firebase.auth().signOut()

  return (
    <ScreenContainer hasPartiton>
      <Box>
        <Heading>Settings</Heading>
      </Box>

      <Box mb={10}>
        <Button h={45} onPress={handleSignOut}>
          Sign out
        </Button>
      </Box>
    </ScreenContainer>
  )
}

export default Settings
