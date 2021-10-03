import React from 'react'
import Heading from '../../components/Heading'
import { ScreenContainer } from '../../components/Layouts'

const Expense: React.FC = (): React.ReactElement => {
  return (
    <ScreenContainer>
      <Heading label="Expense" />
    </ScreenContainer>
  )
}

export default Expense
