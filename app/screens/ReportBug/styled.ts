import styled from 'styled-components/native'
import { KeyboardAvoidingView, Text, View } from 'react-native'
import theme from '../../../theme'

export const ReportBugContainer = styled(KeyboardAvoidingView)`
   padding: 16px;
   flex: 1;
   background-color: ${theme.colors.background};
   align-items: center;
   justify-content: space-between;
`

export const ReportBugFormContainer = styled(View)`
   width: 100%;
`

export const ReportBugInputText = styled(Text)`
   ${theme.typography.body6};
   margin: 0 0 8px 0;
`
