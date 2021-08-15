import React from 'react'
import { Container, Spinner } from 'native-base'

const FullscreenLoading: React.FC = () => {
  return (
    <Container>
      <Spinner color="primary.300" size="lg" />
    </Container>
  )
}

export default FullscreenLoading
