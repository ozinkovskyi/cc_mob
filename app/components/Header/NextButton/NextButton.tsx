import React from 'react'
import { TouchableOpacity } from 'react-native'
import { CancelButtonText } from './styled'

const NextButton = ({ onPress, label = '' }) => {
   return (
      <TouchableOpacity onPress={onPress}>
         <CancelButtonText>{label}</CancelButtonText>
      </TouchableOpacity>
   )
}

export default NextButton
