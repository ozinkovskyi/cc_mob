import { TouchableOpacity } from 'react-native'
import React from 'react'

const IconButton = ({ icon, onPress, disabled }) => (
   <TouchableOpacity onPress={onPress} disabled={disabled}>
      {icon}
   </TouchableOpacity>
)

export default IconButton
