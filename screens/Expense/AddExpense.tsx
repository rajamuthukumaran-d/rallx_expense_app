import React, { useMemo, useState } from 'react'
import { Box, Button } from 'native-base'
import { useForm } from 'react-hook-form'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { isEmpty, omit } from 'lodash'

import { ModelContainer } from '../../components/Layouts'
import { useDatabase } from '../../data'
import { Expense } from '../../data/entities/expense'
import { Transaction } from '../../data/interface/expense'
import { ConfirmationButton } from '../../components/Input/Button'
import {
  FormDatePicker,
  FormSelectField,
  FormTextArea,
  FormTextField,
} from '../../components/Form'
import { expenseType } from '../../data/constants/expense'
import { Account } from '../../data/entities/account'
import useMountEffect from '../../hooks/useMountEffect'
import { nullify } from '../../utils/commonFunctions'

const AddExpense: React.FC<NativeStackScreenProps<any>> = ({
  navigation,
  route,
}) => {
  const database = useDatabase()

  const [accountList, setAccountList] = useState<Account[]>([])

  // loaders
  const [isLoading, setLoading] = useState(false)
  const [isAccountLoading, setAccountLoading] = useState(false)

  const existingData: Expense = useMemo(() => {
    return route.params?.data
  }, [route.params])

  const isEdit = useMemo(() => {
    if (isEmpty(omit(existingData, 'date'))) {
      return false
    }
    return true
  }, [existingData])

  // ------------------ React hook form initaliztation -------------------
  const initData = {
    name: existingData?.name || '',
    type: existingData?.type || 'expense',
    category: existingData?.category?.id || '',
    account: existingData?.account?.id || '',
    transaction: existingData?.transaction || '',
    date: existingData?.date || new Date(),
    description: existingData?.description || '',
  }

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: initData,
  })

  const formProps = {
    control,
    errors,
    containerProps: { mb: 5 },
    isDisabled: isLoading,
  }

  // -------------------- Database ops -------------------------------------

  const getAccounts = () => {
    database.accountRepo
      .getAllAccounts({ setLoading: setAccountLoading })
      .then(res => setAccountList(res))
  }

  const addExpense = (data: Transaction) => {
    database.expenseRepo
      .addExpense(data, { setLoading })
      .then(() => navigation.goBack())
  }

  const updateExpense = (data: Transaction) => {
    database.expenseRepo
      .updateExpense(existingData.id, data, { setLoading })
      .then(() => navigation.goBack())
  }

  // -----------------------------------------------------------------------

  const onSubmit = (data: Transaction) => {
    const formattedData = nullify(data)
    if (isEdit) {
      updateExpense(formattedData)
    } else {
      addExpense(formattedData)
    }
  }

  // ------------------------- Events -------------------------------------

  useMountEffect(() => {
    getAccounts()
  }, [])

  return (
    <ModelContainer
      label={isEdit ? 'Edit Expense' : 'Add Expense'}
      action={
        <Box>
          {isEdit && (
            <ConfirmationButton
              bg="red.500"
              mb={5}
              label="Delete"
              disabled={isLoading}
              //   onApply={deleteAccount}
            />
          )}
          <Button onPress={handleSubmit(onSubmit)} isDisabled={isLoading}>
            Save
          </Button>
        </Box>
      }
    >
      <Box>
        <FormTextField name="name" label="Name" isRequired {...formProps} />

        <FormSelectField
          name="type"
          label="Transaction Type"
          isRequired
          options={expenseType}
          {...formProps}
        />

        <FormSelectField
          name="account"
          label="Account"
          options={accountList}
          {...formProps}
          isDisabled={isLoading || isAccountLoading}
          isRequired
        />

        <FormTextField
          name="transaction"
          label="Transaction"
          keyboardType="numeric"
          isRequired
          {...formProps}
        />

        <FormDatePicker isRequired name="date" label="Date" {...formProps} />

        <FormTextArea name="description" label="Description" {...formProps} />
      </Box>
    </ModelContainer>
  )
}

export default AddExpense
