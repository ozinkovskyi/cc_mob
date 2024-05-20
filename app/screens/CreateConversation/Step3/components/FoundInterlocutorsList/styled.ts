import styled from 'styled-components/native'
import { ScrollView, Text, View } from 'react-native'
import theme from '../../../../../../theme'

export const InterlocutorsListWrapper = styled(View)`
   width: 100%;
`
export const InterlocutorsListContainer = styled(ScrollView)`
   width: 100%;
   max-height: 235px;
`

export const InterlocutorsListTitle = styled(Text)`
   padding: 0 0 10px 10px;
   ${theme.typography.body2};
   ${theme.fonts.bold};
   color: ${theme.colors.textSecondary};
`

export const LinkText = styled(Text)`
   padding: 10px 0 0 10px;
   ${theme.typography.body2};
   ${theme.fonts.bold};
   color: ${theme.colors.accentSecondary};
`
