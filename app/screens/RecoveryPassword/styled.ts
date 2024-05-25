import styled from 'styled-components/native'
import { KeyboardAvoidingView, Text, View } from 'react-native'
import theme from '../../../theme'

export const RecoveryPassContainer = styled(KeyboardAvoidingView)`
   padding: 0 20px 40px 20px;
   flex: 1;
   background-color: ${theme.colors.background};
   align-items: center;
`

export const RecoveryPassFormContainer = styled(View)`
   width: 100%;
`

export const BtnWrapper = styled(View)`
   width: 100%;
   margin: 24px 0 0 0;
`

export const HintText = styled(Text)`
   text-align: left;
   ${theme.typography.body2};
   ${theme.fonts.semiBold};
   color: ${theme.colors.textSecondary};
`
