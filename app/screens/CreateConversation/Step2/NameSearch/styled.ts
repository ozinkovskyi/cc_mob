import styled from 'styled-components/native'
import {
   ImageBackground,
   KeyboardAvoidingView,
   Platform,
   Text,
   View,
} from 'react-native'
import theme from '../../../../../theme'

export const ImageContainer = styled(ImageBackground)`
   flex: 1;
   background-color: ${theme.colors.background};
`
export const NameSearchContainer = styled(KeyboardAvoidingView).attrs({
   behavior: Platform.OS === 'ios' ? 'padding' : 'height',
   keyboardVerticalOffset: Platform.OS === 'ios' ? 120 : 0,
   enabled: true,
})`
   padding: 0 16px 20px 16px;
   flex: 1;
   align-items: center;
   justify-content: center;
`

export const NameSearchFormContainer = styled(View)`
   width: 100%;
`
export const InputTitleContainer = styled(Text)`
   padding: 0 0 4px 0;
   ${theme.typography.body2};
   ${theme.fonts.regular};
   color: ${theme.colors.text};
`
