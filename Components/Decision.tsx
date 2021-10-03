import React from 'react'

export type DecisionProps = {
  when: boolean
}

export const Show: React.FC<DecisionProps> = ({ children, when }) =>
  when && <>{children}</>
