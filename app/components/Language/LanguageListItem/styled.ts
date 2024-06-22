import styled from 'styled-components/native'
import { Text, TouchableOpacity } from 'react-native'
import theme from '../../../../theme'

export const LanguageListItemContainer = styled(TouchableOpacity)`
   padding: 12px 16px;
   min-height: 41px;
   flex-direction: row;
   justify-content: space-between;
   align-items: center;
`

export const LanguageListItemText = styled(Text)`
   color: ${theme.colors.text};
   ${theme.typography.body5};
   ${theme.fonts.medium};
`
