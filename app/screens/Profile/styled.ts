import styled from 'styled-components/native'
import { KeyboardAvoidingView, Text, View } from 'react-native'
import theme from '../../../theme'

export const ProfileContainer = styled(KeyboardAvoidingView)`
   padding: 0 20px 20px 20px;
   flex: 1;
   background-color: ${theme.colors.background};
   align-items: center;
   justify-content: space-between;
`

export const ProfileFormContainer = styled(View)`
   width: 100%;
`

export const ProfileInputText = styled(Text)`
   ${theme.typography.body6};
   margin: 0 0 16px 0;
`

export const BtnWrapper = styled(View)`
   width: 100%;
   padding: 0 0 32px 0;
`
