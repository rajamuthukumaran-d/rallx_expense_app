import React from 'react'
import { Box, Pressable, Text } from 'native-base'
import { Loan } from '../../../data/entities/loan'
import { layout } from '../../../mixins'
import { currency } from '../../../utils/commonFunctions'

export type CreditCardProps = {
  data: Loan
  onPress: (data: Loan) => void
}

const CreditCard: React.FC<CreditCardProps> = ({ data, onPress }) => {
  return (
    <Pressable onPress={() => onPress(data)}>
      <Box
        style={layout.lrPartition}
        bg="primary.800"
        borderRadius={15}
        p={5}
        my={2}
      >
        <Box style={layout.asideCol}>
          <Text>{data?.name}</Text>
          <Text fontSize="xs" color="primary.100">
            {currency(data?.total_amount)}
          </Text>
        </Box>
        <Text color={data?.balance > 0 ? 'green.500' : 'red.500'}>
          {currency(data?.balance)}
        </Text>
      </Box>
    </Pressable>
  )
}

export default CreditCard
