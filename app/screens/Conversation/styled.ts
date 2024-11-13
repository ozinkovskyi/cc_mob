import styled from 'styled-components/native'
import {
   ImageBackground,
   KeyboardAvoidingView,
   ScrollView,
   View,
} from 'react-native'
import theme from '../../../theme'

export const KeyboardAvoidingContainer = styled(KeyboardAvoidingView)`
   flex: 1;
   background-color: ${theme.colors.background};
`

export const ImageContainer = styled(ImageBackground)`
   flex: 1;
`

export const MessageScrollContainer = styled(ScrollView)`
   padding: 8px 0 0 0;
`

export const TypingIndicatorContainer = styled(View)`
   margin: 15px 10px;
   justify-content: center;
`
