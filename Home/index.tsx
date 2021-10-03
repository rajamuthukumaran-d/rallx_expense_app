import React from 'react'
import { Box } from 'native-base'
import Navigation from './Navigation'
import { ScreenContainer } from '../components/Layouts'
import { useAuth } from '../components/Authendication'
import { Text } from '../components/Input'
import { currency } from '../utils/commonFunctions'
import { fonts, layout } from '../mixins'

const Home: React.FC = (): React.ReactElement => {
  const userInfo = useAuth()

  return (
    <ScreenContainer withoutPadding>
      <Box style={layout.lrPartition} px={5} pt={2}>
        <Box style={layout.centerCol}>
          <Text
            fontSize="3xl"
            color="primary.300"
            fontFamily={fonts.Montserrat500}
          >
            Rallx
          </Text>
        </Box>
        <Box>
          <Text textAlign="right">{userInfo.name || userInfo.email}</Text>
          <Text textAlign="right">{currency(1000000)}</Text>
        </Box>
      </Box>
      <Navigation />
    </ScreenContainer>
  )
}

export default Home
