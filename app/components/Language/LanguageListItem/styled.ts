import styled from 'styled-components/native'
import { Text, TouchableOpacity, View } from 'react-native'
import theme from '../../../../theme'

export const LanguageListItemContainer = styled(TouchableOpacity)`
   padding: 8px 16px;
   min-height: 41px;
   flex-direction: row;
   justify-content: space-between;
   align-items: center;
`

export const LanguageContentWrapper = styled(View)``

export const LanguageListItemText = styled(Text)`
   color: ${theme.colors.text};
   ${theme.typography.body5};
   ${theme.fonts.medium};
`

export const LanguageListItemNativeText = styled(Text)`
   color: ${theme.colors.text};
   ${theme.typography.body6};
   ${theme.fonts.medium};
`
