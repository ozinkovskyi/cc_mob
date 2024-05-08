import React from 'react'
import { IconButton } from 'react-native-paper'
import { SvgXml } from 'react-native-svg'
import theme from '../../../../../../theme'

const searchIco = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
  <g clip-path="url(#clip0_1604_6971)">
    <path d="M7.09414 14.1883C8.52739 14.1883 9.8705 13.7556 10.9883 13.0164L14.9365 16.9737C15.1979 17.2261 15.5314 17.3523 15.892 17.3523C16.6401 17.3523 17.19 16.7663 17.19 16.0272C17.19 15.6846 17.0728 15.3511 16.8204 15.0987L12.8993 11.1595C13.7105 10.0057 14.1883 8.60852 14.1883 7.09414C14.1883 3.19101 10.9973 0 7.09414 0C3.20003 0 0 3.19101 0 7.09414C0 10.9973 3.19101 14.1883 7.09414 14.1883ZM7.09414 12.2953C4.23665 12.2953 1.89297 9.95163 1.89297 7.09414C1.89297 4.23665 4.23665 1.89297 7.09414 1.89297C9.95163 1.89297 12.2953 4.23665 12.2953 7.09414C12.2953 9.95163 9.95163 12.2953 7.09414 12.2953Z" fill="white"/>
  </g>
  <defs>
    <clipPath id="clip0_1604_6971">
      <rect width="18" height="18" fill="white"/>
    </clipPath>
  </defs>
</svg>`
const SearchBtn = () => {

   return (
      <IconButton
         icon={() => <SvgXml xml={searchIco} />}
         size={24}
         iconColor={theme.colors.text}
         onPress={() => null}
      />
   )
}

export default SearchBtn
