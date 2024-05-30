import styled from 'styled-components/native'
import { KeyboardAvoidingView, ScrollView, View } from 'react-native'
import theme from '../../../theme'

export const KeyboardAvoidingContainer = styled(KeyboardAvoidingView)`
   flex: 1;
   background-color: ${theme.colors.background};
`

export const MessageScrollContainer = styled(ScrollView)`
   margin: 4px 0;
`

export const TypingIndicatorContainer = styled(View)`
   margin: 10px;
   justify-content: center;
`
