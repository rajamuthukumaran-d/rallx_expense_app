import React from 'react'
import firebase from 'firebase'
import { Box, Button } from 'native-base'
import { Text } from '../../Components/Input'

const Dashboard: React.FC = (): React.ReactElement => {
  return (
    <Box flex={1} bg="black.100">
      <Text fontSize="3xl">Dashboard</Text>
      <Button onPress={() => firebase.auth().signOut()}>Sign out</Button>
    </Box>
  )
}

export default Dashboard
