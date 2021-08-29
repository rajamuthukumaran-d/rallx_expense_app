import React from 'react'
import { ITextProps, Text as NBText } from 'native-base'

const Text: React.FC<ITextProps & { dark?: boolean }> = ({
  children,
  dark,
  ...rest
}) => {
  return (
    <NBText color={dark ? 'black.100' : 'white.100'} {...rest}>
      {children}
    </NBText>
  )
}

export default Text
