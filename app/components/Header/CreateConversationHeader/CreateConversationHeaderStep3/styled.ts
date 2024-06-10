import styled from 'styled-components/native'
import { Animated, Dimensions, Text, View } from 'react-native'
import theme from '../../../../../theme'

export const screenWidth = Dimensions.get('window').width

export const CreateConversationHeaderContainer = styled(View)`
   height: 52px;
   position: relative;
   align-items: flex-end;
   justify-content: space-between;
   padding: 12px 16px;
   background: ${theme.colors.background};
   flex-direction: row;
`

export const CreateConversationHeaderTitle = styled(Text)`
   ${theme.typography.body5};
   ${theme.fonts.bold};
`

export const AnimatedText = styled(Animated.Text)`
   ${theme.typography.body5};
   ${theme.fonts.medium};
   color: ${({ isDisabled }) =>
      isDisabled ? theme.colors.textSecondary : theme.colors.text};
`

export const CreateConversationHeaderLine = styled(View)`
   position: absolute;
   top: 100%;
   width: ${screenWidth}px;
   border-bottom-width: 1px;
   border-color: ${theme.colors.surface};
`
