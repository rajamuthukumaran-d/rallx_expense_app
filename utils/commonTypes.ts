import { GestureResponderEvent } from 'react-native'

export type DateRange = {
  startDate: Date
  endDate?: Date
}

export type TransactionRange = {
  min?: number
  max?: number
}

export type RouteEntry = {
  name: string
  component: any
}

export type OnPressCallback = (e: GestureResponderEvent) => void

export type optionProps = {
  id: any
  name: string
}

export type NumChar = number | string
