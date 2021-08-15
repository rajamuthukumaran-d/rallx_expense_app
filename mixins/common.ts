import { StyleSheet } from 'react-native'
import { colors } from '../config/theme'

export const fonts = StyleSheet.create({
  white: {
    color: colors.textW,
  },
  black: {
    color: colors.textB,
  },
  pve: {
    color: colors.positive,
  },
  neg: {
    color: colors.negative,
  },
  accent: {
    color: colors.main,
  },
})
