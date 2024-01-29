import React from 'react'
import styled from 'styled-components/native'
import theme from '../../../../theme'
import { Text, TouchableOpacity } from 'react-native'

export const CancelButtonText = styled(Text)`
   ${theme.typography.body5};
   ${theme.fonts.semiBold};
`

const NextButton = ({ onPress, label = '' }) => {
   return (
      <TouchableOpacity onPress={onPress}>
         <CancelButtonText>{label}</CancelButtonText>
      </TouchableOpacity>
   )
}

export default NextButton
