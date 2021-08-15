import React from 'react'
import { Container, Spinner } from 'native-base'

const FullscreenLoading = () => {
  return (
    <Container>
      <Spinner color="primary.300" size="lg" />
    </Container>
  )
}

export default FullscreenLoading
