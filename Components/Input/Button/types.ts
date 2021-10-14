import { IBoxProps, IButtonProps } from 'native-base'
import { OnPressCallback } from '../../../utils/commonTypes'

export type CommonButtonProps = {
  onPress?: OnPressCallback
}

export type AddButtonProps = {
  name?: string
  size?: number
  color?: string
} & CommonButtonProps &
  IBoxProps

export type CustomButtonProps = {
  disabled?: boolean
  isDisabled?: boolean
} & CommonButtonProps &
  IBoxProps

export type ConfirmationButtonProps = {
  msg?: string
  onCancel?: OnPressCallback
  onApply?: OnPressCallback
  label?: string
} & CommonButtonProps &
  IButtonProps
