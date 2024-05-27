import styled from 'styled-components/native'
import theme from '../../../../../theme'
import { Text, TouchableOpacity } from 'react-native'

export const AppleButton = styled(TouchableOpacity)`
   margin: 16px 0 0 0;
   width: 100%;
   background: ${theme.colors.accent};
   flex-direction: row;
   align-items: center;
   justify-content: center;
   gap: 16px;
   border-radius: 24px;
   height: 48px;
`

export const AppleButtonText = styled(Text)`
   ${theme.typography.body5};
   ${theme.fonts.bold};
`
