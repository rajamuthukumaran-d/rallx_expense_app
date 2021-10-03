import React, { useMemo } from 'react'
import { Box, Button } from 'native-base'
import { useForm } from 'react-hook-form'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { useDatabase } from '../../data'
import { AccountData } from '../../data/interface/account'
import { AccountTypes, accountType } from '../../data/constants/accountType'
import {
  FormSelectField,
  FormTextField,
  FormTextArea,
  FormDatePicker,
} from '../../components/Form'
import { ModelContainer } from '../../components/Layouts'
import { nullify } from '../../utils/commonFunctions'
import { ConfirmationButton } from '../../components/Input/Button'

const AddAccount: React.FC<NativeStackScreenProps<any>> = ({
  navigation,
  route,
}): React.ReactElement => {
  const database = useDatabase()

  const existingData = useMemo(() => {
    return route.params?.data
  }, [route.params])

  // React hook form initaliztation ----------------------------
  const initData = {
    name: existingData?.name || '',
    account_type: existingData?.account_type || AccountTypes.bank,
    balance: `${existingData?.balance ?? ''}`,
    min_balance: `${existingData?.min_balance ?? ''}`,
    exp_date: existingData?.exp_date || '',
    due_date: existingData?.due_date || '',
    description: existingData?.description || '',
  }

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: initData,
  })

  const formProps = { control, errors, containerProps: { mb: 5 } }

  // -------------------- Database ops -------------------------------------

  const addAccount = (data: AccountData) => {
    database.accountRepo.addAccount(data).then(() => navigation.goBack())
  }

  const updateAccount = (data: AccountData) => {
    database.accountRepo
      .updateAccount(existingData.id, data)
      .then(() => navigation.goBack())
  }

  const deleteAccount = () => {
    if (existingData) {
      database.accountRepo
        .removeAccount(existingData?.id)
        .then(() => navigation.goBack())
    }
  }

  // -----------------------------------------------------------------------

  const onSubmit = (data: AccountData) => {
    const filteredData = nullify(data)
    if (existingData) {
      updateAccount(filteredData)
    } else {
      addAccount(filteredData)
    }
  }

  return (
    <ModelContainer
      label={existingData ? 'Edit Account' : 'Add Account'}
      action={
        <Box>
          {!!existingData && (
            <ConfirmationButton
              bg="red.500"
              mb={5}
              label="Delete"
              onApply={deleteAccount}
            />
          )}
          <Button onPress={handleSubmit(onSubmit)}>Save</Button>
        </Box>
      }
    >
      <FormTextField name="name" label="Name" isRequired {...formProps} />

      <FormSelectField
        name="account_type"
        label="Account Type"
        isRequired
        options={accountType}
        {...formProps}
      />

      <FormTextField
        name="balance"
        label="Balance"
        keyboardType="numeric"
        {...formProps}
      />

      <FormTextField
        name="min_balance"
        label="Minimum Balance"
        keyboardType="numeric"
        {...formProps}
      />

      <FormDatePicker name="exp_date" label="Expiry Date" {...formProps} />

      <FormTextArea name="description" label="Description" {...formProps} />
    </ModelContainer>
  )
}

export default AddAccount
