import styled from 'styled-components/native'
import theme from '../../../theme'
import { KeyboardAvoidingView, ScrollView } from 'react-native'

export const LikedContainer = styled(ScrollView)`
   padding: 8px 16px;
   flex: 1;
   background-color: ${theme.colors.background};
`

export const KeyboardAvoidingContainer = styled(KeyboardAvoidingView)`
   flex: 1;
   background-color: ${theme.colors.background};
`