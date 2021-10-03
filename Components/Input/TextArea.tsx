import React from 'react'
import { TextArea as NBTextArea } from 'native-base'
import { ITextAreaProps } from 'native-base/lib/typescript/components/primitives/TextArea'
import InputWrapper, { CommonInputProps } from './InputWrapper'

export type TextAreaProps = ITextAreaProps & CommonInputProps

const TextArea: React.FC<TextAreaProps> = ({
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
      <NBTextArea
        h={20}
        w={{
          base: '100%',
          md: '25%',
        }}
        {...rest}
      />
    </InputWrapper>
  )
}

export default TextArea
