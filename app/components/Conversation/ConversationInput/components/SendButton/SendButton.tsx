import theme from '../../../../../../theme'
import { SvgXml } from 'react-native-svg'
import React from 'react'
import { IconButton } from 'react-native-paper'
import { sendIco } from '../../../../Svg/SvgIcons'

const SendButton = ({ onPress }) => {
   return (
      <IconButton
         icon={() => <SvgXml xml={sendIco} />}
         iconColor={theme.colors.text}
         onPress={onPress}
         size={18}
      />
   )
}

export default SendButton
