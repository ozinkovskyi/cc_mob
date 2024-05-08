import theme from '../../../../../theme'
import { SvgXml } from 'react-native-svg'
import React from 'react'
import { IconButton } from 'react-native-paper'

const SendButton = ({ onPress }) => {
   const sendIcon = `
<svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="18" cy="18" r="18" fill="url(#paint0_linear_1395_10972)"/>
<circle cx="18" cy="18" r="18" fill="#4C5578"/>
<path d="M18 26.0029C18.5713 26.0029 18.9756 25.5986 18.9756 25.0186V14.1641L18.9053 12.2656L21.1816 14.8057L23.1855 16.792C23.3613 16.9678 23.6074 17.082 23.8799 17.082C24.416 17.082 24.8203 16.6777 24.8203 16.124C24.8203 15.8691 24.7236 15.6318 24.5127 15.4209L18.7207 9.62012C18.5273 9.41797 18.2637 9.3125 18 9.3125C17.7275 9.3125 17.4639 9.41797 17.2705 9.62012L11.4873 15.4209C11.2764 15.6318 11.1797 15.8691 11.1797 16.124C11.1797 16.6777 11.5752 17.082 12.1113 17.082C12.3926 17.082 12.6387 16.9678 12.8145 16.792L14.8096 14.8057L17.0947 12.2568L17.0156 14.1641V25.0186C17.0156 25.5986 17.4199 26.0029 18 26.0029Z" fill="white"/>
<defs>
<linearGradient id="paint0_linear_1395_10972" x1="2.59794" y1="-10.1739" x2="68.1695" y2="30.6983" gradientUnits="userSpaceOnUse">
<stop stop-color="#D7D3F9"/>
<stop offset="0.296749" stop-color="#8B91CD"/>
<stop offset="0.533512" stop-color="#818EC2"/>
<stop offset="0.682453" stop-color="#4C5578"/>
</linearGradient>
</defs>
</svg>
`
   return (
      <IconButton
         icon={() => <SvgXml xml={sendIcon} />}
         iconColor={theme.colors.text}
         onPress={onPress}
         size={18}
      />
   )
}

export default SendButton
