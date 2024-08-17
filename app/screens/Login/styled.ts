import styled from 'styled-components/native'
import { KeyboardAvoidingView, Text, View } from 'react-native'
import theme from '../../../theme'

export const LoginContainer = styled(KeyboardAvoidingView)`
   padding: 0 20px 20px 20px;
   flex: 1;
   background-color: ${theme.colors.background};
   align-items: center;
`

export const LoginFormContainer = styled(View)`
   width: 100%;
`

export const ForgotPassContainer = styled(Text)`
   margin: 6px 0;
   ${theme.typography.body3};
   ${theme.fonts.semiBold};
`

export const BtnWrapper = styled(View)`
   width: 100%;
   padding: 0 0 32px 0;
`

export const Link = styled(Text)`
   text-align: center;
   margin: 16px 0;
   ${theme.typography.body5};
   ${theme.fonts.bold};
   color: ${theme.colors.textSecondary};
`
