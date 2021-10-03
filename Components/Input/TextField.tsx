import React from 'react'
import { Input, IInputProps } from 'native-base'
import { CommonInputProps, InputWrapper } from './InputWrapper'

export type TextFieldProps = {
  secureTextEntry?: boolean
  keyboardType?: 'numeric' | string
} & IInputProps &
  CommonInputProps

const TextField: React.FC<TextFieldProps> = ({
  error,
  label,
  labelProps,
  errorProps,
  containerProps,
  isRequired,
  ...rest
}) => {
  const commonProps = {
    error,
    label,
    labelProps,
    errorProps,
    containerProps,
    isRequired,
  }

  return (
    <InputWrapper {...commonProps}>
      <Input {...rest} />
    </InputWrapper>
  )
}

export default TextField
