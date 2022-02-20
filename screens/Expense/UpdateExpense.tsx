import React, { useMemo, useState } from 'react'
import { Box, Button } from 'native-base'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { useForm } from 'react-hook-form'
import { ModelContainer } from '../../components/Layouts'
import { ConfirmationButton } from '../../components/Input/Button'
import { Account } from '../../data/entities/account'
import { useDatabase } from '../../data'
import { Expense } from '../../data/entities/expense'
import { UpdateTransaction } from '../../data/interface/expense'
import {
  FormDatePicker,
  FormRadioGroup,
  FormSelectField,
  FormTextArea,
  FormTextField,
} from '../../components/Form'
import { processOptions } from './component/AccountSelector'
import useMountEffect from '../../hooks/useMountEffect'

const UpdateExpense: React.FC<NativeStackScreenProps<any>> = ({
  navigation,
  route,
}) => {
  const database = useDatabase()

  const [accountList, setAccountList] = useState<Account[]>([])

  // Loaders
  const [isLoading, setLoading] = useState(false)
  const [isAccountLoading, setAccountLoading] = useState(false)

  const existingData: Expense = useMemo(() => {
    return route.params?.data
  }, [route.params])

  // ------------------ React hook form initaliztation -------------------

  const initData: UpdateTransaction = {
    ...existingData,
    name: existingData?.name || '',
    account: existingData?.account?.id || '',
    loan: existingData?.loan?.id || '',
    transfer_account: existingData?.transfer_account?.id || '',
    transfer_loan: existingData?.transfer_loan?.id || '',
    date: existingData?.date || new Date(),
    description: existingData?.description || '',
    transaction: `${existingData?.transaction || ''}`,
  }

  const expenseForm = useForm({
    defaultValues: initData,
  })

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = expenseForm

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

  const deleteTransaction = () => {
    database.expenseRepo
      .deleteExpense(existingData, { setLoading })
      .then(() => navigation.goBack())
  }

  const updateTransaction = (data: UpdateTransaction) => {
    database.expenseRepo.updateExpense(data, { setLoading })
  }

  // ------------------------- Events -------------------------------------

  useMountEffect(() => {
    getAccounts()
  }, [])

  // -----------------------------------------------------------------------

  return (
    <ModelContainer
      label="Edit Expense"
      action={
        <Box>
          <ConfirmationButton
            bg="red.500"
            mb={5}
            label="Delete"
            disabled={isLoading}
            onApply={deleteTransaction}
          />
          <Button
            onPress={handleSubmit(updateTransaction)}
            isDisabled={isLoading}
          >
            Save
          </Button>
        </Box>
      }
    >
      <Box>
        <FormTextField name="name" label="Name" isRequired {...formProps} />
        <FormDatePicker isRequired name="date" label="Date" {...formProps} />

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
          label="Amount"
          keyboardType="numeric"
          isRequired
          {...formProps}
        />

        <FormRadioGroup
          name="type"
          options={processOptions}
          flexDirection="row"
          isRequired
          {...formProps}
        />

        <FormTextArea name="description" label="Description" {...formProps} />
      </Box>
    </ModelContainer>
  )
}

export default UpdateExpense
