import React from 'react'
import styled from 'styled-components/native'
import theme from '../../../../theme'
import { useNavigation } from '@react-navigation/native'
import { Text, TouchableOpacity } from 'react-native'

export const CancelButtonText = styled(Text)`
   ${theme.typography.body5};
   ${theme.fonts.semiBold};
`
const NextButton = ({ moveTo }) => {
   const navigation = useNavigation()
   return (
      // @ts-ignore
      <TouchableOpacity onPress={() => navigation.navigate(moveTo)}>
         <CancelButtonText>Next</CancelButtonText>
      </TouchableOpacity>
   )
}

export default NextButton
