import styled from 'styled-components/native'
import { KeyboardAvoidingView, Text, View } from 'react-native'
import theme from '../../../../theme'

export const Step1Container = styled(KeyboardAvoidingView)`
   padding: 16px;
   flex: 1;
   background-color: ${theme.colors.background};
   align-items: center;
   justify-content: space-between;
`

export const Step1FormContainer = styled(View)`
    width: 100%;
`

export const Step1InputText = styled(Text)`
    ${theme.typography.body6};
    margin: 0 0 8px 0;
`
