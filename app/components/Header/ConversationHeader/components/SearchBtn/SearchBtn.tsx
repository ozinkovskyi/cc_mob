import React from 'react'
import { IconButton } from 'react-native-paper'
import { SvgXml } from 'react-native-svg'
import theme from '../../../../../../theme'
import { headerSearchIco } from '../../../../Svg/SvgIcons'

const SearchBtn = ({ onPress }) => {
   return (
      <IconButton
         icon={() => <SvgXml xml={headerSearchIco} />}
         size={24}
         iconColor={theme.colors.text}
         onPress={onPress}
      />
   )
}

export default SearchBtn
