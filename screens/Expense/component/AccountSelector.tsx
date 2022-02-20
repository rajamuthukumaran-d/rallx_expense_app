import React from 'react'
import { Box, IconButton, Text } from 'native-base'
import {
  Control,
  FieldErrors,
  useFieldArray,
  UseFormReturn,
} from 'react-hook-form'
import { MaterialIcons } from '@expo/vector-icons'

import { Transaction } from '../../../data/interface/expense'
import { Account } from '../../../data/entities/account'
import {
  FormRadioGroup,
  FormSelectField,
  FormTextField,
} from '../../../components/Form'
import { CustomButton } from '../../../components/Input/Button'
import { ExpenseType } from '../../../data/constants/expense'
import { RadioOption } from '../../../components/Input/RadioGroup'
import Label from '../../../components/Label'

export type AccountSectionProps = {
  formProps: {
    control: Control<any>
    errors: FieldErrors<Transaction>
    containerProps: any
    isDisabled: boolean
  }
  expenseForm: UseFormReturn<any, Record<string, unknown>>
  accountList: Account[]
  loaders: {
    isAccountLoading: boolean
    isLoading: boolean
  }
}

export const processOptions: RadioOption[] = [
  {
    label: 'Credit',
    value: ExpenseType.income,
  },
  {
    label: 'Debit',
    value: ExpenseType.expense,
  },
]

const AccountSelector: React.FC<AccountSectionProps> = ({
  formProps,
  expenseForm,
  accountList,
  loaders,
}) => {
  // ------------------ React hook form initaliztation -------------------

  const { control, getValues } = expenseForm

  const { fields, remove, append } = useFieldArray({
    name: 'accounts',
    control,
  })

  // -------------------- Array manupulation -------------------------------

  const addAccountField = () => {
    append({
      account: '',
      amount: undefined,
      process: ExpenseType.expense,
    })
  }

  const removeAccountField = (index: number) => {
    const currentSize = getValues('accounts')
    if (currentSize?.length > 1) {
      remove(index)
    }
  }

  // -----------------------------------------------------------------------

  return (
    <Box>
      <Label isRequired>Accounts</Label>
      <Box>
        {fields?.map((field, index) => {
          const path = `accounts.[${index}]`

          return (
            <Box
              // eslint-disable-next-line react/no-array-index-key
              key={index}
              borderRadius={25}
              my={4}
              px={4}
              pt={4}
              bg="black.200"
            >
              <Box flexWrap="wrap" flexDirection="row-reverse" mb="-5">
                <IconButton
                  variant="ghost"
                  _icon={{
                    as: MaterialIcons,
                    name: 'close',
                    color: 'white.100',
                    size: 6,
                  }}
                  borderRadius={50}
                  onPress={() => removeAccountField(index)}
                />
              </Box>

              <FormSelectField
                name={`${path}.account`}
                label="Account"
                options={accountList}
                {...formProps}
                isDisabled={loaders.isLoading || loaders.isAccountLoading}
                isRequired
              />

              <FormTextField
                name={`${path}.amount`}
                label="Amount"
                keyboardType="numeric"
                isRequired
                {...formProps}
              />

              <FormRadioGroup
                name={`${path}.process`}
                options={processOptions}
                flexDirection="row"
                isRequired
                {...formProps}
              />
            </Box>
          )
        })}
      </Box>
      <Box mb={4}>
        <CustomButton onPress={addAccountField}>
          <Text color="primary.200">+ Add account</Text>
        </CustomButton>
      </Box>
    </Box>
  )
}

export default AccountSelector
