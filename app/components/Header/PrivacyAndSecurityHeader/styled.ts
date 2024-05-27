import styled from 'styled-components/native'
import { Dimensions, Text, View } from 'react-native'
import theme from '../../../../theme'

export const screenWidth = Dimensions.get('window').width

export const PrivacyAndSecurityHeaderContainer = styled(View)`
   height: 102px;
   position: relative;
   align-items: flex-end;
   padding: 12px 16px;
   gap: 54px;
   background: ${theme.colors.background};
   flex-direction: row;
`

export const PrivacyAndSecurityTitle = styled(Text)`
   ${theme.typography.body5};
   ${theme.fonts.bold};
`

export const PrivacyAndSecurityHeaderLine = styled(View)`
   position: absolute;
   top: 100%;
   width: ${screenWidth}px;
   border-bottom-width: 1px;
   border-color: ${theme.colors.surface};
`
