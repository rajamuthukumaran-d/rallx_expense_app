import { groupBy } from 'lodash'
import moment from 'moment'
import { Box } from 'native-base'
import React, { useMemo, useState } from 'react'
import { ListRenderItemInfo, VirtualizedList } from 'react-native'
import Heading from '../../components/Heading'
import { Text } from '../../components/Input'
import { ScreenContainer } from '../../components/Layouts'
import { useDatabase } from '../../data'
import { Expense as IExpense } from '../../data/entities/expense'
import { BalancePeriod, TransactionBalance } from '../../data/interface/expense'
import useMountEffect from '../../hooks/useMountEffect'
import { layout } from '../../mixins'
import { currency } from '../../utils/commonFunctions'
import ExpenseCard from './component/ExpenseCard'

export type TransactionObj = {
  [key: string]: IExpense[]
}

const Expense: React.FC = (): React.ReactElement => {
  const database = useDatabase()

  const [transactions, setTransactions] = useState<TransactionObj>({})
  const [balance, setBalance] = useState<TransactionBalance>({
    income: 0,
    expense: 0,
    transfer: 0,
  })
  const [isLoading, setLoading] = useState(false)

  const days = useMemo(() => {
    return Object.keys(transactions || {})
  }, [transactions])

  // -------------------- Database ops -------------------------------------

  const getExpense = () => {
    database.expenseRepo.getExpense({ setLoading }).then(res => {
      const formatted = groupBy(res, value => {
        return moment(value.date).format('DD MMM YYYY')
      })
      setTransactions(formatted)
    })
  }

  const getBalance = async (filter?: BalancePeriod) => {
    const res = await database.expenseRepo.getBalance(filter)
    setBalance(res)
  }

  // ------------------------- Events -------------------------------------

  useMountEffect(() => {
    getExpense()
    getBalance()
  }, [])

  return (
    <ScreenContainer>
      <Heading label={moment().format('MMMM YY')} />
      <Box>
        <Box style={layout.lrPartition} my={3}>
          <Text color="green.500">{currency(balance.income)}</Text>
          <Text color="red.500">{currency(balance.expense)}</Text>
          <Text color="primary.200">
            {currency(balance.income - balance.expense)}
          </Text>
        </Box>

        {!isLoading && !!days?.length && (
          <Box mb="130">
            <VirtualizedList
              data={days}
              initialNumToRender={3}
              getItemCount={value => value?.length}
              getItem={(item, index) => item?.[index]}
              keyExtractor={item => item}
              renderItem={(vProps: ListRenderItemInfo<string>) => (
                <ExpenseCard
                  data={transactions[vProps.item]}
                  date={vProps.item}
                />
              )}
            />
          </Box>
        )}
      </Box>
    </ScreenContainer>
  )
}

export default Expense
