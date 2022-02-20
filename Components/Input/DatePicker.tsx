import React, { useState } from 'react'
import { Icon, Pressable } from 'native-base'
import DateTimePicker, {
  DatePickerOptions,
} from '@react-native-community/datetimepicker'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import TextField, { TextFieldProps } from './TextField'
import { dateFmt } from '../../utils/commonFunctions'
import { Show } from '../Decision'

export type DatePickerProps = {
  value?: Date
  mode?: 'date' | 'time'
  display?: 'default' | 'inline' | 'compact' | 'spinner' | 'clock' | 'calendar'
  onChange?: (date: Date) => void
  datePickerProps?: DatePickerOptions
} & TextFieldProps

export const DatePicker: React.FC<DatePickerProps> = ({
  value,
  onChange,
  mode,
  display,
  datePickerProps,
  disabled,
  isDisabled,
  ...rest
}) => {
  const [showPicker, setShowPicker] = useState(false)

  const handleChange = (e: any, date: Date) => {
    if (onChange && date) onChange(date)
    setShowPicker(false)
  }

  return (
    <>
      <Pressable onPress={() => setShowPicker(true)}>
        <TextField
          isReadOnly
          InputRightElement={
            <Icon
              as={<MaterialCommunityIcons name="calendar" />}
              size={5}
              mr="2"
              color="muted.400"
            />
          }
          disabled={isDisabled || disabled}
          {...rest}
          value={dateFmt(value)}
        />
      </Pressable>
      <Show when={showPicker}>
        <DateTimePicker
          disabled={isDisabled || disabled}
          value={value || new Date()}
          mode={mode}
          display={(display as any) || 'default'}
          onChange={handleChange}
          {...datePickerProps}
        />
      </Show>
    </>
  )
}

export default DatePicker
