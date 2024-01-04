import React from 'react'
import styled from 'styled-components/native'
import theme from '../../../../theme'
import { useNavigation } from '@react-navigation/native'
import { Text, TouchableOpacity } from 'react-native'

export const CancelButtonText = styled(Text)`
   ${theme.typography.body5};
   ${theme.fonts.semiBold};
`
const CancelButton = () => {
   const navigation = useNavigation();
   return (
      <TouchableOpacity onPress={() => navigation.goBack()}>
         <CancelButtonText>Cancel</CancelButtonText>
      </TouchableOpacity>
   )
}

export default CancelButton