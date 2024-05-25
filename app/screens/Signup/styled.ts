import { KeyboardAvoidingView, Text, View } from 'react-native'
import styled from 'styled-components/native'
import theme from '../../../theme'

export const SignupContainer = styled(KeyboardAvoidingView)`
   padding: 0 20px 20px 20px;
   flex: 1;
   background-color: ${theme.colors.background};
   align-items: center;
`

export const SignupFormContainer = styled(View)`
   width: 100%;
`

export const HintContainer = styled(Text)`
   margin: 6px 0 6px 16px;
   ${theme.typography.body2};
   ${theme.fonts.regular};
   color: ${theme.colors.textSecondary};
`

export const BtnWrapper = styled(View)`
   width: 100%;
   margin: 12px 0 0 0;
`
