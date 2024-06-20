import styled from 'styled-components/native'
import { ScrollView, Text, View } from 'react-native'
import theme from '../../../../../../theme'

export const InterlocutorsListWrapper = styled(View)`
   width: 100%;
   margin: 0 0 120px 0;
`
export const InterlocutorsListContainer = styled(ScrollView)`
   width: 100%;
   max-height: 235px;
`

export const InterlocutorsListTitle = styled(Text)`
   padding: 0 0 8px 16px;
   ${theme.typography.body2};
   ${theme.fonts.bold};
   color: ${theme.colors.textSecondary};
`

export const LinkText = styled(Text)`
   padding: 8px 0 0 16px;
   ${theme.typography.body2};
   ${theme.fonts.bold};
   color: ${theme.colors.accentSecondary};
`

export const ErrorText = styled(Text)`
   color: ${theme.colors.error};
   margin: 8px 0 0 16px;
`
