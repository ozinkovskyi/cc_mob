import styled from 'styled-components/native'
import { ScrollView, Text, View } from 'react-native'
import theme from '../../../../../../theme'

export const InterlocutorsListWrapper = styled(View)`
   margin: 24px 0 0 0;
   flex: 1;
   width: 100%;
`
export const InterlocutorsListContainer = styled(ScrollView)`
   width: 100%;
   max-height: 390px;
`

export const InterlocutorsListTitle = styled(Text)`
   padding: 0 0 10px 10px;
   ${theme.typography.body2};
   ${theme.fonts.bold};
   color: ${theme.colors.textSecondary};
`
